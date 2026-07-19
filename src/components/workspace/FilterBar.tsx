import { Search, LayoutGrid, List as ListIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  /** Filter chips, selects, or other controls rendered after the search input */
  children?: ReactNode;
  /** Optional grid/list view toggle */
  view?: 'grid' | 'list';
  onViewChange?: (view: 'grid' | 'list') => void;
}

export default function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  children,
  view,
  onViewChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6 rounded-2xl border border-white/5 bg-white/[0.02] p-3">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full bg-transparent border border-white/5 focus:border-emerald-500/30 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold text-white placeholder:text-neutral-500 outline-none transition-colors"
        />
      </div>

      {children && <div className="flex items-center gap-2 flex-wrap">{children}</div>}

      {view && onViewChange && (
        <div className="flex items-center bg-white/[0.04] rounded-xl p-1 border border-white/5 shrink-0">
          <button
            onClick={() => onViewChange('grid')}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              view === 'grid' ? 'bg-emerald-500 text-slate-950' : 'text-neutral-400 hover:text-white'
            }`}
            aria-label="Grid view"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              view === 'list' ? 'bg-emerald-500 text-slate-950' : 'text-neutral-400 hover:text-white'
            }`}
            aria-label="List view"
          >
            <ListIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
