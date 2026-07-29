import React from 'react';
import { MarketplaceHeader } from './MarketplaceHeader';

interface MarketplaceLayoutProps {
  children: React.ReactNode;
}

export const MarketplaceLayout: React.FC<MarketplaceLayoutProps> = ({ children }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative min-h-screen">
      <MarketplaceHeader />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {children}
      </div>
    </div>
  );
};
