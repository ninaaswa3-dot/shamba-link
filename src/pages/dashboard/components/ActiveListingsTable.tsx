import React from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { formatPrice } from '../../../lib/format';
import { MoreHorizontal, Eye } from 'lucide-react';

export const ActiveListingsTable: React.FC = () => {
  const listings = useAppStore((state) => state.listings);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  
  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  const activeListings = listings.filter(l => l.farmer_id === farmerProfile.id && l.status === 'active').slice(0, 5);

  return (
    <div className="rounded-[2rem] bg-[#eaf5ee] border border-emerald-200/80 shadow-lg overflow-hidden flex flex-col text-slate-900">
      <div className="p-5 border-b border-emerald-200/60 flex items-center justify-between">
        <h3 className="font-extrabold text-base text-slate-900">Active Listings Management</h3>
        <button className="text-xs text-[#047857] hover:underline font-extrabold">Manage all</button>
      </div>
      
      {activeListings.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-12 h-12 bg-[#d1fae5] rounded-2xl flex items-center justify-center mb-3 border border-[#a7f3d0]">
            <Eye className="w-5 h-5 text-[#047857]" />
          </div>
          <p className="text-sm font-bold text-slate-900">No active listings</p>
          <p className="text-xs text-slate-500 mt-1">Your live produce will appear here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#dcfce7]/60 text-xs font-bold text-slate-600 uppercase tracking-wider border-b border-emerald-200/60">
                <th className="p-4">Produce</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-200/60 font-medium">
              {activeListings.map((listing) => (
                <tr key={listing.id} className="hover:bg-white/60 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white overflow-hidden flex-shrink-0 border border-emerald-200">
                        {listing.image_url ? (
                          <img src={listing.image_url.startsWith('[') ? JSON.parse(listing.image_url)[0] : listing.image_url} alt={listing.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-slate-200" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-slate-900 line-clamp-1">{listing.title}</p>
                        <p className="text-xs text-slate-500 font-semibold">{listing.quantity} {listing.unit}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <p className="text-sm font-black font-mono text-slate-900">{formatPrice(listing.price)}</p>
                    <p className="text-[10px] text-slate-500 font-medium">per {listing.unit}</p>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-[#d1fae5] text-[#047857] border border-[#a7f3d0] text-xs font-mono font-bold">Live</span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-white transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
