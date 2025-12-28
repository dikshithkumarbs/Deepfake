import { DetectionPoint } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface HeatmapOverlayProps {
  detectionPoints: DetectionPoint[];
  isVisible: boolean;
}

export function HeatmapOverlay({ detectionPoints, isVisible }: HeatmapOverlayProps) {
  if (!isVisible || detectionPoints.length === 0) return null;

  return (
    <div className="heatmap-overlay">
      {detectionPoints.map((point, index) => {
        if (!point.coordinates) return null;
        
        const { x, y, width, height } = point.coordinates;
        
        const severityColors = {
          low: 'border-suspicious/60 bg-suspicious/10',
          medium: 'border-suspicious/80 bg-suspicious/20',
          high: 'border-fake/80 bg-fake/20',
        };

        return (
          <div
            key={index}
            className={cn(
              "absolute border-2 rounded-sm transition-all duration-300",
              severityColors[point.severity],
              "animate-pulse-glow"
            )}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${width}%`,
              height: `${height}%`,
            }}
            title={`${point.area}: ${point.description}`}
          >
            <div className={cn(
              "absolute -top-6 left-0 px-1.5 py-0.5 text-xs font-medium rounded whitespace-nowrap",
              point.severity === 'high' ? 'bg-fake text-fake-foreground' : 'bg-suspicious text-suspicious-foreground'
            )}>
              {point.area}
            </div>
          </div>
        );
      })}
    </div>
  );
}
