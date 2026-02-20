import { CropCondition } from '@/lib/decisionEngine';
import { cn } from '@/lib/utils';
import { Leaf, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface CropConditionCardProps {
  condition: CropCondition;
}

const overallStyles = {
  excellent: { color: 'text-success', bg: 'bg-success/10', label: 'Excellent' },
  good: { color: 'text-primary', bg: 'bg-primary/10', label: 'Good' },
  fair: { color: 'text-warning', bg: 'bg-warning/10', label: 'Fair' },
  poor: { color: 'text-destructive', bg: 'bg-destructive/10', label: 'Poor' },
};

const statusStyles = {
  optimal: { color: 'bg-success', icon: TrendingUp },
  warning: { color: 'bg-warning', icon: Minus },
  critical: { color: 'bg-destructive', icon: TrendingDown },
};

export function CropConditionCard({ condition }: CropConditionCardProps) {
  const style = overallStyles[condition.overall];

  return (
    <div className="glass-card p-6 animate-scale-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={cn('p-3 rounded-xl', style.bg)}>
            <Leaf className={cn('w-6 h-6', style.color)} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Crop Health</h3>
            <p className="text-sm text-muted-foreground">Overall condition assessment</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className={cn('text-3xl font-bold', style.color)}>
            {condition.score}%
          </div>
          <span className={cn('text-sm font-medium px-2 py-1 rounded-full', style.bg, style.color)}>
            {style.label}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div 
            className={cn('h-full rounded-full transition-all duration-1000 ease-out', 
              condition.overall === 'excellent' ? 'bg-success' :
              condition.overall === 'good' ? 'bg-primary' :
              condition.overall === 'fair' ? 'bg-warning' : 'bg-destructive'
            )}
            style={{ width: `${condition.score}%` }}
          />
        </div>
      </div>

      {/* Factors */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Contributing Factors
        </h4>
        
        <div className="grid gap-2">
          {condition.factors.map((factor) => {
            const statusStyle = statusStyles[factor.status];
            const StatusIcon = statusStyle.icon;
            
            return (
              <div 
                key={factor.name}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={cn('w-2 h-2 rounded-full', statusStyle.color)} />
                  <span className="text-sm font-medium">{factor.name}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {factor.value.toFixed(1)} <span className="text-xs">({factor.optimalRange})</span>
                  </span>
                  <StatusIcon className={cn('w-4 h-4',
                    factor.status === 'optimal' ? 'text-success' :
                    factor.status === 'warning' ? 'text-warning' : 'text-destructive'
                  )} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
