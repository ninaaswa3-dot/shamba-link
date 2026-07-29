import React from 'react';
import { Inbox, Edit3, Trash2 } from 'lucide-react';
import { FreshCard } from '../ui/FreshCard';
import { FreshBadge } from '../ui/FreshBadge';
import { FreshButton } from '../ui/FreshButton';

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  unit: string;
  quantity: number;
  image_url: string;
  listing_type: string;
  status: string;
}

export interface ListingManagerProps {
  listings: Listing[];
  isOffline: boolean;
  onPayFee: (id: string, amount: number) => void;
  onEdit: (listing: Listing) => void;
  onDelete: (id: string) => void;
}

export const ListingManager: React.FC<ListingManagerProps> = ({ listings, isOffline, onPayFee, onEdit, onDelete }) => {
  return (
    <FreshCard title="My Listed Batches & Stock">
      {listings.length === 0 ? (
        <div className="py-16 text-center bg-gray-50 rounded-2xl p-6 flex flex-col items-center justify-center border border-gray-100 space-y-4 max-w-sm mx-auto">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <Inbox className="w-8 h-8 text-green-600" />
          </div>
          <div className="space-y-2">
            <p className="text-lg text-gray-800 font-extrabold">No produce listed yet</p>
            <p className="text-sm text-gray-500 leading-relaxed font-semibold">
              You don't have any active produce batches listed for sale. List standard crops or pre-order projects to connect directly to local buyers.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((list) => (
            <div
              key={list.id}
              className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-gray-100 rounded-2xl hover:shadow-md bg-white transition-all duration-300"
            >
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 relative shrink-0 shadow-inner">
                  <img src={list.image_url} alt={list.title} className="w-full h-full object-cover" />
                  {list.listing_type === 'project' && (
                    <div className="absolute top-1 left-1 bg-green-500 text-white text-xs font-black px-2 py-0.5 rounded shadow">
                      PROJ
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{list.title}</h4>
                  <p className="text-sm text-gray-500 line-clamp-1 mt-1 font-medium">{list.description}</p>
                  
                  <div className="flex items-center space-x-3 mt-2 text-sm font-semibold text-gray-700">
                    <span className="text-green-600">KES {list.price} / {list.unit}</span>
                    <span className="text-gray-300">|</span>
                    <span>Stock: {list.quantity} {list.unit}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 border-t border-gray-50 pt-4 md:pt-0 md:border-t-0 shrink-0">
                <div>
                  {list.status === 'pending_payment' && <FreshBadge label="Unpaid" variant="warning" />}
                  {list.status === 'active' && <FreshBadge label="Live" variant="success" />}
                  {list.status === 'sold' && <FreshBadge label="Sold" variant="neutral" />}
                </div>

                <div className="flex items-center space-x-2">
                  {list.status === 'pending_payment' && (
                    <FreshButton
                      onClick={() => onPayFee(list.id, list.listing_type === 'project' ? 50 : 30)}
                      disabled={isOffline}
                      size="sm"
                    >
                      Pay fee
                    </FreshButton>
                  )}

                  <button
                    onClick={() => onEdit(list)}
                    className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl transition-all"
                    title="Edit details"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDelete(list.id)}
                    className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all"
                    title="Delete listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </FreshCard>
  );
};
