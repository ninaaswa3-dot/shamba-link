import React from 'react';

export interface FreshCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  headerRight?: React.ReactNode;
}

export const FreshCard: React.FC<FreshCardProps> = ({ children, title, className = '', headerRight }) => {
  return (
    <div className={`agri-glass-card rounded-2xl shadow-xl overflow-hidden flex flex-col bg-white bg-opacity-60 backdrop-blur-xl border border-white/40 ${className}`}>
      {(title || headerRight) && (
        <div className="px-6 py-4 border-b border-gray-100/50 flex justify-between items-center bg-white/20">
          {title && <h2 className="text-xl font-bold text-gray-800">{title}</h2>}
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}
      <div className="p-6 flex-grow">
        {children}
      </div>
    </div>
  );
};
