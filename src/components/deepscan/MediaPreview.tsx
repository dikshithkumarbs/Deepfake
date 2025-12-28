import { useState } from 'react';
import { MediaItem } from '@/types/analysis';
import { HeatmapOverlay } from './HeatmapOverlay';
import { ConfidenceMeter } from './ConfidenceMeter';
import { Loader2, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MediaPreviewProps {
  media: MediaItem;
  onRemove: () => void;
  showHeatmap?: boolean;
  onToggleHeatmap?: () => void;
  compact?: boolean;
}

export function MediaPreview({ media, onRemove, showHeatmap = false, compact = false }: MediaPreviewProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      {/* Media Container */}
      <div className={cn(
        "analysis-card overflow-hidden",
        compact ? "max-h-[200px]" : ""
      )}>
        <div className={cn(
          "relative bg-muted",
          compact ? "h-[180px]" : "aspect-video"
        )}>
          {media.type === 'image' ? (
            <>
              <img
                src={media.url}
                alt={media.name}
                className={cn(
                  "w-full h-full object-contain transition-opacity duration-300",
                  imageLoaded ? "opacity-100" : "opacity-0"
                )}
                onLoad={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              )}
            </>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center bg-foreground/5">
              <video
                src={media.url}
                className="max-w-full max-h-full object-contain"
                controls={false}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-3 rounded-full bg-foreground/80 text-background">
                  <Play className="w-6 h-6" />
                </div>
              </div>
            </div>
          )}

          {/* Heatmap Overlay */}
          {media.analysisResult && (
            <HeatmapOverlay
              detectionPoints={media.analysisResult.detectionPoints}
              isVisible={showHeatmap}
            />
          )}

          {/* Scanning Animation Overlay */}
          {media.isAnalyzing && (
            <div className="absolute inset-0 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-10">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Scanning line animation */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="scanning-line"></div>
                  <div className="scanning-grid"></div>
                </div>

                {/* Center content */}
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  <div className="text-center space-y-1">
                    <p className="text-sm font-semibold text-foreground">Analyzing Media</p>
                    <p className="text-xs text-muted-foreground">Detecting manipulation patterns...</p>
                  </div>

                  {/* Progress indicators */}
                  <div className="flex gap-2 mt-2">
                    <div className="progress-dot animate-pulse" style={{ animationDelay: '0s' }}></div>
                    <div className="progress-dot animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="progress-dot animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Score Gauge - shown below media when we have results */}
      {media.analysisResult && (
        <>
          <div className="analysis-card p-4 animate-fade-in">
            <ConfidenceMeter
              score={media.analysisResult.authenticityScore}
              verdict={media.analysisResult.verdict}
              detectionType={media.analysisResult.detectionType}
              size="md"
            />
          </div>

          {/* Content Description */}
          <div className="analysis-card p-3 mt-3 animate-fade-in">
            <p className="text-xs font-semibold text-muted-foreground mb-1.5">Content Description</p>
            <p className="text-xs text-foreground leading-relaxed">
              {media.analysisResult.imageDescription}
            </p>
          </div>
        </>
      )}

      {/* New Analysis Button */}
      {media.analysisResult && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRemove}
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Analyze New Media
        </Button>
      )}
    </div>
  );
}
