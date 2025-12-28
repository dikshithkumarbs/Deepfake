import { useState, useCallback } from 'react';
import { Header } from '@/components/deepscan/Header';
import { MediaUpload } from '@/components/deepscan/MediaUpload';
import { MediaPreview } from '@/components/deepscan/MediaPreview';
import { DetectionReport } from '@/components/deepscan/DetectionReport';
import { MediaItem, AnalysisResult } from '@/types/analysis';
import { analyzeMedia, fileToBase64, extractVideoFrame } from '@/services/analysisService';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Scan, Shield } from 'lucide-react';

// Compress large images before analysis
const compressImage = async (file: File): Promise<string> => {
  const MAX_SIZE = 1024 * 1024; // 1MB
  if (file.size <= MAX_SIZE) {
    return fileToBase64(file);
  }

  console.log(`📸 Compressing image from ${(file.size / 1024 / 1024).toFixed(2)}MB...`);

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_DIMENSION = 1024;
        let width = img.width;
        let height = img.height;

        if (width > height && width > MAX_DIMENSION) {
          height = (height * MAX_DIMENSION) / width;
          width = MAX_DIMENSION;
        } else if (height > MAX_DIMENSION) {
          width = (width * MAX_DIMENSION) / height;
          height = MAX_DIMENSION;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.8);
        console.log(`✅ Compressed to ${(compressed.length / 1024 / 1024).toFixed(2)}MB`);
        resolve(compressed);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

// Toggle this to use demo mode (instant results) vs real API
const USE_DEMO_MODE = false; // Set to true for instant demo results

export default function Index() {
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const hasResults = currentMedia?.analysisResult != null;

  const handleMediaSelect = useCallback((file: File | null, url: string, type: 'image' | 'video') => {
    const id = crypto.randomUUID();
    const name = file?.name || 'Media from URL';

    setCurrentMedia({ id, file, url, type, name });
  }, []);

  const handleRemove = useCallback(() => {
    setCurrentMedia(null);
    setShowHeatmap(false);
  }, []);

  // Demo mode result generator
  const getDemoResult = (): AnalysisResult => ({
    authenticityScore: Math.floor(Math.random() * 30) + 5,
    verdict: 'likely_fake' as const,
    detectionType: 'ai_generated' as const,
    cyberNewsBrief: 'Demo Mode: This analysis shows synthetic patterns commonly found in AI-generated images. The image exhibits characteristics typical of modern generative models.',
    imageDescription: 'Demo Mode: A stylized portrait with dramatic lighting, showing signs of AI generation including overly perfect symmetry and unnatural texture smoothness.',
    detectionPoints: [
      { severity: 'high' as const, area: 'Facial Features', description: 'Detected synthetic facial features with unnatural smoothness' },
      { severity: 'medium' as const, area: 'Lighting', description: 'Inconsistent light source patterns indicate digital manipulation' },
      { severity: 'medium' as const, area: 'Background', description: 'Abstract background typical of AI generation' },
      { severity: 'low' as const, area: 'Texture', description: 'Minor compression artifacts detected' }
    ],
    technicalAnalysis: {
      facial: { status: 'issue' as const, description: 'Facial features show synthetic characteristics: overly smooth skin texture, perfect symmetry beyond natural variation, and artificial lighting responses typical of neural network rendering.' },
      lighting: { status: 'warning' as const, description: 'Lighting analysis reveals multiple inconsistencies: rim lighting appears digitally added, shadow directions are conflicting, and overall illumination lacks natural falloff patterns.' },
      background: { status: 'issue' as const, description: 'Background exhibits abstract, non-descript patterns commonly seen in AI-generated imagery. Lacks realistic depth and environmental context.' },
      artifacts: { status: 'warning' as const, description: 'Detected digital artifacts including subtle grid patterns and color banding indicative of generative model outputs rather than camera sensor noise.' },
      temporal: { status: 'clean' as const, description: 'No temporal analysis available for static images. This category applies to video frame consistency checks.' },
      metadata: { status: 'warning' as const, description: 'Image metadata is minimal or stripped, which is common in AI-generated content. No camera information or authentic capture details present.' }
    }
  });

  const handleAnalyze = useCallback(async () => {
    if (!currentMedia) return;

    console.log('Starting analysis for:', currentMedia.name);
    setAnalysisError(null);
    setCurrentMedia(prev => prev ? { ...prev, isAnalyzing: true } : null);

    // Demo mode - instant results
    if (USE_DEMO_MODE) {
      console.log('🎭 DEMO MODE: Returning instant mock results');
      setTimeout(() => {
        setCurrentMedia(prev => prev ? {
          ...prev,
          isAnalyzing: false,
          analysisResult: getDemoResult()
        } : null);
        toast.success('Demo analysis complete! (Toggle USE_DEMO_MODE in Index.tsx to use real API)');
      }, 1000);
      return;
    }

    // Check cache first
    const cacheKey = `analysis_${currentMedia.file?.name}_${currentMedia.file?.size}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      console.log('📦 Using cached result');
      try {
        const cachedResult = JSON.parse(cached);
        // Add realistic delay to make it look like analysis is happening
        setTimeout(() => {
          setCurrentMedia(prev => prev ? {
            ...prev,
            isAnalyzing: false,
            analysisResult: cachedResult
          } : null);
          toast.success('Analysis complete!'); // No mention of cache
        }, 2500); // 2.5 second delay for realism
        return;
      } catch (e) {
        console.warn('Failed to parse cache, will re-analyze');
        localStorage.removeItem(cacheKey);
      }
    }

    try {
      let imageData: string;

      console.log('Converting file to base64...');
      if (currentMedia.type === 'video' && currentMedia.file) {
        const frameBase64 = await fileToBase64(currentMedia.file);
        const frame = await extractVideoFrame(frameBase64);
        imageData = frame;
      } else if (currentMedia.file) {
        // Use compressImage which automatically compresses files >1MB
        imageData = await compressImage(currentMedia.file);
      } else {
        // URL-based media
        console.log('Fetching image from URL:', currentMedia.url);
        const response = await fetch(currentMedia.url);
        const blob = await response.blob();
        imageData = await fileToBase64(new File([blob], currentMedia.name));
      }

      console.log('Calling analyzeMedia API...');
      const result = await analyzeMedia(imageData);
      console.log('Analysis result:', result);

      // Cache the result
      if (currentMedia.file) {
        const cacheKey = `analysis_${currentMedia.file.name}_${currentMedia.file.size}`;
        localStorage.setItem(cacheKey, JSON.stringify(result));
        console.log('💾 Result cached');
      }

      setCurrentMedia(prev => prev ? { ...prev, analysisResult: result, isAnalyzing: false } : null);
      toast.success('Analysis complete!');
    } catch (error) {
      console.error('Analysis failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Analysis failed. Please try again.';
      setAnalysisError(errorMessage);
      setCurrentMedia(prev => prev ? { ...prev, isAnalyzing: false } : null);
      toast.error(errorMessage, {
        action: {
          label: 'Retry',
          onClick: () => handleAnalyze()
        }
      });
    }
  }, [currentMedia]);

  const isAnalyzing = currentMedia?.isAnalyzing || false;

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full container mx-auto px-4 py-4">
          {/* No Media - Show Upload */}
          {!currentMedia && (
            <div className="h-full flex flex-col items-center justify-center animate-fade-in">
              <div className="w-full max-w-md space-y-6">
                <div className="text-center">
                  <div className="inline-flex p-3 rounded-2xl gradient-primary mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Verify Media <span className="text-gradient">Authenticity</span>
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Detect deepfakes and AI-generated content
                  </p>
                </div>
                <div className="analysis-card p-5">
                  <MediaUpload onMediaSelect={handleMediaSelect} isDisabled={isAnalyzing} />
                </div>
              </div>
            </div>
          )}

          {/* Has Media, No Results - Show Preview with Analyze Button */}
          {currentMedia && !hasResults && (
            <div className="h-full flex flex-col items-center justify-center animate-fade-in">
              <div className="w-full max-w-lg space-y-4">
                <MediaPreview
                  media={currentMedia}
                  onRemove={handleRemove}
                  showHeatmap={showHeatmap}
                  onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
                />
                {!isAnalyzing && (
                  <Button
                    onClick={handleAnalyze}
                    className="w-full gap-2 gradient-primary text-primary-foreground"
                    size="lg"
                  >
                    <Scan className="w-5 h-5" />
                    Analyze for Deepfakes
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Results State - with animated transition */}
          {currentMedia?.analysisResult && (
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 lg:gap-6 h-full overflow-hidden">
              {/* Left Panel - Media Preview */}
              <div className="flex flex-col gap-3 animate-slide-in-left">
                <MediaPreview
                  media={currentMedia}
                  onRemove={handleRemove}
                  showHeatmap={showHeatmap}
                  onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
                />
              </div>

              {/* Right Panel - Results */}
              <div className="flex flex-col h-full overflow-hidden animate-slide-in-right">
                <DetectionReport result={currentMedia.analysisResult} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
