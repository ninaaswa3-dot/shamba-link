import React from 'react';
import { ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import type { Profile } from '../types';

interface VerifiedFarmerBadgeProps {
  farmer: Profile;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
  className?: string;
}

export const VerifiedFarmerBadge: React.FC<VerifiedFarmerBadgeProps> = ({
  farmer,
  size = 'md',
  showDetails = false,
  className = '',
}) => {
  const isVerified = farmer.verified_status;

  if (size === 'sm') {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
          isVerified
            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
            : 'bg-slate-100 text-slate-600 border border-slate-200'
        } ${className}`}
      >
        <ShieldCheck className={`w-3 h-3 ${isVerified ? 'text-emerald-600' : 'text-slate-400'}`} />
        <span>{isVerified ? 'Verified Producer' : 'Unverified'}</span>
      </span>
    );
  }

  return (
    <div
      className={`farmer-tag hover:bg-emerald-100/90 transition-all cursor-pointer shadow-sm ${className}`}
    >
      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
      <span className="font-bold text-xs text-emerald-900">{farmer.full_name}</span>
      {farmer.county && (
        <span className="text-[10px] font-mono text-emerald-700/80 border-l border-emerald-300 pl-1.5 ml-1">
          {farmer.county}
        </span>
      )}
      {showDetails && isVerified && (
        <span className="flex items-center gap-1 text-[9px] bg-emerald-600 text-white font-mono font-bold px-1.5 py-0.2 rounded-full ml-1">
          <CheckCircle2 className="w-2.5 h-2.5" /> GPS
        </span>
      )}
    </div>
  );
};

export default VerifiedFarmerBadge;
