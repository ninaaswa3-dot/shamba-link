import React from 'react';
import { CloudRain, Sun, Wind, Droplets } from 'lucide-react';

export default function WeatherInsights({ location = 'Nairobi' }) {
  return (
    <div className="agri-glass-card rounded-3xl p-6 border border-emerald-100/80 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 flex items-center gap-2">
          <Sun className="w-4 h-4 text-amber-500" />
          County Weather & Agronomic Insights
        </h3>
        <span className="text-xs text-emerald-800 font-bold bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full">{location} County</span>
      </div>
      
      <div className="flex items-center gap-4 py-2 border-b border-emerald-100/60">
        <div className="flex-1">
          <div className="text-3xl font-black text-slate-900">24°C</div>
          <div className="text-xs text-emerald-700 font-bold flex items-center gap-1 mt-1">
            <CloudRain className="w-3 h-3 text-emerald-600" />
            40% chance of rain (Optimal for planting)
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
            <Droplets className="w-3.5 h-3.5 text-teal-600" /> Soil Moisture: <strong className="text-slate-800">68%</strong>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
            <Wind className="w-3.5 h-3.5 text-slate-400" /> Wind: <strong className="text-slate-800">12 km/h</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 pt-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
          <div key={day} className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-emerald-50/60 cursor-default transition-colors">
            <span className="text-[10px] text-slate-500 font-bold">{day}</span>
            {i % 2 === 0 ? <Sun className="w-4 h-4 text-amber-500" /> : <CloudRain className="w-4 h-4 text-teal-600" />}
            <span className="text-[10px] text-slate-900 font-black">{22 + i}°</span>
          </div>
        ))}
      </div>
    </div>
  );
}
