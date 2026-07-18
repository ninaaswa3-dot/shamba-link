import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { X, Smartphone, User, MapPin, Sparkles, AlertTriangle } from 'lucide-react';
import { Role } from '../types';
import { KENYA_COUNTIES } from '../utils/counties';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const signUp = useAppStore((state) => state.signUp);
  const signIn = useAppStore((state) => state.signIn);
  const verifyOTP = useAppStore((state) => state.verifyOTP);
  const authError = useAppStore((state) => state.authError);

  const [mode, setMode] = useState<'signin' | 'signup' | 'otp'>('signin');
  
  // Fields
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [county, setCounty] = useState('Kiambu');
  const [role, setRole] = useState<Role>('buyer');
  const [otpCode, setOtpCode] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setLoading(true);
    setMessage('');

    const success = await signIn(phone);
    setLoading(false);
    if (success) {
      setMessage('OTP Verification code sent via SMS (Sandbox: Enter any code)');
      setMode('otp');
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !fullName) return;
    setLoading(true);
    setMessage('');

    const success = await signUp(phone, fullName, county, role);
    setLoading(false);
    if (success) {
      setMessage('Registration successful! Authenticated.');
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 4) return;
    setLoading(true);

    const success = await verifyOTP(phone, otpCode);
    setLoading(false);
    if (success) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-[#0b0f19] border border-white/10 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-200 text-white">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white transition-colors cursor-pointer"
          aria-label="Close authentication form"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 mt-2">
          <h2 className="text-xl font-black text-white tracking-wide" id="auth-modal-title">
            {mode === 'signin' && 'Sign In to ShambaLink'}
            {mode === 'signup' && 'Create ShambaLink Account'}
            {mode === 'otp' && 'Verify Phone Number'}
          </h2>
          <p className="text-xs text-neutral-455 mt-1 font-semibold">
            {mode === 'signin' && 'Access listings, pre-orders, and contract RFQs.'}
            {mode === 'signup' && 'Connect directly with buyers and local shambas.'}
            {mode === 'otp' && `Enter the 6-digit code sent to ${phone}`}
          </p>
        </div>

        {/* Error banner */}
        {authError && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-450 text-xs flex items-start space-x-2 mb-4 font-semibold">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-rose-500" />
            <span>{authError}</span>
          </div>
        )}

        {/* Success banner */}
        {message && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs mb-4 font-semibold">
            {message}
          </div>
        )}

        {/* FORMS */}
        {mode === 'signin' && (
          <form onSubmit={handleSignInSubmit} className="space-y-4">
            <div>
              <label htmlFor="auth-phone" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">M-Pesa Phone Number</label>
              <div className="relative">
                <Smartphone className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3.5" />
                <input
                  id="auth-phone"
                  type="tel"
                  placeholder="e.g. 0712345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full premium-input rounded-xl pl-10 pr-4 py-2.5 text-xs"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-505 text-slate-905 font-black py-2.5 rounded-full text-xs transition-all active:scale-[0.98] cursor-pointer shadow-lg shadow-emerald-500/10 text-slate-950"
            >
              {loading ? 'Sending OTP...' : 'Request OTP Code'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="text-xs text-emerald-400 font-extrabold hover:underline cursor-pointer bg-transparent border-none"
              >
                Don't have an account? Register Here
              </button>
            </div>
          </form>
        )}

        {mode === 'signup' && (
          <form onSubmit={handleSignUpSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Full Name / Business Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3.5" />
                <input
                  id="reg-name"
                  type="text"
                  placeholder="e.g. Mama Beatrice"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full premium-input rounded-xl pl-10 pr-4 py-2.5 text-xs"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-phone" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">M-Pesa Phone Number</label>
              <div className="relative">
                <Smartphone className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3.5" />
                <input
                  id="reg-phone"
                  type="tel"
                  placeholder="e.g. 0712345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full premium-input rounded-xl pl-10 pr-4 py-2.5 text-xs"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-county" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">County</label>
                <select
                  id="reg-county"
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  className="w-full premium-input rounded-xl px-3 py-2.5 text-xs font-semibold text-neutral-300"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="reg-role" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Account Role</label>
                <select
                  id="reg-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full premium-input rounded-xl px-3 py-2.5 text-xs font-semibold text-neutral-300"
                >
                  <option value="buyer">Consumer</option>
                  <option value="farmer">Farmer</option>
                  <option value="b2b_buyer">B2B Buyer</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-905 font-black py-2.5 rounded-full text-xs transition-all active:scale-[0.98] mt-2 cursor-pointer shadow-lg shadow-emerald-500/10 text-slate-950"
            >
              {loading ? 'Registering...' : 'Register Account'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-xs text-emerald-400 font-extrabold hover:underline cursor-pointer bg-transparent border-none"
              >
                Already have an account? Sign In
              </button>
            </div>
          </form>
        )}

        {mode === 'otp' && (
          <form onSubmit={handleOTPSubmit} className="space-y-4">
            <div>
              <label htmlFor="otp-input" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Enter Verification Code</label>
              <input
                id="otp-input"
                type="text"
                placeholder="123456"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-xl px-4 py-3 text-center text-xl tracking-[0.3em] font-mono outline-none transition-all shadow-inner text-white"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={otpCode.length < 4 || loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-905 font-black py-2.5 rounded-full text-xs transition-all active:scale-[0.98] cursor-pointer shadow-lg shadow-emerald-500/10 text-slate-950"
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-xs text-neutral-400 hover:underline cursor-pointer bg-transparent border-none"
              >
                Change Phone Number
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
