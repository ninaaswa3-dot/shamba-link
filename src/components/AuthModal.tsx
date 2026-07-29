import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { X, Smartphone, User, AlertTriangle, ShieldCheck } from 'lucide-react';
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
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-md z-50 flex items-center justify-center p-4 font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="agri-glass-card rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl p-7 md:p-9 relative text-slate-900">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-emerald-100/60 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Close authentication form"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-7 mt-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold mb-3.5 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>M-PESA Safeguard Auth</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 tracking-tight" id="auth-modal-title">
            {mode === 'signin' && 'Sign In to ShambaLink'}
            {mode === 'signup' && 'Create ShambaLink Account'}
            {mode === 'otp' && 'Verify Phone Number'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
            {mode === 'signin' && 'Access farm produce, harvest pre-orders, and direct market RFQs.'}
            {mode === 'signup' && 'Karibu! Connect directly with buyers and verified Kenyan farmers.'}
            {mode === 'otp' && `Enter the 6-digit code sent to ${phone}`}
          </p>
        </div>

        {/* Error banner */}
        {authError && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-xs sm:text-sm flex items-start space-x-2.5 mb-5 font-bold">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
            <span>{authError}</span>
          </div>
        )}

        {/* Success banner */}
        {message && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs sm:text-sm mb-5 font-bold">
            {message}
          </div>
        )}

        {/* FORMS */}
        {mode === 'signin' && (
          <form onSubmit={handleSignInSubmit} className="space-y-5">
            <div>
              <label htmlFor="auth-phone" className="block text-xs font-bold text-slate-700 mb-2 pl-1">M-Pesa Phone Number</label>
              <div className="relative">
                <Smartphone className="w-4.5 h-4.5 text-emerald-600 absolute left-4 top-4" />
                <input
                  id="auth-phone"
                  type="tel"
                  placeholder="e.g. 0712345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full fresh-input pl-11 pr-4 py-3 text-sm font-mono font-bold"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full glass-glow-button font-bold py-3.5 rounded-2xl text-sm transition-all cursor-pointer min-h-[48px]"
            >
              {loading ? 'Sending OTP...' : 'Request OTP Code'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="text-xs sm:text-sm text-emerald-700 font-bold hover:underline cursor-pointer bg-transparent border-none"
              >
                Don't have an account? Register Here
              </button>
            </div>
          </form>
        )}

        {mode === 'signup' && (
          <form onSubmit={handleSignUpSubmit} className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-bold text-slate-700 mb-2 pl-1">Full Name / Business Name</label>
              <div className="relative">
                <User className="w-4.5 h-4.5 text-emerald-600 absolute left-4 top-4" />
                <input
                  id="reg-name"
                  type="text"
                  placeholder="e.g. Mama Beatrice"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full fresh-input pl-11 pr-4 py-3 text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-phone" className="block text-xs font-bold text-slate-700 mb-2 pl-1">M-Pesa Phone Number</label>
              <div className="relative">
                <Smartphone className="w-4.5 h-4.5 text-emerald-600 absolute left-4 top-4" />
                <input
                  id="reg-phone"
                  type="tel"
                  placeholder="e.g. 0712345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full fresh-input pl-11 pr-4 py-3 text-sm font-mono font-bold"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-county" className="block text-xs font-bold text-slate-700 mb-2 pl-1">County</label>
                <select
                  id="reg-county"
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  className="w-full fresh-input px-3.5 py-3 text-xs sm:text-sm font-bold"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="reg-role" className="block text-xs font-bold text-slate-700 mb-2 pl-1">Account Role</label>
                <select
                  id="reg-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full fresh-input px-3.5 py-3 text-xs sm:text-sm font-bold"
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
              className="w-full glass-glow-button text-white font-bold py-3.5 rounded-2xl text-sm transition-all cursor-pointer min-h-[48px]"
            >
              {loading ? 'Registering...' : 'Register Account'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-xs sm:text-sm text-emerald-700 font-bold hover:underline cursor-pointer bg-transparent border-none"
              >
                Already have an account? Sign In
              </button>
            </div>
          </form>
        )}

        {mode === 'otp' && (
          <form onSubmit={handleOTPSubmit} className="space-y-5">
            <div>
              <label htmlFor="otp-input" className="block text-xs font-bold text-slate-700 mb-2 pl-1">Enter Verification Code</label>
              <input
                id="otp-input"
                type="text"
                placeholder="123456"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                className="w-full fresh-input px-4 py-3.5 text-center text-2xl tracking-[0.4em] font-mono font-bold text-slate-900"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={otpCode.length < 4 || loading}
              className="w-full glass-glow-button text-white font-bold py-3.5 rounded-2xl text-sm transition-all cursor-pointer min-h-[48px]"
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-xs sm:text-sm text-slate-500 hover:underline cursor-pointer bg-transparent border-none"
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
