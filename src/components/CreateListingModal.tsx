import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { compressAndResizeImage } from '../lib/compressImage';
import { X, Upload, AlertTriangle } from 'lucide-react';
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
  const profiles = useAppStore((state) => state.profiles);

  const activeProfile = profiles.find((p) => p.id === currentUserId);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [quantity, setQuantity] = useState('');
  const [categoryTag, setCategoryTag] = useState('vegetable');
  const [county, setCounty] = useState(activeProfile?.county || 'Kiambu');
  const [listingType, setListingType] = useState<'standard' | 'project'>('standard');
  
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
  const [showConfirmDiscard, setShowConfirmDiscard] = useState(false);

  // Escape key handler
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

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setOriginalSize(`${(file.size / 1024).toFixed(1)} KB`);
      setIsCompressing(true);

      try {
        const compressed = await compressAndResizeImage(file);
        setCompressedBlob(compressed);
        setCompressedSize(`${(compressed.size / 1024).toFixed(1)} KB`);
        setImagePreview(URL.createObjectURL(compressed));
      } catch (err) {
        setImagePreview(URL.createObjectURL(file));
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please provide a listing title.');
      return;
    }

    const priceNum = parseFloat(price);
    const qtyNum = parseFloat(quantity);

    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Price must be a positive number.');
      return;
    }

    if (isNaN(qtyNum) || qtyNum <= 0) {
      setError('Quantity must be a positive number.');
      return;
    }

    try {
      const defaultImg = 'https://images.unsplash.com/photo-1548550022-cbfaf1ae620f?w=600&auto=format&fit=crop&q=60';
      
      const newId = await addListing(
        {
          farmer_id: currentUserId,
          title,
          description,
          price: priceNum,
          unit,
          quantity: qtyNum,
          listing_type: listingType,
          image_url: imagePreview || defaultImg,
          county,
          tags: [categoryTag],
          ready_date: listingType === 'project' ? readyDate : undefined,
          deposit_percentage: listingType === 'project' ? parseInt(depositPercent) : undefined,
          status: 'pending_payment',
          latitude: location.latitude,
          longitude: location.longitude,
          location_name: location.location_name,
        },
        compressedBlob || undefined
      );

      resetForm();
      onClose();

      if (!isOffline && onPaymentTrigger) {
        const payAmount = listingType === 'project' ? 50 : 30;
        onPaymentTrigger(newId, payAmount);
      }
    } catch (err) {
      setError('Failed to create listing. Please try again.');
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
        role="dialog"
        aria-modal="true"
      >
        <div className="agri-glass-card rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative animate-scale-fade text-slate-900">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-100 bg-emerald-50/40">
            <div>
              <h2 className="text-lg font-display font-bold tracking-tight text-slate-900">List Your Farm Produce</h2>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                {isOffline ? 'Offline Mode active. Listing will queue locally.' : 'Create an immediate stock listing or pre-order harvest project.'}
              </p>
            </div>
            <button 
              onClick={handleCloseAttempt} 
              className="p-2 rounded-full hover:bg-emerald-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[78vh] overflow-y-auto custom-scrollbar">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-center gap-2 font-bold">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            {/* Listing Type Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setListingType('standard')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  listingType === 'standard'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Immediate Harvest
              </button>
              <button
                type="button"
                onClick={() => setListingType('project')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  listingType === 'project'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Harvest Pre-Order
              </button>
            </div>

            {/* Title & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700">Produce Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Organic Red Tomatoes"
                  className="w-full fresh-input text-xs font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Category</label>
                <select
                  value={categoryTag}
                  onChange={(e) => setCategoryTag(e.target.value)}
                  className="w-full fresh-input text-xs font-bold"
                >
                  <option value="vegetable">Vegetables</option>
                  <option value="fruit">Fruits</option>
                  <option value="grain">Grains</option>
                  <option value="animal">Poultry/Livestock</option>
                  <option value="animal_product">Dairy &amp; Eggs</option>
                </select>
              </div>
            </div>

            {/* Price, Unit & Quantity */}
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Price (KES)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="150"
                  className="w-full fresh-input text-xs font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Unit</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full fresh-input text-xs font-bold"
                >
                  <option value="kg">per kg</option>
                  <option value="crate">per crate</option>
                  <option value="tray">per tray</option>
                  <option value="head">per head</option>
                  <option value="bag">per 90kg bag</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Stock Qty</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="50"
                  className="w-full fresh-input text-xs font-mono font-bold"
                />
              </div>
            </div>

            {/* County Selection */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">County Location</label>
              <select
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="w-full fresh-input text-xs font-bold"
              >
                {KENYA_COUNTIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} County
                  </option>
                ))}
              </select>
            </div>

            {/* GPS Location Picker */}
            <div className="pt-2 border-t border-emerald-100">
              <LocationPicker
                value={location}
                onChange={setLocation}
                fallbackCenter={KENYA_COUNTIES.find((c) => c.name.toLowerCase() === county.toLowerCase())}
              />
            </div>

            {/* Image Upload Area */}
            <div className="space-y-2 pt-2 border-t border-emerald-100">
              <label className="text-xs font-bold text-slate-700">Produce Image</label>
              <div className="flex items-center gap-3">
                <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-2xl p-4 cursor-pointer transition-colors bg-emerald-50/40">
                  <Upload className="w-5 h-5 text-emerald-600 mb-1" />
                  <span className="text-xs font-bold text-slate-800">Click to upload photo</span>
                  <span className="text-[10px] text-slate-500">JPG, PNG (Auto-compressed)</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>

                {imagePreview && (
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border border-emerald-300 relative shrink-0 shadow-sm">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    {isCompressing && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[10px]">
                        Compressing…
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-emerald-100">
              <button
                type="button"
                onClick={handleCloseAttempt}
                className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all cursor-pointer min-h-[44px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 glass-glow-button text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer min-h-[44px]"
              >
                Publish Farm Stock
              </button>
            </div>

          </form>

        </div>
      </div>

      {/* Discard Changes Modal */}
      <ConfirmModal
        isOpen={showConfirmDiscard}
        title="Discard Unsaved Changes?"
        message="You have unsaved produce details. Are you sure you want to close this form?"
        onConfirm={() => {
          setShowConfirmDiscard(false);
          resetForm();
          onClose();
        }}
        onCancel={() => setShowConfirmDiscard(false)}
      />
    </>
  );
}
