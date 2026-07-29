import React, { useState } from 'react';

export interface GridFilterState {
  searchTerm: string;
  status: string;
  minVolume: number;
  maxVolume: number;
  dateRange: string;
  category: string;
}

interface GridFilterBarProps {
  onFilterChange: (filters: GridFilterState) => void;
}

export const GridFilterBar: React.FC<GridFilterBarProps> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState<GridFilterState>({
    searchTerm: '',
    status: 'ALL',
    minVolume: 0,
    maxVolume: 1000000,
    dateRange: 'LAST_30_DAYS',
    category: 'ALL'
  });
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleChange = (key: keyof GridFilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="FreshCard bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col gap-6 transition-all duration-300 hover:shadow-md">
      <div className="flex flex-wrap items-center gap-4 justify-between">
        {/* Massive Search Input */}
        <div className="flex-1 min-w-[350px]">
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-gray-400 group-focus-within:text-green-500 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </span>
            <input 
              type="text" 
              placeholder="Search RFQs by ID, commodity, buyer, or location..." 
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-100 focus:ring-0 focus:border-green-500 transition-all outline-none text-gray-700 bg-gray-50/50 text-lg font-medium shadow-inner placeholder-gray-400"
              value={filters.searchTerm}
              onChange={(e) => handleChange('searchTerm', e.target.value)}
            />
            {filters.searchTerm && (
              <button 
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-red-500 transition-colors"
                onClick={() => handleChange('searchTerm', '')}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            )}
          </div>
        </div>
        
        {/* Quick Filters */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <select 
              className="py-4 pl-4 pr-10 rounded-xl border-2 border-gray-100 focus:ring-0 focus:border-green-500 outline-none text-gray-700 bg-white appearance-none font-bold shadow-sm cursor-pointer hover:border-gray-200 transition-colors"
              value={filters.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="OPEN">🟢 Open for Bids</option>
              <option value="IN_NEGOTIATION">🟡 In Negotiation</option>
              <option value="FULFILLED">✅ Fulfilled</option>
              <option value="CANCELLED">🔴 Cancelled</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          <div className="relative">
            <select 
              className="py-4 pl-4 pr-10 rounded-xl border-2 border-gray-100 focus:ring-0 focus:border-green-500 outline-none text-gray-700 bg-white appearance-none font-bold shadow-sm cursor-pointer hover:border-gray-200 transition-colors"
              value={filters.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              <option value="ALL">All Commodities</option>
              <option value="CEREALS">🌾 Cereals & Grains</option>
              <option value="FRUITS">🍎 Fruits & Veg</option>
              <option value="DAIRY">🥛 Dairy Products</option>
              <option value="FERTILIZER">🧪 Fertilizers</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
          
          <button 
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className={`FreshButton py-4 px-6 rounded-xl font-bold transition-all flex items-center gap-2 border-2 ${isAdvancedOpen ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-gray-100 hover:border-gray-200'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
            {isAdvancedOpen ? 'Hide Filters' : 'Advanced Filters'}
          </button>
        </div>
      </div>
      
      {/* Advanced Filter Panel (Massive Dropdown Content) */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isAdvancedOpen ? 'max-h-[500px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 flex flex-wrap items-start gap-10">
          
          <div className="flex flex-col gap-3">
            <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Volume Range (Metric Tons)</span>
            <div className="flex items-center gap-3">
              <div className="relative">
                <input 
                  type="number" 
                  className="w-32 px-4 py-3 border-2 border-gray-200 rounded-lg text-sm font-bold outline-none focus:border-green-500 focus:bg-white bg-gray-100 transition-all" 
                  placeholder="Min" 
                  value={filters.minVolume} 
                  onChange={(e) => handleChange('minVolume', Number(e.target.value))} 
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">MT</span>
              </div>
              <span className="text-gray-400 font-bold">-</span>
              <div className="relative">
                <input 
                  type="number" 
                  className="w-32 px-4 py-3 border-2 border-gray-200 rounded-lg text-sm font-bold outline-none focus:border-green-500 focus:bg-white bg-gray-100 transition-all" 
                  placeholder="Max" 
                  value={filters.maxVolume} 
                  onChange={(e) => handleChange('maxVolume', Number(e.target.value))} 
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">MT</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Date Range (Created)</span>
            <div className="flex rounded-lg shadow-sm border-2 border-gray-200 overflow-hidden">
              <button 
                className={`px-6 py-3 text-sm font-bold transition-colors ${filters.dateRange === 'LAST_7_DAYS' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                onClick={() => handleChange('dateRange', 'LAST_7_DAYS')}
              >
                7 Days
              </button>
              <button 
                className={`px-6 py-3 text-sm font-bold border-l border-gray-200 transition-colors ${filters.dateRange === 'LAST_30_DAYS' ? 'bg-green-600 text-white border-l-transparent' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                onClick={() => handleChange('dateRange', 'LAST_30_DAYS')}
              >
                30 Days
              </button>
              <button 
                className={`px-6 py-3 text-sm font-bold border-l border-gray-200 transition-colors ${filters.dateRange === 'THIS_YEAR' ? 'bg-green-600 text-white border-l-transparent' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                onClick={() => handleChange('dateRange', 'THIS_YEAR')}
              >
                This Year
              </button>
              <button 
                className={`px-6 py-3 text-sm font-bold border-l border-gray-200 transition-colors ${filters.dateRange === 'ALL_TIME' ? 'bg-green-600 text-white border-l-transparent' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                onClick={() => handleChange('dateRange', 'ALL_TIME')}
              >
                All Time
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 ml-auto">
            <span className="text-xs font-black text-transparent uppercase tracking-widest select-none">Actions</span>
            <button 
              className="text-red-500 hover:text-red-700 hover:bg-red-50 font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
              onClick={() => {
                const reset = {
                  searchTerm: '',
                  status: 'ALL',
                  minVolume: 0,
                  maxVolume: 1000000,
                  dateRange: 'LAST_30_DAYS',
                  category: 'ALL'
                };
                setFilters(reset);
                onFilterChange(reset);
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              Reset Filters
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
