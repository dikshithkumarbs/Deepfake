export interface DetectionPoint {
  area: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  coordinates?: { x: number; y: number; width: number; height: number };
}

export interface TechnicalCategory {
  status: 'clean' | 'warning' | 'issue';
  description: string;
}

export interface TechnicalAnalysisDetails {
  facial: TechnicalCategory;
  lighting: TechnicalCategory;
  background: TechnicalCategory;
  artifacts: TechnicalCategory;
  temporal: TechnicalCategory;
  metadata: TechnicalCategory;
}

export interface AnalysisResult {
  authenticityScore: number;
  verdict: 'authentic' | 'suspicious' | 'likely_fake';
  detectionType: 'real' | 'deepfake' | 'face_swap' | 'ai_generated' | 'manipulated';
  cyberNewsBrief: string;
  detectionPoints: DetectionPoint[];
  technicalAnalysis: TechnicalAnalysisDetails;
  imageDescription: string;
}

export interface MediaItem {
  id: string;
  file: File | null;
  url: string;
  type: 'image' | 'video';
  name: string;
  analysisResult?: AnalysisResult;
  isAnalyzing?: boolean;
}
