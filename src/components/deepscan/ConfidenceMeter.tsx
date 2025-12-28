import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

interface ConfidenceMeterProps {
  score: number;
  verdict: 'authentic' | 'suspicious' | 'likely_fake';
  detectionType?: 'real' | 'deepfake' | 'face_swap' | 'ai_generated' | 'manipulated';
  size?: 'sm' | 'md' | 'lg';
}

const detectionTypeLabels: Record<string, string> = {
  real: 'AUTHENTIC',
  deepfake: 'DEEPFAKE DETECTED',
  face_swap: 'FACE SWAP DETECTED',
  ai_generated: 'AI GENERATED',
  manipulated: 'MANIPULATED'
};

export function ConfidenceMeter({ score, verdict, detectionType, size = 'md' }: ConfidenceMeterProps) {
  const { color, label, textColor, Icon } = useMemo(() => {
    if (score >= 70) {
      return {
        color: '#22c55e',
        textColor: 'text-authentic',
        label: 'Authentic',
        Icon: ShieldCheck
      };
    } else if (score >= 40) {
      return {
        color: '#f59e0b',
        textColor: 'text-suspicious',
        label: 'Suspicious',
        Icon: ShieldAlert
      };
    } else {
      return {
        color: '#ef4444',
        textColor: 'text-fake',
        label: 'Likely Fake',
        Icon: ShieldX
      };
    }
  }, [score]);

  // Get detection label from API or fallback based on score
  const detectionLabel = detectionType
    ? detectionTypeLabels[detectionType] || detectionType.toUpperCase()
    : (score >= 70 ? 'REAL' : score >= 40 ? 'SUSPICIOUS' : 'FAKE');

  const sizeConfig = {
    sm: { width: 70, stroke: 5, fontSize: 'text-base', labelSize: 'text-[10px]' },
    md: { width: 85, stroke: 6, fontSize: 'text-xl', labelSize: 'text-[10px]' },
    lg: { width: 100, stroke: 8, fontSize: 'text-2xl', labelSize: 'text-xs' },
  };

  const config = sizeConfig[size];
  const radius = (config.width - config.stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      {/* Circular Gauge */}
      <div className="relative shrink-0" style={{ width: config.width, height: config.width }}>
        <svg
          width={config.width}
          height={config.width}
          className="transform -rotate-90"
        >
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={config.stroke}
            fill="none"
            className="text-muted/30"
          />
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke={color}
            strokeWidth={config.stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="score-gauge-ring"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-bold tabular-nums", config.fontSize, textColor)}>
            {score}%
          </span>
        </div>
      </div>

      {/* Labels */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Icon className={cn("w-4 h-4", textColor)} />
          <span className={cn("font-bold text-xs uppercase tracking-wide", textColor)}>
            {detectionLabel}
          </span>
        </div>
        <div className={cn(
          "detection-badge inline-flex",
          verdict === 'authentic' && "detection-badge-authentic",
          verdict === 'suspicious' && "detection-badge-suspicious",
          verdict === 'likely_fake' && "detection-badge-fake"
        )}>
          {label}
        </div>
        <p className={cn("text-muted-foreground mt-0.5", config.labelSize)}>
          {score >= 70 ? 'Low risk' : score >= 40 ? 'Medium risk' : 'High risk'}
        </p>
      </div>
    </div>
  );
}
