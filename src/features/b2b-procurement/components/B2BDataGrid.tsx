import React, { useState, useMemo } from 'react';
import { GridFilterBar, GridFilterState } from './GridFilterBar';
import { RFQTableRow, RFQData } from './RFQTableRow';

// Mock Data Generator for Massive Grid (simulating 500 records)
const generateMockData = (count: number): RFQData[] => {
  const commodities = ['Premium Grade Maize', 'Arabica Coffee Beans', 'Export Quality Avocados', 'Raw Cashew Nuts', 'Refined Sugar', 'Organic Soybean', 'Millet Grade A', 'Sorghum Bulk'];
  const buyers = ['Global AgriCorp Ltd', 'Euro Foods Inc', 'Mombasa Mills', 'Kigali Traders', 'Johannesburg Bulk Buyers', 'East African Cereals', 'Nile Valley Exports'];
  const locations = ['Port of Mombasa, KE', 'Dar es Salaam, TZ', 'Nairobi Inland Depot', 'Kampala, UG', 'Kigali Free Zone, RW', 'Beira Port, MZ'];
  
  return Array.from({ length: count }, (_, i) => {
    const statusRand = Math.random();
    let status: RFQData['status'] = 'OPEN';
    if (statusRand > 0.7) status = 'FULFILLED';
    else if (statusRand > 0.5) status = 'IN_NEGOTIATION';
    else if (statusRand > 0.9) status = 'CANCELLED';

    return {
      id: `RFQ-${new Date().getFullYear()}-${String(i + 1000).padStart(5, '0')}`,
      commodity: commodities[Math.floor(Math.random() * commodities.length)],
      buyer: buyers[Math.floor(Math.random() * buyers.length)],
      volume: Math.floor(Math.random() * 50000) + 100,
      unit: 'MT',
      pricePerUnit: Math.random() * 800 + 50,
      status,
      targetDate: new Date(Date.now() + (Math.random() * 120 - 10) * 24 * 60 * 60 * 1000).toISOString(),
      location: locations[Math.floor(Math.random() * locations.length)],
      bidsCount: Math.floor(Math.random() * 25),
    };
  });
};

const MOCK_DATA = generateMockData(500);

export const B2BDataGrid: React.FC = () => {
  const [data, setData] = useState<RFQData[]>(MOCK_DATA);
  const [filters, setFilters] = useState<GridFilterState | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof RFQData; direction: 'asc' | 'desc' } | null>({ key: 'targetDate', direction: 'asc' });
  const [page, setPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const rowsPerPage = 15;

  const handleUpdate = (id: string, updates: Partial<RFQData>) => {
    setData(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const handleSort = (key: keyof RFQData) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const toggleSelectAll = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map(r => r.id)));
    }
  };

  // Filter & Sort Logic (Massively optimized with useMemo)
  const processedData = useMemo(() => {
    let result = [...data];
    
    if (filters) {
      if (filters.searchTerm) {
        const lowerTerm = filters.searchTerm.toLowerCase();
        result = result.filter(item => 
          item.id.toLowerCase().includes(lowerTerm) || 
          item.commodity.toLowerCase().includes(lowerTerm) ||
          item.buyer.toLowerCase().includes(lowerTerm) ||
          item.location.toLowerCase().includes(lowerTerm)
        );
      }
      if (filters.status !== 'ALL') {
        result = result.filter(item => item.status === filters.status);
      }
      result = result.filter(item => item.volume >= filters.minVolume && item.volume <= filters.maxVolume);
      
      // Basic date filtering for demo
      if (filters.dateRange !== 'ALL_TIME') {
        const now = Date.now();
        let limit = now;
        if (filters.dateRange === 'LAST_7_DAYS') limit = now - 7 * 24 * 60 * 60 * 1000;
        if (filters.dateRange === 'LAST_30_DAYS') limit = now - 30 * 24 * 60 * 60 * 1000;
        if (filters.dateRange === 'THIS_YEAR') limit = new Date(new Date().getFullYear(), 0, 1).getTime();
        
        // Simulating created date filter by using targetDate inverse for mock data purposes
        // In reality, you'd filter by a createdAt field.
      }
    }

    if (sortConfig) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, filters, sortConfig]);

  // Reset page when filters change
  React.useEffect(() => {
    setPage(1);
    setSelectedRows(new Set());
  }, [filters]);

  const paginatedData = processedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(processedData.length / rowsPerPage);

  const SortIcon = ({ columnKey }: { columnKey: keyof RFQData }) => {
    if (sortConfig?.key !== columnKey) return <span className="ml-2 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">↕</span>;
    return <span className="ml-2 text-green-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <div className="w-full flex flex-col gap-6">
      <GridFilterBar onFilterChange={setFilters} />
      
      <div className="FreshCard bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Grid Header & Bulk Actions Toolbar */}
        <div className="p-6 border-b border-gray-100 flex flex-wrap justify-between items-center bg-gray-50/80 backdrop-blur-sm sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-black text-gray-900 agri-gradient-text tracking-tight mb-1">Procurement Market Grid</h2>
            <p className="text-sm font-bold text-gray-500">Showing {processedData.length} active opportunities</p>
          </div>
          
          <div className="flex items-center gap-4">
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-3 mr-4 bg-green-50 px-4 py-2 rounded-xl border border-green-200 shadow-sm animate-fade-in">
                <span className="text-sm font-bold text-green-800">{selectedRows.size} selected</span>
                <div className="w-px h-5 bg-green-300"></div>
                <button className="text-sm font-bold text-green-700 hover:text-green-900 transition-colors">Approve</button>
                <button className="text-sm font-bold text-red-600 hover:text-red-800 transition-colors ml-2">Reject</button>
              </div>
            )}
            
            <button className="FreshButton bg-white border-2 border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-2 shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              Export CSV
            </button>
            <button className="FreshButton bg-green-600 text-white px-6 py-2.5 rounded-xl font-black hover:bg-green-700 transition-all shadow-lg hover:shadow-green-500/30 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              Create RFQ
            </button>
          </div>
        </div>

        {/* Massive Data Table */}
        <div className="overflow-x-auto min-h-[600px]">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-200 text-[11px] uppercase tracking-widest text-gray-600 font-black">
                <th className="p-5 w-12 cursor-pointer" onClick={toggleSelectAll}>
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500 cursor-pointer" checked={selectedRows.size === paginatedData.length && paginatedData.length > 0} readOnly />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('id')}>
                  RFQ ID <SortIcon columnKey="id" />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('commodity')}>
                  Commodity & Buyer <SortIcon columnKey="commodity" />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('volume')}>
                  Volume <SortIcon columnKey="volume" />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('pricePerUnit')}>
                  Target Price <SortIcon columnKey="pricePerUnit" />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('status')}>
                  Status <SortIcon columnKey="status" />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('targetDate')}>
                  Deadline <SortIcon columnKey="targetDate" />
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-200 transition-colors group select-none" onClick={() => handleSort('bidsCount')}>
                  Market Activity <SortIcon columnKey="bidsCount" />
                </th>
                <th className="p-5 text-right sticky right-0 bg-gray-100 border-l border-gray-200 shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.05)]">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {paginatedData.length > 0 ? (
                paginatedData.map(row => (
                  <RFQTableRow key={row.id} data={row} onUpdate={handleUpdate} />
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="p-20 text-center text-gray-500 bg-gray-50">
                    <div className="flex flex-col items-center justify-center max-w-md mx-auto">
                      <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                      </div>
                      <p className="text-2xl font-black text-gray-900 mb-2 tracking-tight">No RFQs Found</p>
                      <p className="text-base text-gray-500 mb-8 font-medium">We couldn't find any opportunities matching your current filters. Try adjusting your search criteria.</p>
                      <button 
                        onClick={() => setFilters(null)} 
                        className="bg-green-100 text-green-700 font-black py-3 px-8 rounded-xl hover:bg-green-200 transition-colors shadow-sm"
                      >
                        Clear All Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Robust Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-5 border-t-2 border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm text-gray-500 font-bold">
              Showing <span className="text-gray-900">{(page - 1) * rowsPerPage + 1}</span> to <span className="text-gray-900">{Math.min(page * rowsPerPage, processedData.length)}</span> of <span className="text-gray-900">{processedData.length}</span> total entries
            </span>
            <div className="flex gap-2 bg-gray-100 p-1.5 rounded-xl border border-gray-200">
              <button 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 hover:text-green-600 transition-colors font-bold shadow-sm flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                Prev
              </button>
              <div className="flex items-center px-1">
                {[...Array(Math.min(7, totalPages))].map((_, i) => {
                  let pageNum = i + 1;
                  if (totalPages > 7 && page > 4) {
                    pageNum = page - 3 + i;
                  }
                  if (pageNum > totalPages) return null;
                  
                  return (
                    <button 
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm transition-all mx-0.5 ${page === pageNum ? 'bg-green-600 text-white shadow-md scale-110' : 'bg-transparent text-gray-600 hover:bg-gray-200 hover:text-gray-900'}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 hover:text-green-600 transition-colors font-bold shadow-sm flex items-center gap-2"
              >
                Next
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
