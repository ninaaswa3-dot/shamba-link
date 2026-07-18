import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { ShoppingBag, ChevronRight, AlertTriangle, ShieldCheck, Mail, Send, Check } from 'lucide-react';
import { B2BRFQ, RFQOffer } from '../types';
import ConfirmModal from './ConfirmModal';

export default function B2BMarketplace() {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const rfqs = useAppStore((state) => state.rfqs);
  const offers = useAppStore((state) => state.offers);
  const addRFQ = useAppStore((state) => state.addRFQ);
  const addOffer = useAppStore((state) => state.addOffer);
  const acceptOffer = useAppStore((state) => state.acceptOffer);
  const isOffline = useAppStore((state) => state.isOffline);

  // Active Profile
  const activeProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  const isB2B = activeProfile.role === 'b2b_buyer';
  const isFarmer = activeProfile.role === 'farmer';

  // RFQ Creation State
  const [product, setProduct] = useState('Dressed Poultry (Broilers)');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [frequency, setFrequency] = useState('weekly');
  const [maxPrice, setMaxPrice] = useState('');
  const [county, setCounty] = useState('Nairobi');
  const [description, setDescription] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [rfqSuccessMsg, setRfqSuccessMsg] = useState('');

  // Bid Creation State
  const [activeRfqForBid, setActiveRfqForBid] = useState<B2BRFQ | null>(null);
  const [bidPrice, setBidPrice] = useState('');
  const [deliveryLead, setDeliveryLead] = useState('');
  const [bidNotes, setBidNotes] = useState('');
  const [bidError, setBidError] = useState('');
  const [bidSuccess, setBidSuccess] = useState(false);

  // Selected RFQ to view incoming bids
  const [viewingRfqId, setViewingRfqId] = useState<string | null>(null);

  const [confirmOfferId, setConfirmOfferId] = useState<string | null>(null);

  const handleCreateRFQ = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quantity || !maxPrice) return;

    try {
      await addRFQ({
        buyer_id: activeProfile.id,
        product,
        quantity: parseInt(quantity),
        unit,
        frequency,
        max_price: parseFloat(maxPrice),
        county,
        description,
        status: 'open'
      });

      setRfqSuccessMsg('RFQ broadcast successfully to local farmers!');
      setQuantity('');
      setMaxPrice('');
      setDescription('');
      setTimeout(() => {
        setRfqSuccessMsg('');
        setShowCreateForm(false);
      }, 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBidError('');

    if (!activeRfqForBid) return;
    if (!bidPrice || !deliveryLead) {
      setBidError('All fields are required.');
      return;
    }

    const priceNum = parseFloat(bidPrice);
    if (priceNum > activeRfqForBid.max_price) {
      setBidError(`Your bid price is above the buyer's maximum acceptable price (KES ${activeRfqForBid.max_price}).`);
      return;
    }

    try {
      await addOffer({
        rfq_id: activeRfqForBid.id,
        farmer_id: activeProfile.id,
        price_per_unit: priceNum,
        delivery_lead_days: parseInt(deliveryLead),
        notes: bidNotes,
        status: 'pending'
      });

      setBidSuccess(true);
      setBidPrice('');
      setDeliveryLead('');
      setBidNotes('');
      setTimeout(() => {
        setBidSuccess(false);
        setActiveRfqForBid(null);
      }, 1500);
    } catch (err) {
      setBidError('Failed to place bid.');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-500">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 p-6 glass-panel rounded-3xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-wide">B2B Procurement RFQ Engine</h2>
          <p className="text-xs text-neutral-450 mt-0.5">
            {isB2B 
              ? 'Request supply quotes from verified farmers and compare competing offers.' 
              : 'Review and bid on wholesale volume contracts from restaurants and hotels.'}
          </p>
        </div>

        {isB2B && (
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-955 text-xs font-black px-4.5 py-3 rounded-full transition-all active:scale-95 flex items-center shrink-0 self-start sm:self-center shadow-lg shadow-emerald-500/10 cursor-pointer text-slate-950"
          >
            {showCreateForm ? 'Cancel RFQ' : 'Broadcast New Request'}
          </button>
        )}
      </div>

      {/* Broadcast Form (B2B Buyer Only) */}
      {isB2B && showCreateForm && (
        <form onSubmit={handleCreateRFQ} className="glass-panel border-emerald-500/15 rounded-3xl p-6 shadow-xl space-y-4 animate-in slide-in-from-top-2 duration-300">
          <h3 className="text-xs font-black text-white uppercase tracking-widest mb-2 text-glow-green">Request Quote Specification</h3>
          
          {rfqSuccessMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex items-center">
              <Check className="w-4 h-4 mr-2" /> {rfqSuccessMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Product Category</label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full premium-input rounded-xl px-3.5 py-2.5 text-xs font-semibold text-neutral-300"
              >
                <option value="Dressed Poultry (Broilers)">Dressed Poultry (Broilers)</option>
                <option value="Dressed Poultry (Kienyeji)">Dressed Poultry (Kienyeji)</option>
                <option value="Rabbit Meat (Processed)">Rabbit Meat (Processed)</option>
                <option value="Live Rabbit Breeds">Live Rabbit Breeds</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Quantity</label>
                <input
                  type="number"
                  placeholder="e.g. 50"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full premium-input rounded-xl px-3.5 py-2.5 text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Unit</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full premium-input rounded-xl px-3 py-2.5 text-xs font-semibold text-neutral-300"
                >
                  <option value="kg">kg</option>
                  <option value="pcs">pcs</option>
                  <option value="crates">crates</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Frequency</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full premium-input rounded-xl px-3.5 py-2.5 text-xs font-semibold text-neutral-300"
                >
                  <option value="once">Once</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Max Price (KES/unit)</label>
                <input
                  type="number"
                  placeholder="e.g. 600"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full premium-input rounded-xl px-3.5 py-2.5 text-xs"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">Special Requirements</label>
              <input
                type="text"
                placeholder="e.g., Dressed weights must be between 1.2kg and 1.5kg, delivered on ice Tuesday mornings."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full premium-input rounded-xl px-4 py-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">County Target</label>
              <select
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="w-full premium-input rounded-xl px-3.5 py-2.5 text-xs font-semibold text-neutral-300"
              >
                <option value="Nairobi">Nairobi</option>
                <option value="Kiambu">Kiambu</option>
                <option value="Nakuru">Nakuru</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md cursor-pointer"
          >
            Broadcast to Local Farmers
          </button>
        </form>
      )}

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: RFQs Listing */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-base font-black text-white tracking-wide mb-4">Active Requests for Quote</h3>
            
            <div className="space-y-4">
              {rfqs.map((rfq) => {
                const bidsCount = offers.filter(o => o.rfq_id === rfq.id).length;
                const isMyRfq = rfq.buyer_id === activeProfile.id;
                
                return (
                  <div
                    key={rfq.id}
                    className={`premium-card p-4 transition-all duration-300 ${
                      viewingRfqId === rfq.id 
                        ? 'border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.06)]' 
                        : 'hover:border-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-extrabold text-sm text-white">{rfq.product}</span>
                          <span className="text-[9px] bg-gray-900 text-neutral-400 px-2 py-0.5 rounded font-black border border-white/5 uppercase tracking-wider">
                            {rfq.frequency}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1.5 font-semibold">
                          Required: <strong className="text-white font-bold">{rfq.quantity} {rfq.unit}</strong> @ max <strong className="text-emerald-400 font-bold">KES {rfq.max_price}/{rfq.unit}</strong>
                        </p>
                      </div>

                      <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider ${
                        rfq.status === 'open' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-gray-800 text-neutral-450 border border-white/5'
                      }`}>
                        {rfq.status === 'open' ? 'Bids Open' : 'Closed'}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-400 mt-3.5 italic leading-relaxed border-l-2 border-emerald-500/30 pl-3">
                      "{rfq.description || 'No special requirements listed.'}"
                    </p>

                    <div className="flex justify-between items-center border-t border-white/5 pt-3.5 mt-3.5 text-xs font-semibold">
                      <span className="text-neutral-500">County Target: <strong className="text-neutral-400">{rfq.county}</strong></span>
                      
                      <div className="flex space-x-2">
                        {isB2B && isMyRfq && rfq.status === 'open' && (
                          <button
                            onClick={() => setViewingRfqId(viewingRfqId === rfq.id ? null : rfq.id)}
                            className="bg-gray-900 hover:bg-gray-850 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center border border-white/5 cursor-pointer"
                          >
                            <span>Compare Bids ({bidsCount})</span>
                            <ChevronRight className="w-3.5 h-3.5 ml-0.5 text-emerald-400" />
                          </button>
                        )}
                        {isFarmer && rfq.status === 'open' && (
                          <button
                            onClick={() => { setActiveRfqForBid(rfq); setBidSuccess(false); setBidError(''); }}
                            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 text-xs font-black px-3.5 py-2 rounded-xl flex items-center cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5 mr-1" /> Bid Contract
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Action Contexts */}
        <div className="space-y-4">
          
          {/* Bid Submitting Panel (Farmer Context) */}
          {isFarmer && activeRfqForBid && (
            <div className="glass-panel border-emerald-500/20 rounded-3xl p-6 space-y-4 animate-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black text-white uppercase tracking-widest text-glow-green">Bid on Contract</h4>
                <button
                  onClick={() => setActiveRfqForBid(null)}
                  className="text-xs text-neutral-400 hover:text-white border border-white/5 bg-gray-900 rounded-lg px-2 py-0.5 cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="bg-[#030712] rounded-2xl p-4 border border-white/5 space-y-1">
                <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Target Request</p>
                <h5 className="font-extrabold text-xs text-white">{activeRfqForBid.product}</h5>
                <p className="text-xs text-neutral-450 font-semibold mt-0.5">
                  {activeRfqForBid.quantity} {activeRfqForBid.unit} | Max Limit: <strong className="text-emerald-400 font-extrabold">KES {activeRfqForBid.max_price}</strong>
                </p>
              </div>

              {bidError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                  <span>{bidError}</span>
                </div>
              )}

              {bidSuccess ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs text-center font-black animate-pulse">
                  ✓ Bid Submitted Successfully!
                </div>
              ) : (
                <form onSubmit={handleBidSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-400 mb-1.5 pl-1">Bid Price (KES / unit) *</label>
                    <input
                      type="number"
                      placeholder={`e.g. ${activeRfqForBid.max_price - 20}`}
                      value={bidPrice}
                      onChange={(e) => setBidPrice(e.target.value)}
                      className="w-full premium-input rounded-xl px-3 py-2 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-400 mb-1.5 pl-1">Lead Time (days to fulfill) *</label>
                    <input
                      type="number"
                      placeholder="e.g. 3"
                      value={deliveryLead}
                      onChange={(e) => setDeliveryLead(e.target.value)}
                      className="w-full premium-input rounded-xl px-3 py-2 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-400 mb-1.5 pl-1">Farmer Notes</label>
                    <textarea
                      placeholder="Specify your processing standards or delivery terms..."
                      value={bidNotes}
                      onChange={(e) => setBidNotes(e.target.value)}
                      rows={2}
                      className="w-full premium-input rounded-xl px-3 py-2 text-xs resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow-md cursor-pointer"
                  >
                    Submit Bid
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Bids Comparison Panel (B2B Buyer Context) */}
          {isB2B && viewingRfqId && (
            <div className="glass-panel border-emerald-500/20 rounded-3xl p-6 space-y-4 animate-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black text-white uppercase tracking-widest text-glow-green">Competing Offers</h4>
                <button
                  onClick={() => setViewingRfqId(null)}
                  className="text-xs text-neutral-400 hover:text-white border border-white/5 bg-gray-900 rounded-lg px-2.5 py-0.5 cursor-pointer"
                >
                  Close
                </button>
              </div>

              {offers.filter(o => o.rfq_id === viewingRfqId).length === 0 ? (
                <p className="text-xs text-neutral-500 py-6 text-center font-semibold">No bids received from farmers yet.</p>
              ) : (
                <div className="space-y-4">
                  {offers
                    .filter(o => o.rfq_id === viewingRfqId)
                    .map((offer) => {
                      const farmer = profiles.find(p => p.id === offer.farmer_id);
                      
                      return (
                        <div
                          key={offer.id}
                          className="border border-white/5 rounded-2xl p-3.5 bg-[#030712]/50 hover:bg-[#030712]/80 hover:border-emerald-500/30 transition-all duration-300 space-y-3"
                        >
                          <div className="flex justify-between items-start gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center space-x-1.5">
                                <span className="font-extrabold text-xs text-white truncate max-w-[120px]">
                                  {farmer?.full_name || 'Anonymous Shamba'}
                                </span>
                                {farmer?.verified_status && (
                                  <ShieldCheck className="w-3.5 h-3.5 fill-emerald-550 text-slate-950 shrink-0" />
                                )}
                              </div>
                              <p className="text-[10px] text-neutral-450 mt-0.5 font-bold">{farmer?.county} County</p>
                            </div>
                            
                            <div className="text-right shrink-0">
                              <span className="font-black text-sm text-emerald-450 text-glow-green">KES {offer.price_per_unit}</span>
                              <p className="text-[9px] text-neutral-500 font-bold">per unit</p>
                            </div>
                          </div>

                          {/* Price Competitiveness Micro Chart Bar */}
                          {(() => {
                            const parentRfq = rfqs.find(r => r.id === viewingRfqId);
                            const maxPrice = parentRfq ? parentRfq.max_price : offer.price_per_unit;
                            const pct = Math.min(100, Math.max(0, (offer.price_per_unit / maxPrice) * 100));
                            const savings = Math.max(0, maxPrice - offer.price_per_unit);
                            const savingsPct = maxPrice > 0 ? Math.round((savings / maxPrice) * 100) : 0;
                            
                            return (
                              <div className="space-y-1.5 py-1 border-t border-white/5 pt-2">
                                <div className="flex justify-between text-[8px] font-black text-neutral-450 uppercase tracking-wider">
                                  <span>Budget Utilization</span>
                                  {savingsPct > 0 ? (
                                    <span className="text-emerald-400 font-extrabold text-glow-green">
                                      + KES {savings} savings ({savingsPct}%)
                                    </span>
                                  ) : (
                                    <span>Max Price Limit reached</span>
                                  )}
                                </div>
                                <div className="w-full bg-[#030712] h-1.5 rounded-full overflow-hidden border border-white/5 relative">
                                  <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                      pct > 90 
                                        ? 'bg-rose-500' 
                                        : pct > 75 
                                          ? 'bg-amber-500' 
                                          : 'bg-gradient-to-r from-emerald-500 to-green-600 shadow-md'
                                    }`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })()}

                          <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-400 border-t border-white/5 pt-2 font-semibold">
                            <div>
                              <span>Lead Time: </span>
                              <strong className="font-bold text-white">{offer.delivery_lead_days} days</strong>
                            </div>
                            <div className="text-right">
                              <span>Status: </span>
                              <strong className="font-bold text-white capitalize">{offer.status}</strong>
                            </div>
                          </div>

                          {offer.notes && (
                            <p className="text-[10px] bg-[#030712] border border-white/5 p-2 rounded-lg text-neutral-400 italic">
                              "{offer.notes}"
                            </p>
                          )}

                          {offer.status === 'pending' && (
                            <button
                              onClick={() => {
                                setConfirmOfferId(offer.id);
                              }}
                              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2 rounded-xl text-[10px] mt-1 shadow-sm cursor-pointer"
                            >
                              Accept Contract Offer
                            </button>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {/* Placeholder Instruction card if no action is happening */}
          {!(isFarmer && activeRfqForBid) && !(isB2B && viewingRfqId) && (
            <div className="bg-[#111827]/40 border border-white/5 rounded-3xl p-6 text-center space-y-3.5">
              <ShoppingBag className="w-8 h-8 text-neutral-500 mx-auto animate-float" />
              <h4 className="font-black text-xs text-neutral-400 uppercase tracking-widest text-glow-green">Contract Workspace</h4>
              <p className="text-[11px] text-neutral-400 leading-relaxed font-semibold">
                {isFarmer 
                  ? 'Select an active RFQ from the list and click "Bid Contract" to send your price quote.'
                  : 'Click "Compare Bids" on your open RFQs to review prices, lead times, and verification badges side-by-side.'}
              </p>
            </div>
          )}

        </div>

      </div>

      <ConfirmModal
        isOpen={confirmOfferId !== null}
        title="Accept Offer?"
        message="Are you sure you want to accept this contract offer? This will automatically decline all other competing bids for this request."
        onConfirm={() => {
          if (confirmOfferId) {
            acceptOffer(confirmOfferId);
            setConfirmOfferId(null);
          }
        }}
        onCancel={() => setConfirmOfferId(null)}
      />
    </div>
  );
}
