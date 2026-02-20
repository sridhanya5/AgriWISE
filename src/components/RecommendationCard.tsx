import { Recommendation } from '@/lib/decisionEngine';
import { AlertTriangle, CheckCircle2, XCircle, Droplets, Thermometer, Wind, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  recommendation: Recommendation;
  index: number;
}

const typeIcons = {
  irrigation: Droplets,
  temperature: Thermometer,
  humidity: Wind,
  general: Info,
};

const severityStyles = {
  optimal: {
    bg: 'bg-success/10 border-success/30',
    icon: CheckCircle2,
    iconColor: 'text-success',
    badge: 'bg-success/20 text-success',
  },
  warning: {
    bg: 'bg-warning/10 border-warning/30',
    icon: AlertTriangle,
    iconColor: 'text-warning',
    badge: 'bg-warning/20 text-warning',
  },
  critical: {
    bg: 'bg-destructive/10 border-destructive/30',
    icon: XCircle,
    iconColor: 'text-destructive',
    badge: 'bg-destructive/20 text-destructive',
  },
};

export function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  const style = severityStyles[recommendation.severity];
  const TypeIcon = typeIcons[recommendation.type];
  const SeverityIcon = style.icon;

  return (
    <div 
      className={cn(
        'p-4 rounded-xl border transition-all duration-300 hover:shadow-soft',
        style.bg,
        'animate-fade-in'
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className={cn('p-2 rounded-lg', style.badge)}>
          <TypeIcon className="w-5 h-5" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <SeverityIcon className={cn('w-4 h-4', style.iconColor)} />
            <h4 className="font-semibold text-sm">{recommendation.title}</h4>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">
            {recommendation.description}
          </p>
          
          <div className="flex items-start gap-2 p-3 rounded-lg bg-background/50">
            <span className="text-xs font-medium text-primary uppercase tracking-wide">Action:</span>
            <p className="text-sm">{recommendation.action}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
