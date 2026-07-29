import React, { useState } from 'react';
import { useAppStore } from '../../../store/useAppStore';

export interface RFQData {
  id: string;
  commodity: string;
  buyer: string;
  volume: number;
  unit: string;
  pricePerUnit: number;
  status: 'OPEN' | 'IN_NEGOTIATION' | 'FULFILLED' | 'CANCELLED';
  targetDate: string;
  location: string;
  bidsCount: number;
}

interface RFQTableRowProps {
  data: RFQData;
  onUpdate: (id: string, updates: Partial<RFQData>) => void;
}

export const RFQTableRow: React.FC<RFQTableRowProps> = ({ data, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<RFQData>>({});

  const handleSave = () => {
    onUpdate(data.id, editData);
    setIsEditing(false);
    setEditData({});
  };

  const statusColors = {
    OPEN: 'bg-emerald-100 text-emerald-800 border-emerald-300 shadow-emerald-500/20',
    IN_NEGOTIATION: 'bg-amber-100 text-amber-800 border-amber-300 shadow-amber-500/20',
    FULFILLED: 'bg-green-100 text-green-800 border-green-300 shadow-green-500/20',
    CANCELLED: 'bg-red-100 text-red-800 border-red-300 shadow-red-500/20',
  };

  const getCommodityIcon = (name: string) => {
    if (name.includes('Maize') || name.includes('Wheat')) return '🌾';
    if (name.includes('Coffee')) return '☕';
    if (name.includes('Avocado')) return '🥑';
    if (name.includes('Sugar')) return '🧊';
    return '📦';
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-green-50/30 transition-all group relative duration-200">
      <td className="p-5 align-middle">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-sm font-black text-gray-900 bg-gray-100 px-2 py-1 rounded inline-block w-max tracking-tight group-hover:bg-green-100 group-hover:text-green-800 transition-colors">{data.id}</span>
          <span className="text-xs text-gray-500 flex items-center gap-1 font-medium mt-1">
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            {data.location}
          </span>
        </div>
      </td>
      <td className="p-5 align-middle">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-200 border border-gray-200 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform shadow-inner">
            {getCommodityIcon(data.commodity)}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-gray-900 text-[15px]">{data.commodity}</span>
            <span className="text-sm font-medium text-gray-500">{data.buyer}</span>
          </div>
        </div>
      </td>
      <td className="p-5 align-middle">
        {isEditing ? (
          <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-green-400 shadow-sm">
            <input 
              type="number" 
              className="w-24 px-2 py-1 border-none bg-transparent font-bold text-gray-900 focus:outline-none focus:ring-0"
              defaultValue={data.volume}
              onChange={(e) => setEditData({ ...editData, volume: Number(e.target.value) })}
            />
            <span className="text-sm font-bold text-gray-400 pr-2">{data.unit}</span>
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            <span className="font-black text-gray-900 text-[15px]">{data.volume.toLocaleString()} {data.unit}</span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Target Vol</span>
          </div>
        )}
      </td>
      <td className="p-5 align-middle">
        {isEditing ? (
          <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-green-400 shadow-sm w-max">
            <span className="text-gray-400 font-bold pl-2">$</span>
            <input 
              type="number" 
              className="w-24 px-2 py-1 border-none bg-transparent font-bold text-green-700 focus:outline-none focus:ring-0"
              defaultValue={data.pricePerUnit}
              onChange={(e) => setEditData({ ...editData, pricePerUnit: Number(e.target.value) })}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            <span className="font-black text-green-700 text-[15px]">${data.pricePerUnit.toFixed(2)}</span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">per {data.unit}</span>
          </div>
        )}
      </td>
      <td className="p-5 align-middle">
        <span className={`FreshBadge px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-full border shadow-sm ${statusColors[data.status]}`}>
          {data.status.replace('_', ' ')}
        </span>
      </td>
      <td className="p-5 align-middle">
        <div className="flex flex-col gap-1">
          <span className="text-[14px] font-bold text-gray-900">{new Date(data.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          {(() => {
            const daysLeft = Math.max(0, Math.floor((new Date(data.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
            if (daysLeft === 0) return <span className="text-xs text-red-600 font-black bg-red-100 px-2 py-0.5 rounded w-max">URGENT</span>;
            if (daysLeft < 7) return <span className="text-xs text-orange-600 font-black bg-orange-100 px-2 py-0.5 rounded w-max">{daysLeft} days left</span>;
            return <span className="text-xs text-green-600 font-black bg-green-100 px-2 py-0.5 rounded w-max">{daysLeft} days left</span>;
          })()}
        </div>
      </td>
      <td className="p-5 align-middle">
        <div className="flex items-center gap-3">
          {data.bidsCount > 0 ? (
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300">
                {[...Array(Math.min(3, data.bidsCount))].map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 border-2 border-white flex items-center justify-center text-xs font-black text-gray-600 z-10 shadow-sm ring-2 ring-transparent hover:ring-green-400 transition-all cursor-pointer">
                    U{i+1}
                  </div>
                ))}
                {data.bidsCount > 3 && (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center text-xs font-black text-white z-0 shadow-sm">
                    +{data.bidsCount - 3}
                  </div>
                )}
              </div>
              <span className="font-bold text-gray-700">{data.bidsCount} bids</span>
            </div>
          ) : (
             <span className="text-sm font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full border border-gray-200 border-dashed">No Bids</span>
          )}
        </div>
      </td>
      <td className="p-5 align-middle text-right">
        {isEditing ? (
          <div className="flex items-center justify-end gap-3 bg-white p-2 rounded-xl shadow-lg border border-gray-200 absolute right-4 top-1/2 -translate-y-1/2 z-20">
            <button onClick={handleSave} className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm font-bold flex items-center gap-2 px-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Save
            </button>
            <button onClick={() => setIsEditing(false)} className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100 transition-colors font-bold px-4">
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-green-600 transition-colors p-2.5 rounded-xl hover:bg-green-100 font-bold border border-transparent hover:border-green-200" title="Quick Edit">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
            </button>
            <button 
              onClick={() => {
                useAppStore.getState().setCrossTabContext({ rfqId: data.id });
                useAppStore.getState().addNotification(
                  'RFQ Inspected',
                  `Viewing details & bid proposals for RFQ #${data.id} (${data.commodity} - ${data.volume} ${data.unit})`,
                  'b2b'
                );
              }} 
              className="text-gray-400 hover:text-emerald-600 transition-colors p-2.5 rounded-xl hover:bg-emerald-100 font-bold border border-transparent hover:border-emerald-200 cursor-pointer" 
              title="View Details & Bids"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};
