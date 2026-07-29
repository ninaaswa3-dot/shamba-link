import React from 'react';

export interface WeatherData {
  temp: number;
  humidity: number;
  windSpeed: number;
  condition: 'Sunny' | 'Rainy' | 'Cloudy' | 'Stormy';
  location: string;
}

export const WeatherWidget: React.FC<{ data: WeatherData }> = ({ data }) => {
  const getIcon = () => {
    switch (data.condition) {
      case 'Sunny':
        return (
          <svg className="w-16 h-16 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 2.78a1 1 0 011.41 0l.71.71a1 1 0 01-1.41 1.41l-.71-.71a1 1 0 010-1.41zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zm-2.78 4.22a1 1 0 010 1.41l-.71.71a1 1 0 11-1.41-1.41l.71-.71a1 1 0 011.41 0zM10 15a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm-4.22-2.78a1 1 0 01-1.41 0l-.71-.71a1 1 0 011.41-1.41l.71.71a1 1 0 010 1.41zM3 10a1 1 0 011-1h1a1 1 0 110 2H4a1 1 0 01-1-1zm2.78-4.22a1 1 0 010-1.41l.71-.71a1 1 0 011.41 1.41l-.71.71a1 1 0 01-1.41 0zM10 5a5 5 0 100 10 5 5 0 000-10z" clipRule="evenodd" />
          </svg>
        );
      case 'Rainy':
        return (
          <svg className="w-16 h-16 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.5 13a3.5 3.5 0 01-3.5-3.5 3.5 3.5 0 013.5-3.5h.5a4.5 4.5 0 018.5 0h.5a3.5 3.5 0 013.5 3.5 3.5 3.5 0 01-3.5 3.5H5.5z" />
          </svg>
        );
      // More conditions could be added here
      default:
        return (
          <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.5 13a3.5 3.5 0 01-3.5-3.5 3.5 3.5 0 013.5-3.5h.5a4.5 4.5 0 018.5 0h.5a3.5 3.5 0 013.5 3.5 3.5 3.5 0 01-3.5 3.5H5.5z" />
          </svg>
        );
    }
  };

  return (
    <div className="agri-glass-card p-6 rounded-2xl shadow-xl flex items-center justify-between">
      <div className="flex flex-col space-y-1">
        <h4 className="text-gray-500 font-semibold uppercase tracking-wider">{data.location}</h4>
        <div className="text-5xl font-extrabold text-gray-800">{data.temp}°C</div>
        <div className="text-lg text-gray-600 font-medium">{data.condition}</div>
      </div>
      <div className="flex flex-col items-center">
        {getIcon()}
        <div className="mt-4 flex space-x-4 text-sm text-gray-600 font-medium">
          <div className="flex items-center space-x-1">
            <span className="font-bold text-blue-600">H:</span>
            <span>{data.humidity}%</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="font-bold text-teal-600">W:</span>
            <span>{data.windSpeed} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
};
