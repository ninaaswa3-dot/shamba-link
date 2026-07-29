import React, { createContext, useContext, useState } from 'react';

export type SortOption = 'default' | 'priceAsc' | 'priceDesc' | 'slots';
export type MarketTab = 'all' | 'standard' | 'projects';
export type ViewMode = 'wide' | 'grid' | 'map';

interface MarketplaceContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCounty: string;
  setSelectedCounty: (county: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedFarmerFilter: string;
  setSelectedFarmerFilter: (farmer: string) => void;
  activeMarketTab: MarketTab;
  setActiveMarketTab: (tab: MarketTab) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  minPrice: string;
  setMinPrice: (price: string) => void;
  maxPrice: string;
  setMaxPrice: (price: string) => void;
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFarmerFilter, setSelectedFarmerFilter] = useState('');
  const [activeMarketTab, setActiveMarketTab] = useState<MarketTab>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('wide');

  return (
    <MarketplaceContext.Provider value={{
      searchQuery, setSearchQuery,
      selectedCounty, setSelectedCounty,
      selectedCategory, setSelectedCategory,
      selectedFarmerFilter, setSelectedFarmerFilter,
      activeMarketTab, setActiveMarketTab,
      sortBy, setSortBy,
      minPrice, setMinPrice,
      maxPrice, setMaxPrice,
      selectedTag, setSelectedTag,
      viewMode, setViewMode
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
