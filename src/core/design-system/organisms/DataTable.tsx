import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../atoms/Button';
import { Typography } from '../atoms/Typography';
import { Input } from '../atoms/Input';
import { Search, ChevronDown, ChevronUp, MoreHorizontal, Filter } from 'lucide-react';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  onRowClick?: (item: T) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyState?: React.ReactNode;
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  onRowClick,
  searchable = true,
  searchPlaceholder = 'Search...',
  emptyState = 'No data available.',
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const processedData = React.useMemo(() => {
    let filtered = [...data];

    if (search) {
      filtered = filtered.filter((item) =>
        Object.values(item as Record<string, unknown>).some((val) =>
          String(val).toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    if (sortConfig) {
      filtered.sort((a, b) => {
        // @ts-ignore
        const aVal = a[sortConfig.key];
        // @ts-ignore
        const bVal = b[sortConfig.key];
        if (aVal < bVal) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [data, search, sortConfig]);

  return (
    <div className="w-full bg-slate-900/50 rounded-2xl border border-white/5 overflow-hidden flex flex-col backdrop-blur-xl">
      {/* Toolbar */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between gap-4">
        {searchable && (
          <div className="w-full max-w-sm">
            <Input
              leftIcon={<Search className="w-4 h-4" />}
              placeholder={searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900/50"
            />
          </div>
        )}
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 transition-colors border border-transparent hover:border-white/5">
            <Filter className="w-4 h-4" />
          </button>
          <button className="p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 transition-colors border border-transparent hover:border-white/5">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table Area */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase bg-slate-900/80 text-slate-400 border-b border-white/5">
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={String(col.key)}
                  scope="col"
                  className={cn(
                    'px-6 py-4 font-medium tracking-wider',
                    col.sortable && 'cursor-pointer hover:text-white transition-colors select-none'
                  )}
                  onClick={() => col.sortable && handleSort(String(col.key))}
                >
                  <div className="flex items-center gap-2">
                    {col.header}
                    {col.sortable && (
                      <div className="flex flex-col">
                        <ChevronUp
                          className={cn(
                            'w-3 h-3 -mb-1',
                            sortConfig?.key === col.key && sortConfig.direction === 'asc'
                              ? 'text-emerald-400'
                              : 'text-slate-600'
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            'w-3 h-3',
                            sortConfig?.key === col.key && sortConfig.direction === 'desc'
                              ? 'text-emerald-400'
                              : 'text-slate-600'
                          )}
                        />
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {processedData.length > 0 ? (
                processedData.map((item, i) => (
                  <motion.tr
                    key={keyExtractor(item)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: Math.min(i * 0.05, 0.5) }}
                    onClick={() => onRowClick?.(item)}
                    className={cn(
                      'border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors',
                      onRowClick && 'cursor-pointer'
                    )}
                  >
                    {columns.map((col) => (
                      <td key={String(col.key)} className="px-6 py-4 whitespace-nowrap">
                        {col.render ? col.render(item) : String((item as any)[col.key])}
                      </td>
                    ))}
                  </motion.tr>
                ))
              ) : (
                <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Search className="w-8 h-8 opacity-20" />
                      <Typography variant="muted">{emptyState}</Typography>
                    </div>
                  </td>
                </motion.tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
