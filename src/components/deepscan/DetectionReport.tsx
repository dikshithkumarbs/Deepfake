import { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Eye, Sun, Image as ImageIcon, Fingerprint, Clock, Sparkles, ChevronDown } from 'lucide-react';
import { AnalysisResult } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface DetectionReportProps {
  result: AnalysisResult;
}

const categoryIcons = {
  facial: Eye,
  lighting: Sun,
  background: ImageIcon,
  artifacts: Fingerprint,
  temporal: Clock,
  metadata: Sparkles
};

const categoryLabels = {
  facial: 'Facial Analysis',
  lighting: 'Lighting & Shadows',
  background: 'Background Analysis',
  artifacts: 'Artifact Detection',
  temporal: 'Temporal Consistency',
  metadata: 'Metadata Indicators'
};

export function DetectionReport({ result }: DetectionReportProps) {
  const [showTechnical, setShowTechnical] = useState(false);

  //Handle both string and object formats for technicalAnalysis
  const technicalAnalysisData = typeof result.technicalAnalysis === 'string'
    ? null  // If it's a string, we can't use the structured format
    : result.technicalAnalysis;

  const getStatusColor = (status: 'clean' | 'warning' | 'issue') => {
    switch (status) {
      case 'issue': return 'border-fake/30 bg-fake/5';
      case 'warning': return 'border-suspicious/30 bg-suspicious/5';
      default: return 'border-authentic/30 bg-authentic/5';
    }
  };

  const getStatusDot = (status: 'clean' | 'warning' | 'issue') => {
    switch (status) {
      case 'issue': return 'bg-fake';
      case 'warning': return 'bg-suspicious';
      default: return 'bg-authentic';
    }
  };

  // Get top 4 findings
  const topFindings = [...result.detectionPoints]
    .sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.severity] - order[b.severity];
    })
    .slice(0, 4);

  return (
    <div className="h-full overflow-y-auto">
      <div className="space-y-3 pr-3">
        {/* Social Media News Brief */}
        <div className="analysis-card p-4 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className={cn(
              "p-2 rounded-lg shrink-0",
              result.verdict === 'authentic' ? 'bg-authentic/10' :
                result.verdict === 'suspicious' ? 'bg-suspicious/10' : 'bg-fake/10'
            )}>
              {result.verdict === 'authentic' ? (
                <CheckCircle className="w-5 h-5 text-authentic" />
              ) : result.verdict === 'suspicious' ? (
                <AlertTriangle className="w-5 h-5 text-suspicious" />
              ) : (
                <XCircle className="w-5 h-5 text-fake" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">Media Brief</p>
              <p className="text-sm text-foreground leading-relaxed">
                {result.cyberNewsBrief}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Analysis - Collapsible */}
        <div className="analysis-card p-4 animate-fade-in">
          <button
            onClick={() => setShowTechnical(!showTechnical)}
            className="w-full flex items-center justify-between text-sm font-semibold text-foreground mb-2 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 rounded px-2 py-1 -mx-2"
            aria-expanded={showTechnical}
            aria-controls="technical-analysis-content"
            aria-label="Toggle technical analysis details"
          >
            <span>Technical Analysis</span>
            <ChevronDown className={cn(
              "w-4 h-4 transition-transform",
              showTechnical && "rotate-180"
            )} aria-hidden="true" />
          </button>

          {showTechnical && (
            <div id="technical-analysis-content" role="region" aria-label="Technical analysis details">
              {technicalAnalysisData ? (
                <div className="grid grid-cols-1 gap-2 mt-3">
                  {Object.entries(technicalAnalysisData).map(([key, category]) => {
                    const label = categoryLabels[key as keyof typeof categoryLabels];
                    const IconComponent = categoryIcons[key as keyof typeof categoryIcons];

                    return (
                      <div
                        key={key}
                        className={cn(
                          "flex items-start gap-2 p-2.5 rounded-lg border",
                          getStatusColor(category.status)
                        )}
                      >
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={cn("w-2 h-2 rounded-full", getStatusDot(category.status))} />
                          {IconComponent && <IconComponent className="w-4 h-4 text-foreground" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-foreground">{label}</p>
                          <p className="text-xs text-foreground leading-relaxed mt-0.5">
                            {category.description || 'No description available'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-sm text-foreground leading-relaxed mt-3 space-y-3">
                  {typeof result.technicalAnalysis === 'string' &&
                    (result.technicalAnalysis as string).split('\n\n').map((section, idx) => {
                      // Check if this is a heading (starts with **)
                      if (section.trim().startsWith('**')) {
                        const heading = section.replace(/\*\*/g, '').trim();
                        return (
                          <div key={idx} className="font-semibold text-foreground pt-2">
                            {heading}
                          </div>
                        );
                      }
                      return (
                        <p key={idx} className="text-muted-foreground pl-2 border-l-2 border-border">
                          {section.trim()}
                        </p>
                      );
                    })
                  }
                  {!result.technicalAnalysis && (
                    <p className="text-muted-foreground">Technical analysis not available</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Key Findings */}
        {topFindings.length > 0 && (
          <div className="analysis-card p-4 animate-fade-in">
            <p className="text-sm font-semibold text-foreground mb-3">Key Findings</p>
            <div className="space-y-2">
              {topFindings.map((point, index) => (
                <div
                  key={index}
                  className={cn(
                    "p-2.5 rounded-lg border",
                    point.severity === 'high' ? 'border-fake/30 bg-fake/5' :
                      point.severity === 'medium' ? 'border-suspicious/30 bg-suspicious/5' :
                        'border-border bg-muted/30'
                  )}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "w-2 h-2 rounded-full shrink-0",
                      point.severity === 'high' ? 'bg-fake' :
                        point.severity === 'medium' ? 'bg-suspicious' :
                          'bg-muted-foreground'
                    )} />
                    <p className="text-xs font-semibold text-foreground">{point.area}</p>
                    <span className={cn(
                      "text-[10px] font-medium px-1.5 py-0.5 rounded-full ml-auto",
                      point.severity === 'high' ? 'bg-fake/20 text-fake' :
                        point.severity === 'medium' ? 'bg-suspicious/20 text-suspicious' :
                          'bg-muted text-muted-foreground'
                    )}>
                      {point.severity}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
