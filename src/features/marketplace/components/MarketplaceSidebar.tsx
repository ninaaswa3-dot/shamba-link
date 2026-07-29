import React from 'react';
import { Search, X, LayoutGrid, MapPin, Rows } from 'lucide-react';
import { useMarketplace } from './MarketplaceContext';
import { FilterAccordion } from './FilterAccordion';
import { RangeSlider } from './RangeSlider';
import { KENYA_COUNTIES } from '../../../utils/counties';
import { ATTRIBUTE_TAGS } from '../../../lib/catalog';

export const MarketplaceSidebar: React.FC = () => {
  const {
    searchQuery, setSearchQuery,
    selectedCounty, setSelectedCounty,
    selectedCategory, setSelectedCategory,
    sortBy, setSortBy,
    minPrice, setMinPrice,
    maxPrice, setMaxPrice,
    selectedTag, setSelectedTag,
    activeMarketTab, setActiveMarketTab,
    viewMode, setViewMode
  } = useMarketplace();

  const categories = [
    { id: 'All', label: 'All Categories' },
    { id: 'animal', label: 'Live Animals' },
    { id: 'animal_product', label: 'Animal Products' },
    { id: 'vegetable', label: 'Vegetables' },
    { id: 'fruit', label: 'Fruits' },
    { id: 'grain', label: 'Grains & Legumes' },
    { id: 'herb_spice', label: 'Herbs & Spices' },
    { id: 'other', label: 'Farm Supplies' },
  ];

  return (
    <div className="lg:col-span-1 space-y-6">
      <div className="agri-glass-panel rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-6">
        {/* View Mode Toggle: Wide vs Grid vs Command Map */}
        <div>
          <label className="block text-[11px] font-black text-slate-500 uppercase tracking-widest mb-2 pl-1">
            Display Mode
          </label>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200 shadow-inner text-[11px]">
            <button
              onClick={() => setViewMode('wide')}
              className={`flex flex-col sm:flex-row items-center justify-center space-x-1 py-2 rounded-xl font-extrabold transition-all cursor-pointer ${
                viewMode === 'wide'
                  ? 'bg-emerald-500 text-slate-950 shadow-md border border-emerald-300'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Spacious Panoramic Wide Layout"
            >
              <Rows className="w-3.5 h-3.5" />
              <span>Wide</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex flex-col sm:flex-row items-center justify-center space-x-1 py-2 rounded-xl font-extrabold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-emerald-500 text-slate-950 shadow-md border border-emerald-300'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Bionic Grid View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex flex-col sm:flex-row items-center justify-center space-x-1 py-2 rounded-xl font-extrabold transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-emerald-500 text-slate-950 shadow-md border border-emerald-300'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Geo Command Center Map"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
          </div>
        </div>

        <div>
          <div className="relative">
            <Search className="w-4 h-4 text-emerald-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search marketplace..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full fresh-input rounded-xl pl-11 pr-4 py-3 text-sm font-bold shadow-sm"
            />
          </div>
        </div>

        <div className="flex bg-slate-100/80 p-1.5 rounded-full border border-slate-200 text-xs font-bold shadow-inner">
          <button
            onClick={() => setActiveMarketTab('all')}
            className={`flex-1 px-3 py-2 rounded-full transition-all cursor-pointer ${
              activeMarketTab === 'all' ? 'bg-white text-emerald-700 shadow-sm border border-emerald-100' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveMarketTab('standard')}
            className={`flex-1 px-3 py-2 rounded-full transition-all cursor-pointer ${
              activeMarketTab === 'standard' ? 'bg-white text-emerald-700 shadow-sm border border-emerald-100' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Storefront
          </button>
          <button
            onClick={() => setActiveMarketTab('projects')}
            className={`flex-1 px-3 py-2 rounded-full transition-all cursor-pointer ${
              activeMarketTab === 'projects' ? 'bg-white text-emerald-700 shadow-sm border border-emerald-100' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Pre-Order
          </button>
        </div>

        <FilterAccordion title="Categories" defaultOpen>
          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(isActive ? 'All' : cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-bold transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm' 
                      : 'bg-white border-slate-200 text-slate-500 hover:border-emerald-300 hover:text-emerald-600'
                  }`}
                >
                  {cat.label}
                  {isActive && cat.id !== 'All' && <X className="w-3 h-3" />}
                </button>
              );
            })}
          </div>
        </FilterAccordion>

        <FilterAccordion title="Price Range">
          <RangeSlider 
            min={minPrice} max={maxPrice} 
            onMinChange={setMinPrice} onMaxChange={setMaxPrice} 
          />
        </FilterAccordion>

        <FilterAccordion title="Location">
          <select
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value)}
            className="fresh-input rounded-xl px-4 py-3 text-xs font-bold outline-none w-full shadow-sm mt-2"
          >
            <option value="All">All Counties</option>
            {KENYA_COUNTIES.map((c) => (
              <option key={c.code} value={c.name}>{c.name} County</option>
            ))}
          </select>
        </FilterAccordion>

        <FilterAccordion title="Sort By">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="fresh-input rounded-xl px-4 py-3 text-xs font-bold outline-none w-full shadow-sm mt-2"
          >
            <option value="default">Default Sort</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
            <option value="slots">Slots: High to Low</option>
          </select>
        </FilterAccordion>

        <FilterAccordion title="Quality Tags">
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="fresh-input rounded-xl px-4 py-3 text-xs font-bold outline-none w-full shadow-sm mt-2"
          >
            <option value="">All Quality Tags</option>
            {ATTRIBUTE_TAGS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </FilterAccordion>
      </div>
    </div>
  );
};
