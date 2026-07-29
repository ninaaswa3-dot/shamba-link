import React from 'react';
import { motion } from 'motion/react';
import { X, Shield, Clock, Truck, ChevronRight, MapPin, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PhotoGallery from '../../../components/PhotoGallery';
import { FreshButton } from './shared/FreshButton';
import { FreshBadge } from './shared/FreshBadge';
import { useAppStore } from '../../../store/useAppStore';

interface InspectionDrawerProps {
  listing: any;
  farmer: any;
  onClose: () => void;
  onStartReservation: (listing: any, farmer: any) => void;
  onContact: (listing: any, farmer: any) => void;
  onOpenFarmerProfile: (farmer: any) => void;
}

export const InspectionDrawer: React.FC<InspectionDrawerProps> = ({
  listing,
  farmer,
  onClose,
  onStartReservation,
  onContact,
  onOpenFarmerProfile
}) => {
  const navigate = useNavigate();
  const setCrossTabContext = useAppStore((state) => state.setCrossTabContext);
  const isProj = listing.listing_type === 'project';

  const handleInspectOnMap = () => {
    setCrossTabContext({
      mapLocation: {
        latitude: listing.latitude || -1.15,
        longitude: listing.longitude || 36.85,
        title: listing.title,
        subtitle: `${farmer.full_name} (${listing.county || 'Farm Location'})`
      },
      listingId: listing.id
    });
    onClose();
    navigate('/platform/logistics/fleet');
  };

  const handleAskAI = () => {
    setCrossTabContext({
      aiPrompt: `I am inspecting "${listing.title}" by ${farmer.full_name} in ${listing.county || farmer.county} County priced at KES ${listing.price}/${listing.unit}. What are the growth requirements, market value, and disease prevention tips for this batch?`,
      listingId: listing.id
    });
    onClose();
    navigate('/platform/ai');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
      />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="w-full max-w-md bg-white/95 backdrop-blur-2xl border-l border-emerald-100 h-full relative z-50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
        role="dialog"
      >
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-4">
            <div>
              <span className="text-[10px] font-black text-agri-green-500 uppercase tracking-widest">Inspection Drawer</span>
              <h3 className="font-extrabold text-gray-900 dark:text-white text-base leading-snug mt-0.5">{listing.title}</h3>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-900 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <PhotoGallery imageUrl={listing.image_url} title={listing.title} />

          <div className="space-y-2">
            <h4 className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-wider pl-0.5">Specifications Summary</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-white/5 rounded-2xl p-4">
              {listing.description}
            </p>
          </div>

          {/* Quick Cross-Tab Shortcuts */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleInspectOnMap}
              className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-100 transition-all shadow-sm"
            >
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Inspect on Map</span>
            </button>

            <button
              onClick={handleAskAI}
              className="p-3 rounded-xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-500/20 text-teal-800 dark:text-teal-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-teal-100 transition-all shadow-sm"
            >
              <Bot className="w-4 h-4 text-teal-600" />
              <span>Ask AI Agronomist</span>
            </button>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-white/5 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-10 h-10 bg-agri-green-100 dark:bg-agri-green-900 rounded-xl flex items-center justify-center font-black text-agri-green-700 dark:text-agri-green-400 text-sm shadow-sm shrink-0">
                {farmer.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h5 className="text-sm font-bold text-gray-900 dark:text-white truncate">{farmer.full_name}</h5>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 font-medium truncate">
                  {listing.county || farmer.county} County • {farmer.verified_status ? 'Verified' : 'Standard'}
                </p>
              </div>
            </div>
            <FreshButton
              variant="outline"
              size="sm"
              onClick={() => onOpenFarmerProfile(farmer)}
              className="shrink-0"
            >
              Profile
            </FreshButton>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-wider pl-0.5">Verification & Health Audits</h4>
            <div className="space-y-2 text-xs font-medium">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900/60 rounded-xl border border-gray-100 dark:border-white/5">
                <span className="flex items-center text-gray-600 dark:text-gray-400">
                  <Shield className="w-4 h-4 text-agri-green-500 mr-2" />
                  Vaccination Certificate
                </span>
                <FreshBadge variant="success">Passed</FreshBadge>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900/60 rounded-xl border border-gray-100 dark:border-white/5">
                <span className="flex items-center text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4 text-agri-green-500 mr-2" />
                  Delivery Route
                </span>
                <span className="text-gray-900 dark:text-white font-bold">Nairobi Cold Chain</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900/60 rounded-xl border border-gray-100 dark:border-white/5">
                <span className="flex items-center text-gray-600 dark:text-gray-400">
                  <Truck className="w-4 h-4 text-agri-green-500 mr-2" />
                  Shipping Time
                </span>
                <span className="text-gray-900 dark:text-white font-bold">4 Hours (on Ice)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-white/5 pt-4 mt-6">
          {isProj ? (
            <FreshButton
              variant="primary"
              fullWidth
              onClick={() => {
                onClose();
                onStartReservation(listing, farmer);
              }}
            >
              <span>Pre-Order Slots</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </FreshButton>
          ) : (
            <FreshButton
              variant="secondary"
              fullWidth
              onClick={() => {
                onClose();
                onContact(listing, farmer);
              }}
            >
              Inquire Direct (Immediate Stock)
            </FreshButton>
          )}
        </div>
      </motion.div>
    </div>
  );
};

