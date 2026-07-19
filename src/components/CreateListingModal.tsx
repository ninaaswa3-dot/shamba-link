import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { compressAndResizeImage } from '../lib/compressImage';
import { X, Upload, CheckCircle, Wifi, AlertTriangle } from 'lucide-react';
import LocationPicker, { type LocationValue } from './LocationPicker';
import { KENYA_COUNTIES } from '../utils/counties';
import ConfirmModal from './ConfirmModal';

interface CreateListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentTrigger: (listingId: string, amount: number) => void;
}

export default function CreateListingModal({ isOpen, onClose, onPaymentTrigger }: CreateListingModalProps) {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const addListing = useAppStore((state) => state.addListing);
  const isOffline = useAppStore((state) => state.isOffline);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('pcs');
  const [quantity, setQuantity] = useState('');
  const [listingType, setListingType] = useState<'standard' | 'project'>('standard');
  
  const profiles = useAppStore((state) => state.profiles);
  const [location, setLocation] = useState<LocationValue>({});
  
  // Project-specific fields
  const [readyDate, setReadyDate] = useState('');
  const [depositPercent, setDepositPercent] = useState('20');
  
  // File upload state
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [originalSize, setOriginalSize] = useState<string>('');
  const [compressedSize, setCompressedSize] = useState<string>('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);

  const [error, setError] = useState('');

  // Escape key and dirty state check
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleCloseAttempt();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, title, description, price, quantity, readyDate, imageFile]);

  if (!isOpen) return null;

  const [showConfirmDiscard, setShowConfirmDiscard] = useState(false);

  const isFormDirty = () => {
    return title !== '' || description !== '' || price !== '' || quantity !== '' || readyDate !== '' || imageFile !== null || location.latitude !== undefined;
  };

  const handleCloseAttempt = () => {
    if (isFormDirty()) {
      setShowConfirmDiscard(true);
    } else {
      onClose();
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPrice('');
    setQuantity('');
    setReadyDate('');
    setImageFile(null);
    setImagePreview('');
    setCompressedBlob(null);
    setLocation({});
    setError('');
  };

  // Compute weeks remaining for Projects
  const getWeeksRemaining = () => {
    if (!readyDate) return '';
    const now = new Date();
    const ready = new Date(readyDate);
    const diffTime = ready.getTime() - now.getTime();
    if (diffTime < 0) return 'Date is in the past';
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;
    return `Your animals will be ready for buyers in exactly \${weeks} weeks and \${days} days (\${ready.toLocaleDateString()}).`;
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setError('');
    setImageFile(file);
    setOriginalSize(`\${(file.size / 1024).toFixed(1)} KB`);
    setIsCompressing(true);

    try {
      // Compress client-side to WebP Resolution max 800px, 70% quality
      const compressed = await compressAndResizeImage(file);
      setCompressedBlob(compressed);
      setCompressedSize(`\${(compressed.size / 1024).toFixed(1)} KB`);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setIsCompressing(false);
      };
      reader.readAsDataURL(compressed);
    } catch (err) {
      console.error(err);
      setError('Image compression failed. Using original.');
      setIsCompressing(false);
      
      // Fallback
      setCompressedBlob(file);
      setCompressedSize(`\${(file.size / 1024).toFixed(1)} KB`);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title || !price || !quantity) {
      setError('Please fill in all required fields.');
      return;
    }

    if (listingType === 'project' && !readyDate) {
      setError('Please specify a ready date for your project batch.');
      return;
    }

    const priceNum = parseFloat(price);
    const qtyNum = parseInt(quantity);

    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Price must be a positive number.');
      return;
    }

    if (isNaN(qtyNum) || qtyNum <= 0) {
      setError('Quantity must be a positive number.');
      return;
    }

    try {
      // Fallback preview URL
      let image_url = imagePreview || 'https://images.unsplash.com/photo-1548550022-cbfaf1ae620f?w=600&auto=format&fit=crop&q=60';
      
      // Pass the compressed Blob to store to trigger storage upload
      const newId = await addListing({
        farmer_id: currentUserId,
        title,
        description,
        price: priceNum,
        unit,
        quantity: qtyNum,
        listing_type: listingType,
        image_url,
        ready_date: listingType === 'project' ? readyDate : undefined,
        deposit_percentage: listingType === 'project' ? parseInt(depositPercent) : undefined,
        status: 'pending_payment',
        latitude: location.latitude,
        longitude: location.longitude,
        location_name: location.location_name,
      }, compressedBlob || undefined);

      resetForm();
      onClose();

      // Trigger payment check
      if (!isOffline) {
        const payAmount = listingType === 'project' ? 50 : 30;
        onPaymentTrigger(newId, payAmount);
      }
    } catch (err) {
      setError('Failed to create listing. Please try again.');
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-[#0b0f19] rounded-3xl w-full max-w-lg border border-white/10 shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <div>
            <h2 className="text-lg font-black text-white tracking-wide" id="modal-title">List Your Farm Stock</h2>
            <p className="text-xs text-neutral-450 mt-0.5 font-semibold">
              {isOffline ? 'Offline Mode active. Listing will be queued locally.' : 'Create a listing or pre-order.'}
            </p>
          </div>
          <button 
            onClick={handleCloseAttempt} 
            className="p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-455 hover:text-white transition-colors cursor-pointer"
            aria-label="Close form"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Offline notice */}
        {isOffline && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2.5 flex items-center text-xs text-amber-455 font-bold">
            <Wifi className="w-4 h-4 mr-2 animate-pulse" />
            Creating this listing offline will queue it. Standard activation fee can be paid when connection is restored.
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-rose-550/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs flex items-start space-x-2 font-semibold">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-rose-550" />
              <span>{error}</span>
            </div>
          )}

          {/* Listing Type Switch */}
          <div>
            <span className="block text-xs font-black text-neutral-450 uppercase tracking-widest mb-2 pl-1">Listing Type</span>
            <div className="grid grid-cols-2 gap-2 bg-gray-955 p-1.5 rounded-xl border border-white/5">
              <button
                type="button"
                onClick={() => setListingType('standard')}
                className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-all cursor-pointer \${
                  listingType === 'standard'
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 shadow-md font-black shadow-emerald-500/5'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Immediate Sale
              </button>
              <button
                type="button"
                onClick={() => setListingType('project')}
                className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-all cursor-pointer \${
                  listingType === 'project'
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 shadow-md font-black shadow-emerald-500/5'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Pre-Order (Project)
              </button>
            </div>
            <p className="text-xs text-neutral-500 mt-2 leading-relaxed font-semibold pl-1">
              {listingType === 'standard'
                ? 'List items you already have on the farm and want to sell right away (e.g. trays of eggs, processed meat).'
                : 'Sell a batch before it matures (e.g. broiler chicks, rabbit litters) with a deposit and guaranteed ready date.'}
            </p>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="listing-title" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Listing Title *</label>
            <input
              id="listing-title"
              type="text"
              placeholder="e.g. 150 Broilers Batch (Sept 15)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full premium-input rounded-xl px-4 py-2.5 text-xs"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="listing-desc" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Description</label>
            <textarea
              id="listing-desc"
              placeholder="Provide details about feeding, health, vaccination, and pickup instructions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full premium-input rounded-xl px-4 py-2.5 text-xs resize-none"
            />
          </div>

          {/* Farm location */}
          {(() => {
            const myProfile = profiles.find((p) => p.id === currentUserId);
            const countyCenter = KENYA_COUNTIES.find(
              (c) => c.name.toLowerCase() === (myProfile?.county || '').toLowerCase()
            );
            return (
              <LocationPicker
                value={location}
                onChange={setLocation}
                fallbackCenter={countyCenter ? { lat: countyCenter.lat, lng: countyCenter.lng } : undefined}
              />
            );
          })()}

          {/* Price & Quantity Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="listing-price" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Price (KES) *</label>
              <input
                id="listing-price"
                type="number"
                placeholder="e.g. 600"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full premium-input rounded-xl px-4 py-2.5 text-xs"
                required
              />
            </div>
            <div>
              <label htmlFor="listing-qty" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Quantity *</label>
              <div className="flex">
                <input
                  id="listing-qty"
                  type="number"
                  placeholder="e.g. 150"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full premium-input rounded-l-xl px-4 py-2.5 text-xs border-r-0"
                  required
                />
                <select
                  value={unit}
                  aria-label="Unit of measurement"
                  onChange={(e) => setUnit(e.target.value)}
                  className="bg-gray-950 border border-white/5 rounded-r-xl px-3 text-xs font-semibold text-neutral-300 outline-none"
                >
                  <option value="pcs">pcs</option>
                  <option value="kg">kg</option>
                  <option value="tray">tray</option>
                  <option value="litter">litter</option>
                </select>
              </div>
            </div>
          </div>

          {/* Project-Specific Fields */}
          {listingType === 'project' && (
            <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 space-y-4 animate-in slide-in-from-top-2 duration-300">
              <h4 className="text-xs font-black text-emerald-450 uppercase tracking-widest text-glow-green">Project Timeline & Deposits</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="listing-ready" className="block text-xs font-bold text-neutral-400 mb-1.5">Ready Date *</label>
                  <input
                    id="listing-ready"
                    type="date"
                    value={readyDate}
                    onChange={(e) => setReadyDate(e.target.value)}
                    className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs outline-none text-white"
                    required={listingType === 'project'}
                  />
                </div>
                <div>
                  <label htmlFor="listing-deposit" className="block text-xs font-bold text-neutral-400 mb-1.5">Booking Deposit (%)</label>
                  <select
                    id="listing-deposit"
                    value={depositPercent}
                    onChange={(e) => setDepositPercent(e.target.value)}
                    className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs outline-none text-white font-semibold"
                  >
                    <option value="10">10% Deposit</option>
                    <option value="20">20% Deposit (Recommended)</option>
                    <option value="30">30% Deposit</option>
                    <option value="50">50% Deposit</option>
                  </select>
                </div>
              </div>
              
              {readyDate && (
                <div className="p-3 bg-emerald-550/10 rounded-xl border border-emerald-500/15 text-xs text-emerald-400 font-bold leading-normal">
                  {getWeeksRemaining()}
                </div>
              )}
            </div>
          )}

          {/* Image Upload and WebP Compression Info */}
          <div>
            <span className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Photo of Farm Stock</span>
            {imagePreview ? (
              <div className="w-full h-44 rounded-2xl border border-white/10 overflow-hidden relative group">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview('');
                    setImageFile(null);
                    setCompressedBlob(null);
                  }}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white font-bold p-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {/* Camera Option */}
                <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-white/10 hover:border-emerald-500/40 rounded-2xl cursor-pointer bg-gray-955/60 hover:bg-gray-950 transition-all text-center p-3">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center mb-2">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <span className="text-xs font-black text-neutral-200">Take Photo</span>
                    <span className="text-xs text-neutral-500 mt-1 font-semibold">Uses native camera</span>
                  </div>
                  <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageChange} />
                </label>

                {/* Gallery Option */}
                <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-white/10 hover:border-emerald-500/40 rounded-2xl cursor-pointer bg-gray-955/60 hover:bg-gray-950 transition-all text-center p-3">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center mb-2">
                      <Upload className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-xs font-black text-neutral-200">From Gallery</span>
                    <span className="text-xs text-neutral-500 mt-1 font-semibold">Select existing file</span>
                  </div>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </label>
              </div>
            )}

            {/* Compression stats */}
            {isCompressing && (
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400 mt-2.5 font-bold">
                <div className="w-3.5 h-3.5 border-2 border-neutral-600 border-t-white rounded-full animate-spin" />
                <span>Compressing image on-device...</span>
              </div>
            )}

            {!isCompressing && imageFile && (
              <div className="mt-3 bg-[#030712] border border-white/5 rounded-xl p-3 flex items-center justify-between text-xs text-neutral-400 font-bold">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                  <span>On-Device Compression Complete</span>
                </div>
                <div className="text-right font-mono text-xs">
                  <span className="text-neutral-500 line-through mr-2">{originalSize}</span>
                  <span className="font-bold text-emerald-450 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {compressedSize}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isCompressing}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-full text-xs shadow-md transition-all cursor-pointer mt-6 shadow-lg shadow-emerald-500/10"
          >
            {isOffline 
              ? 'Queue Listing (Offline)' 
              : `Publish & Settle Activation (KES \${listingType === 'project' ? 50 : 30})`
            }
          </button>
        </form>
      </div>

      <ConfirmModal
        isOpen={showConfirmDiscard}
        title="Discard Draft?"
        message="Are you sure you want to discard your unsaved listing details?"
        onConfirm={() => {
          setShowConfirmDiscard(false);
          resetForm();
          onClose();
        }}
        onCancel={() => setShowConfirmDiscard(false)}
      />
    </div>
  );
}
