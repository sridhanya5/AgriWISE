import { Droplets, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface IrrigationStatusProps {
  required: boolean;
  amount: number;
  soilMoisture: number;
}

export function IrrigationStatus({ required, amount, soilMoisture }: IrrigationStatusProps) {
  return (
    <div className={cn(
      'glass-card p-6 animate-slide-in transition-all duration-500',
      required ? 'ring-2 ring-warning/50' : 'ring-1 ring-success/30'
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            'p-3 rounded-xl',
            required ? 'bg-warning/10' : 'bg-success/10'
          )}>
            <Droplets className={cn(
              'w-6 h-6',
              required ? 'text-warning' : 'text-success'
            )} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Irrigation System</h3>
            <p className="text-sm text-muted-foreground">Automated decision status</p>
          </div>
        </div>
        
        {required ? (
          <AlertCircle className="w-8 h-8 text-warning animate-pulse-slow" />
        ) : (
          <CheckCircle2 className="w-8 h-8 text-success" />
        )}
      </div>

      <div className={cn(
        'p-4 rounded-xl mb-4',
        required ? 'bg-warning/10' : 'bg-success/10'
      )}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Status</span>
          <span className={cn(
            'text-sm font-semibold',
            required ? 'text-warning' : 'text-success'
          )}>
            {required ? 'IRRIGATION NEEDED' : 'OPTIMAL'}
          </span>
        </div>
        
        {required && (
          <>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Recommended Amount</span>
              <span className="text-lg font-bold text-warning">{amount}mm</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Moisture</span>
              <span className="text-sm">{soilMoisture}%</span>
            </div>
          </>
        )}
        
        {!required && (
          <p className="text-sm text-muted-foreground mt-2">
            Soil moisture levels are within optimal range. No irrigation action required at this time.
          </p>
        )}
      </div>

      {required && (
        <Button 
          className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
          size="lg"
        >
          <Droplets className="w-4 h-4 mr-2" />
          Activate Irrigation System
        </Button>
      )}
    </div>
  );
}
