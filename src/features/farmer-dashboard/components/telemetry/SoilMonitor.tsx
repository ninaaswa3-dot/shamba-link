import React from 'react';

export interface SoilMetrics {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
}

export const SoilMonitor: React.FC<{ metrics: SoilMetrics }> = ({ metrics }) => {
  const getStatusColor = (value: number, min: number, max: number) => {
    if (value < min) return 'text-red-500';
    if (value > max) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getStatusBg = (value: number, min: number, max: number) => {
    if (value < min) return 'bg-red-500';
    if (value > max) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const renderMetric = (label: string, value: number, unit: string, min: number, max: number, maxScale: number) => (
    <div className="flex flex-col space-y-1">
      <div className="flex justify-between items-end">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className={`text-lg font-bold ${getStatusColor(value, min, max)}`}>
          {value} <span className="text-xs text-gray-500">{unit}</span>
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${getStatusBg(value, min, max)}`}
          style={{ width: `${Math.min(100, (value / maxScale) * 100)}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="agri-glass-card p-6 rounded-2xl shadow-xl flex flex-col space-y-4">
      <h3 className="agri-gradient-text text-xl font-bold border-b pb-2">Real-Time Soil Telemetry</h3>
      <div className="grid grid-cols-2 gap-6">
        {renderMetric('pH Level', metrics.ph, '', 6.0, 7.5, 14)}
        {renderMetric('Moisture', metrics.moisture, '%', 30, 60, 100)}
        {renderMetric('Nitrogen (N)', metrics.nitrogen, 'mg/kg', 20, 50, 100)}
        {renderMetric('Phosphorus (P)', metrics.phosphorus, 'mg/kg', 10, 30, 60)}
        {renderMetric('Potassium (K)', metrics.potassium, 'mg/kg', 100, 200, 300)}
      </div>
    </div>
  );
};
