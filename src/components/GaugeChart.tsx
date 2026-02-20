import { useEffect, useState } from 'react';

interface GaugeChartProps {
  value: number;
  min: number;
  max: number;
  label: string;
  unit: string;
  optimalMin?: number;
  optimalMax?: number;
}

export function GaugeChart({ value, min, max, label, unit, optimalMin, optimalMax }: GaugeChartProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  const percentage = ((animatedValue - min) / (max - min)) * 100;
  const angle = (percentage / 100) * 180 - 90;
  
  const getColor = () => {
    if (optimalMin !== undefined && optimalMax !== undefined) {
      if (value >= optimalMin && value <= optimalMax) return 'hsl(var(--success))';
      if (value < optimalMin * 0.7 || value > optimalMax * 1.3) return 'hsl(var(--destructive))';
      return 'hsl(var(--warning))';
    }
    if (percentage < 30) return 'hsl(var(--warning))';
    if (percentage > 80) return 'hsl(var(--destructive))';
    return 'hsl(var(--success))';
  };

  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = circumference - (percentage / 100) * (circumference / 2);

  return (
    <div className="flex flex-col items-center p-4">
      <div className="relative w-40 h-24 overflow-hidden">
        <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
          {/* Background arc */}
          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="12"
            strokeDasharray={`${circumference / 2} ${circumference}`}
            strokeLinecap="round"
          />
          {/* Optimal range indicator */}
          {optimalMin !== undefined && optimalMax !== undefined && (
            <circle
              cx="80"
              cy="80"
              r="60"
              fill="none"
              stroke="hsl(var(--success) / 0.2)"
              strokeWidth="14"
              strokeDasharray={`${((optimalMax - optimalMin) / (max - min)) * (circumference / 2)} ${circumference}`}
              strokeDashoffset={-((optimalMin - min) / (max - min)) * (circumference / 2)}
              strokeLinecap="round"
            />
          )}
          {/* Value arc */}
          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke={getColor()}
            strokeWidth="12"
            strokeDasharray={`${circumference / 2} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            className="gauge-ring"
            strokeLinecap="round"
          />
        </svg>
        {/* Needle */}
        <div 
          className="absolute bottom-0 left-1/2 w-1 h-12 -ml-0.5 origin-bottom transition-transform duration-700 ease-out"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <div className="w-full h-full bg-foreground rounded-full" />
          <div className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 bg-foreground rounded-full" />
        </div>
      </div>
      <div className="text-center mt-2">
        <span className="text-2xl font-semibold" style={{ color: getColor() }}>
          {animatedValue.toFixed(1)}{unit}
        </span>
        <p className="text-sm text-muted-foreground mt-1">{label}</p>
      </div>
    </div>
  );
}
