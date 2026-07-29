import React from 'react';

export interface YieldPrediction {
  crop: string;
  expectedTons: number;
  confidenceInterval: [number, number];
  historicalAverage: number;
}

export interface YieldPredictorProps {
  predictions: YieldPrediction[];
}

export const YieldPredictor: React.FC<YieldPredictorProps> = ({ predictions }) => {
  return (
    <div className="agri-glass-card p-6 rounded-2xl shadow-xl flex flex-col space-y-6">
      <h3 className="agri-gradient-text text-2xl font-extrabold uppercase tracking-wide">Yield Predictor (AI)</h3>
      <div className="flex flex-col space-y-4 w-full">
        {predictions.map((pred, i) => {
          // Normalize for a simple SVG bar chart
          const maxVal = Math.max(pred.confidenceInterval[1], pred.historicalAverage) * 1.2;
          const scale = (val: number) => (val / maxVal) * 100;

          return (
            <div key={i} className="flex flex-col space-y-2 p-4 rounded-xl bg-white bg-opacity-20 backdrop-blur-md">
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg text-green-900">{pred.crop}</span>
                <span className="text-sm font-semibold bg-green-200 text-green-800 px-2 py-1 rounded-full">
                  {pred.expectedTons} Tons Expected
                </span>
              </div>
              <svg className="w-full h-12" preserveAspectRatio="none">
                {/* Background track */}
                <rect x="0" y="20" width="100%" height="8" rx="4" fill="#e2e8f0" />
                
                {/* Confidence Interval Band */}
                <rect 
                  x={`${scale(pred.confidenceInterval[0])}%`} 
                  y="18" 
                  width={`${scale(pred.confidenceInterval[1] - pred.confidenceInterval[0])}%`} 
                  height="12" 
                  rx="4" 
                  fill="#86efac" 
                  fillOpacity="0.5"
                />

                {/* Expected Value Marker */}
                <circle cx={`${scale(pred.expectedTons)}%`} cy="24" r="6" fill="#16a34a" />
                <text x={`${scale(pred.expectedTons)}%`} y="12" textAnchor="middle" fontSize="10" fill="#16a34a" fontWeight="bold">
                  Expected
                </text>

                {/* Historical Average Marker */}
                <path d={`M ${scale(pred.historicalAverage)}% 18 L ${scale(pred.historicalAverage)}% 30`} stroke="#94a3b8" strokeWidth="2" strokeDasharray="2 2" />
                <text x={`${scale(pred.historicalAverage)}%`} y="42" textAnchor="middle" fontSize="10" fill="#94a3b8">
                  Historical Avg
                </text>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
};
