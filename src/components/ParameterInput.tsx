import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Droplets, Thermometer, Wind, CloudRain, Sun } from 'lucide-react';
import { AgriculturalData } from '@/lib/decisionEngine';

interface ParameterInputProps {
  data: AgriculturalData;
  onChange: (data: AgriculturalData) => void;
}

const parameters = [
  { key: 'soilMoisture', label: 'Soil Moisture', unit: '%', min: 0, max: 100, icon: Droplets, color: 'text-info' },
  { key: 'temperature', label: 'Temperature', unit: '°C', min: -10, max: 50, icon: Thermometer, color: 'text-destructive' },
  { key: 'humidity', label: 'Air Humidity', unit: '%', min: 0, max: 100, icon: Wind, color: 'text-primary' },
  { key: 'rainfall', label: 'Rainfall', unit: 'mm', min: 0, max: 50, icon: CloudRain, color: 'text-info' },
  { key: 'sunlight', label: 'Sunlight', unit: 'hrs', min: 0, max: 14, icon: Sun, color: 'text-warning' },
] as const;

export function ParameterInput({ data, onChange }: ParameterInputProps) {
  const handleChange = (key: keyof AgriculturalData, value: number) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Droplets className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-lg">Environmental Parameters</h3>
          <p className="text-sm text-muted-foreground">Adjust sensor readings or enter values manually</p>
        </div>
      </div>

      <div className="grid gap-6">
        {parameters.map(({ key, label, unit, min, max, icon: Icon, color }) => (
          <div key={key} className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Icon className={`w-4 h-4 ${color}`} />
                {label}
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={data[key]}
                  onChange={(e) => handleChange(key, parseFloat(e.target.value) || 0)}
                  min={min}
                  max={max}
                  step={key === 'sunlight' ? 0.5 : 1}
                  className="w-20 h-8 text-right text-sm"
                />
                <span className="text-sm text-muted-foreground w-8">{unit}</span>
              </div>
            </div>
            <Slider
              value={[data[key]]}
              onValueChange={([value]) => handleChange(key, value)}
              min={min}
              max={max}
              step={key === 'sunlight' ? 0.5 : 1}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{min}{unit}</span>
              <span>{max}{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
