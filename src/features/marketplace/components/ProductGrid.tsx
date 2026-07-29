import React from 'react';
import { Search } from 'lucide-react';
import { useMarketplace } from './MarketplaceContext';
import { PremiumProductCard } from './PremiumProductCard';
import { BionicWideCard } from './BionicWideCard';
import { BionicAdSpotlight } from './BionicAdSpotlight';
import { FeaturedAdCard } from './FeaturedAdCard';
import { useAppStore } from '../../../store/useAppStore';
import { FreshButton } from './shared/FreshButton';
import GeoCommandMap from '../../../components/GeoCommandMap';

interface ProductGridProps {
  onOpenDetails: (listing: any) => void;
  onStartReservation: (listing: any, farmer: any) => void;
  onContact: (listing: any, farmer: any) => void;
  onOpenFarmerProfile: (farmer: any) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  onOpenDetails,
  onStartReservation,
  onContact,
  onOpenFarmerProfile,
}) => {
  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);
  
  const {
    searchQuery, selectedCounty, selectedCategory, selectedFarmerFilter,
    activeMarketTab, sortBy, minPrice, maxPrice, selectedTag, viewMode,
    setSearchQuery, setSelectedCounty, setSelectedCategory, 
    setSelectedFarmerFilter, setActiveMarketTab, setSortBy
  } = useMarketplace();

  // If Map View mode is selected, render the Mavuno Geo-Command Center Map
  if (viewMode === 'map') {
    return (
      <div className="lg:col-span-3 space-y-4">
        {selectedFarmerFilter && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex justify-between items-center text-sm text-emerald-800 font-medium shadow-sm">
            <span>Filtering Geo Map by farmer: <strong className="font-extrabold">{selectedFarmerFilter}</strong></span>
            <FreshButton variant="outline" size="sm" onClick={() => setSelectedFarmerFilter('')}>
              Clear Filter
            </FreshButton>
          </div>
        )}
        <GeoCommandMap
          onSelectFarmer={(farmerName) => setSelectedFarmerFilter(farmerName)}
          onSelectListing={onOpenDetails}
          searchQuery={searchQuery}
          selectedCounty={selectedCounty}
          selectedCategory={selectedCategory}
          selectedFarmerFilter={selectedFarmerFilter}
          activeMarketTab={activeMarketTab}
        />
      </div>
    );
  }

  const activeListings = listings.filter((l) => l.status === 'active');
  const filteredListings = activeListings.filter((list) => {
    const farmer = profiles.find((p) => p.id === list.farmer_id);
    const matchesSearch = list.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (list.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCounty = selectedCounty === 'All' || (farmer?.county === selectedCounty);
    
    const categoryLower = list.title.toLowerCase();
    let matchesCategory = true;
    if (selectedCategory !== 'All') {
      const cleanTags = list.tags || [];
      const matchesKindTag = cleanTags.includes(selectedCategory);
      const isPoultry = categoryLower.includes('broiler') || categoryLower.includes('poultry') || categoryLower.includes('chicken') || categoryLower.includes('egg');
      const isRabbit = categoryLower.includes('rabbit') || categoryLower.includes('bunny') || categoryLower.includes('weaning') || categoryLower.includes('doe');
      
      if (selectedCategory === 'animal') {
        matchesCategory = matchesKindTag || isPoultry || isRabbit;
      } else if (selectedCategory === 'animal_product') {
        matchesCategory = matchesKindTag || categoryLower.includes('milk') || categoryLower.includes('honey') || categoryLower.includes('eggs');
      } else {
        matchesCategory = matchesKindTag;
      }
    }

    const matchesFarmer = !selectedFarmerFilter || (farmer?.full_name === selectedFarmerFilter);
    const matchesTab = activeMarketTab === 'all' || 
                       (activeMarketTab === 'standard' && list.listing_type === 'standard') || 
                       (activeMarketTab === 'projects' && list.listing_type === 'project');
    const matchesMinPrice = !minPrice || list.price >= Number(minPrice);
    const matchesMaxPrice = !maxPrice || list.price <= Number(maxPrice);
    const matchesTag = !selectedTag || (list.tags || []).includes(selectedTag);

    return matchesSearch && matchesCounty && matchesCategory && matchesFarmer && matchesTab && matchesMinPrice && matchesMaxPrice && matchesTag;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    if (sortBy === 'slots') return b.quantity - a.quantity;
    return 0;
  });

  if (sortedListings.length === 0) {
    return (
      <div className="lg:col-span-3 py-16 text-center rounded-3xl agri-glass-card space-y-5 flex flex-col items-center justify-center p-6 border border-emerald-100 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
          <Search className="w-8 h-8 text-emerald-500 animate-float" />
        </div>
        <div className="space-y-2 max-w-md">
          <p className="text-lg text-slate-900 font-extrabold">No active listings match your filters</p>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            We couldn't find any produce listings matching your criteria in {selectedCounty === 'All' ? 'any county' : `${selectedCounty} County`}. Try resetting the search or category filters.
          </p>
        </div>
        <FreshButton 
          onClick={() => { 
            setSearchQuery(''); setSelectedCounty('All'); setSelectedCategory('All'); 
            setSelectedFarmerFilter(''); setActiveMarketTab('all'); setSortBy('default'); 
          }} 
        >
          Reset Catalog Filters
        </FreshButton>
      </div>
    );
  }

  return (
    <div className="lg:col-span-3 space-y-6">
      {selectedFarmerFilter && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex justify-between items-center text-sm text-emerald-800 font-medium shadow-sm animate-in slide-in-from-top-2">
          <span>Showing active batches from: <strong className="font-extrabold">{selectedFarmerFilter}</strong></span>
          <FreshButton variant="outline" size="sm" onClick={() => setSelectedFarmerFilter('')}>
            Clear Filter
          </FreshButton>
        </div>
      )}

      {/* Render Wide Horizontal Mode vs Bionic Grid Mode */}
      {viewMode === 'wide' ? (
        <div className="space-y-6 animate-in fade-in duration-300">
          {sortedListings.map((list, index) => {
            const farmer = profiles.find((p) => p.id === list.farmer_id) || profiles[0];
            const shouldInsertAd = index > 0 && index % 3 === 0;

            return (
              <React.Fragment key={list.id}>
                {shouldInsertAd && (
                  <BionicAdSpotlight
                    title="Direct Farm Gate Escrow Guarantee"
                    subtitle="Secure high-volume produce orders with verified M-PESA escrow payouts and GPS delivery checks."
                    onCtaClick={() => onOpenDetails(list)}
                  />
                )}
                <BionicWideCard
                  listing={list}
                  farmer={farmer}
                  onOpenDetails={onOpenDetails}
                  onStartReservation={onStartReservation}
                  onContact={onContact}
                  onOpenFarmerProfile={onOpenFarmerProfile}
                />
              </React.Fragment>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8 animate-in fade-in duration-300">
          {sortedListings.map((list, index) => {
            const farmer = profiles.find((p) => p.id === list.farmer_id) || profiles[0];
            const shouldInsertAd = index > 0 && index % 4 === 0;

            return (
              <React.Fragment key={list.id}>
                {shouldInsertAd && (
                  <FeaturedAdCard 
                    title="Direct Farm Gate Escrow Guarantee"
                    subtitle="Secure high-volume produce orders with verified M-PESA escrow payouts and GPS delivery checks."
                    onCtaClick={() => onOpenDetails(list)}
                  />
                )}
                <PremiumProductCard
                  listing={list}
                  farmer={farmer}
                  onOpenDetails={onOpenDetails}
                  onStartReservation={onStartReservation}
                  onContact={onContact}
                  onOpenFarmerProfile={onOpenFarmerProfile}
                />
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
};

