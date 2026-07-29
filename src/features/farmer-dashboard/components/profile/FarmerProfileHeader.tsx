import React from 'react';
import { ShieldCheck, ShieldAlert, Sparkles } from 'lucide-react';
import { FreshCard } from '../ui/FreshCard';
import { FreshButton } from '../ui/FreshButton';

export interface FarmerProfileHeaderProps {
  profile: any;
  onVerifyClick: () => void;
}

export const FarmerProfileHeader: React.FC<FarmerProfileHeaderProps> = ({ profile, onVerifyClick }) => {
  return (
    <FreshCard className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center text-3xl font-black text-white shadow-lg shadow-emerald-500/30">
            {profile?.full_name?.charAt(0)?.toUpperCase() || 'F'}
          </div>
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-3xl font-black agri-gradient-text tracking-wide">{profile?.full_name || 'Farmer'}</h2>
              {profile?.verified_status ? (
                <span className="flex items-center text-xs text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full font-bold shadow-sm">
                  <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
                  Verified Farm
                </span>
              ) : (
                <span className="flex items-center text-xs text-gray-700 bg-gray-200 px-3 py-1 rounded-full font-bold">
                  <ShieldAlert className="w-4 h-4 mr-1 text-gray-500" />
                  Unverified
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mt-2 font-semibold">
              County Hub: <strong className="text-gray-900">{profile?.county || 'N/A'}</strong> | Registered phone: <strong className="text-gray-900">{profile?.phone_number || ''}</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {profile && !profile.verified_status && (
            <FreshButton onClick={onVerifyClick} variant="outline" size="md">
              <Sparkles className="w-4 h-4 mr-2" /> Apply for Verification
            </FreshButton>
          )}
        </div>
      </div>
    </FreshCard>
  );
};
