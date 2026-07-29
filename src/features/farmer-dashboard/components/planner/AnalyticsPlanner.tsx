import React from 'react';
import { AgriLineChart } from '../charts/AgriLineChart';
import { YieldPredictor } from '../charts/YieldPredictor';
import { SoilHeatmap } from '../charts/SoilHeatmap';

export const AnalyticsPlanner: React.FC = () => {
  const chartData = [
    { x: 0, y: 10, label: 'Day 0' },
    { x: 7, y: 15, label: 'Week 1' },
    { x: 14, y: 25, label: 'Week 2' },
    { x: 21, y: 40, label: 'Week 3' },
    { x: 28, y: 65, label: 'Week 4' },
    { x: 35, y: 90, label: 'Week 5' },
    { x: 42, y: 120, label: 'Week 6' }
  ];

  const yieldData = [
    { crop: 'Maize (Hybrid)', expectedTons: 4.5, confidenceInterval: [3.8, 5.2] as [number, number], historicalAverage: 4.0 },
    { crop: 'Beans', expectedTons: 1.2, confidenceInterval: [0.9, 1.5] as [number, number], historicalAverage: 1.1 },
    { crop: 'Tomatoes', expectedTons: 8.0, confidenceInterval: [6.5, 9.5] as [number, number], historicalAverage: 7.2 }
  ];

  const heatmapData = [];
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      heatmapData.push({ x, y, value: Math.random() });
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 space-y-6">
        <AgriLineChart data={chartData} title="Poultry Growth Trajectory (Expected vs Actual)" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <YieldPredictor predictions={yieldData} />
          <SoilHeatmap data={heatmapData} rows={10} cols={10} title="Field 1 - Soil Moisture Map" height={300} />
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="agri-glass-card p-6 rounded-2xl shadow-xl flex flex-col space-y-4 h-full bg-green-50/50">
          <h3 className="agri-gradient-text text-xl font-bold border-b pb-2">Agronomic Advisory</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            Based on current telemetry and predictive models, your <strong>Maize</strong> crop is performing <span className="text-green-600 font-bold">above average</span>.
          </p>
          <ul className="list-disc pl-4 space-y-2 text-sm text-gray-600">
            <li>Soil moisture in Field 1 is critically low in the north-east sector. Consider targeted irrigation.</li>
            <li>Expected poultry maturity is on track for Day 42. Ensure starter feed ratio is maintained.</li>
            <li>Yield predictions indicate a 15% increase over historical averages for Tomatoes due to optimal recent rainfall.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
