import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  Eye,
  MessageCircle,
  TrendingUp,
  PlusCircle,
  Trash2,
  Inbox,
  Package2,
  ChevronDown,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import KindBadge from "../components/KindBadge";
import { formatPrice, formatCount } from "../lib/format";
import { cn } from "../lib/utils";
import ConfirmModal from "../components/ConfirmModal";

const STATUS_STYLES = {
  active: "bg-green-500/10 text-green-400 border border-green-500/20",
  paused: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  sold: "bg-neutral-500/10 text-neutral-400 border border-neutral-500/20",
  pending_payment: "bg-red-500/10 text-red-400 border border-red-500/20",
  expired: "bg-neutral-500/10 text-neutral-400 border border-neutral-500/20",
};
function Sparkline({ values, color = '#10b981', height = 36 }: { values: number[]; color?: string; height?: number }) {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const w = 80;
  const h = height;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="sparkline-svg overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
      <polygon
        fill={`url(#sg-${color.replace('#','')})`}
        points={`0,${h} ${pts} ${w},${h}`}
      />
    </svg>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const listings = useAppStore((state) => state.listings);
  const chats = useAppStore((state) => state.chats);
  const updateListing = useAppStore((state) => state.updateListing);
  const deleteListing = useAppStore((state) => state.deleteListing);
  const setActiveChatId = useAppStore((state) => state.setActiveChatId);
  const setShowChatHub = useAppStore((state) => state.setShowChatHub);

  const [activeTab, setActiveTab] = useState<'listings' | 'inquiries'>('listings');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [dockOpen, setDockOpen] = useState(false);

  // Active Profile
  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  
  // Listings for this farmer
  const farmerListings = listings.filter(l => l.farmer_id === farmerProfile.id);
  const activeListings = farmerListings.filter(l => l.status === 'active');

  // Chats for this farmer (Inquiries)
  const farmerChats = chats.filter(c => c.farmer_id === farmerProfile.id);

  // Stats calculation
  const totalViews = farmerListings.reduce((acc, curr) => {
    // Generate a mock stable view count based on listing id length or similar
    const seed = curr.title.charCodeAt(0) + curr.title.charCodeAt(curr.title.length - 1);
    return acc + (seed % 150) + 12;
  }, 0);

  const cards = [
    { icon: Store, label: "Live listings", value: activeListings.length, tint: "bg-green-500/10 text-green-400", sparkColor: "#10b981", sparkValues: [2, 5, 3, 8, 6, 11, 9, 14, activeListings.length] },
    { icon: Eye, label: "Total views", value: totalViews, tint: "bg-blue-500/10 text-blue-400", sparkColor: "#E3A857", sparkValues: [10, 20, 15, 30, 25, 45, 40, 60, totalViews] },
    { icon: MessageCircle, label: "Inquiries", value: farmerChats.length, tint: "bg-amber-500/10 text-amber-400", sparkColor: "#4C7A52", sparkValues: [1, 2, 1, 4, 3, 5, 4, 6, farmerChats.length] },
    { icon: TrendingUp, label: "All listings", value: farmerListings.length, tint: "bg-rose-500/10 text-rose-400", sparkColor: "#f59e0b", sparkValues: [3, 6, 4, 9, 7, 12, 10, 16, farmerListings.length] },
  ];

  const handleUpdateStatus = async (id: string, status: any) => {
    try {
      await updateListing(id, { status });
    } catch (err: any) {
      alert(`Status update failed: ${err.message || err}`);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!confirmDeleteId) return;
    try {
      await deleteListing(confirmDeleteId);
      setConfirmDeleteId(null);
    } catch (err: any) {
      alert(`Delete failed: ${err.message || err}`);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 text-white">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">Seller Console</h1>
          <p className="mt-1.5 text-neutral-400 text-sm">
            Your farm's command centre — listings, views and buyer inquiries.
          </p>
        </div>
        <button
          onClick={() => navigate('/platform/sell')}
          className="flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--clay)] text-white hover:bg-[var(--clay)]/90 cursor-pointer shadow-lg shadow-[var(--clay)]/20 transition-all active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" /> New listing
        </button>
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ icon: Icon, label, value, tint, sparkColor, sparkValues }) => (
          <div key={label} className="relative glass-shimmer rounded-2xl border border-[#F7F1E4]/10 bg-[#1D1714]/40 p-5 shadow-soft overflow-hidden">
            <div className="flex items-center justify-between">
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", tint)}>
                <Icon className="h-4.5 w-4.5" />
              </span>
              <Sparkline values={sparkValues} color={sparkColor} />
            </div>
            <p className="mt-3 font-display text-3xl font-bold">{formatCount(value)}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-450">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs list */}
      <div className="mt-10 flex space-x-2 border-b border-[#F7F1E4]/10 pb-px">
        <button
          onClick={() => setActiveTab('listings')}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all cursor-pointer",
            activeTab === 'listings'
              ? "border-[var(--maize)] text-[var(--maize)]"
              : "border-transparent text-neutral-450 hover:text-white"
          )}
        >
          <Package2 className="h-4 w-4" /> Listings ({farmerListings.length})
        </button>
        <button
          onClick={() => setActiveTab('inquiries')}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all cursor-pointer",
            activeTab === 'inquiries'
              ? "border-[var(--maize)] text-[var(--maize)]"
              : "border-transparent text-neutral-450 hover:text-white"
          )}
        >
          <Inbox className="h-4 w-4" /> Inquiries ({farmerChats.length})
        </button>
      </div>

      {/* Tab content listings */}
      {activeTab === 'listings' && (
        <div className="mt-6">
          {farmerListings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F7F1E4]/10 bg-[#1D1714]/20 py-16 text-center">
              <p className="font-display text-lg font-semibold">No listings yet</p>
              <p className="mt-1 text-sm text-neutral-450">Put your first produce on the market.</p>
              <button
                onClick={() => navigate('/platform/sell')}
                className="mt-5 px-5 py-2.5 rounded-full font-semibold bg-[var(--clay)] text-white hover:bg-[var(--clay)]/90 cursor-pointer"
              >
                Create a listing
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#F7F1E4]/10 bg-[#1D1714]/20 shadow-soft">
              <div className="hidden grid-cols-[72px_1fr_120px_130px_56px] items-center gap-4 border-b border-[#F7F1E4]/10 bg-[#2B2320]/40 px-5 py-3 text-xs font-bold uppercase tracking-wider text-neutral-400 md:grid">
                <span>Photo</span><span>Listing</span><span>Price</span><span>Status</span><span />
              </div>
              <div className="divide-y divide-[#F7F1E4]/5">
                {farmerListings.map((l) => {
                  let parsedImages: string[] = [];
                  if (l.image_url) {
                    if (l.image_url.startsWith('[') && l.image_url.endsWith(']')) {
                      try {
                        parsedImages = JSON.parse(l.image_url);
                      } catch {
                        parsedImages = [l.image_url];
                      }
                    } else {
                      parsedImages = [l.image_url];
                    }
                  }

                  const seed = l.title.charCodeAt(0) + l.title.charCodeAt(l.title.length - 1);
                  const viewsCount = (seed % 150) + 12;

                  return (
                    <div
                      key={l.id}
                      className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-[72px_1fr_120px_130px_56px] md:items-center md:gap-4 hover:bg-[#2B2320]/10"
                    >
                      <div className="h-16 w-24 overflow-hidden rounded-xl bg-[#2B2320] md:w-[72px]">
                        {parsedImages[0] ? (
                          <img
                            src={parsedImages[0]}
                            alt={l.title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="h-full w-full bg-[#181310] flex items-center justify-center text-[10px] text-neutral-500">No Img</div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <Link to={`/platform/catalog`} className="line-clamp-1 font-semibold hover:text-[var(--maize)] text-sm">
                          {l.title}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          {l.tags?.includes('animal') && <KindBadge kind="animal" size="sm" />}
                          {l.tags?.includes('animal_product') && <KindBadge kind="animal_product" size="sm" />}
                          {l.tags?.includes('vegetable') && <KindBadge kind="vegetable" size="sm" />}
                          {l.tags?.includes('fruit') && <KindBadge kind="fruit" size="sm" />}
                          {l.tags?.includes('grain') && <KindBadge kind="grain" size="sm" />}
                          {l.tags?.includes('herb_spice') && <KindBadge kind="herb_spice" size="sm" />}
                          {l.tags?.includes('other') && <KindBadge kind="other" size="sm" />}
                          <span className="text-xs text-neutral-450">{l.unit} · {viewsCount} views</span>
                        </div>
                      </div>
                      <p className="font-display font-bold text-[var(--maize)] text-sm">
                        {formatPrice(l.price)}
                        <span className="block text-[10px] font-normal text-neutral-450">per {l.unit}</span>
                      </p>
                      <div>
                        <select
                          value={l.status}
                          onChange={(e) => handleUpdateStatus(l.id, e.target.value as any)}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-bold capitalize bg-black border border-white/10 text-white outline-none cursor-pointer",
                            STATUS_STYLES[l.status || 'active']
                          )}
                        >
                          <option value="active">Active</option>
                          <option value="paused">Paused</option>
                          <option value="sold">Sold</option>
                          <option value="pending_payment">Pending Payment</option>
                          <option value="expired">Expired</option>
                        </select>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => setConfirmDeleteId(l.id)}
                          className="p-2 rounded-lg text-neutral-450 hover:text-red-400 hover:bg-[#2B2320]/30 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab content inquiries */}
      {activeTab === 'inquiries' && (
        <div className="mt-6">
          {farmerChats.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F7F1E4]/10 bg-[#1D1714]/20 py-16 text-center">
              <Inbox className="mx-auto h-8 w-8 text-neutral-500" />
              <p className="mt-3 font-display text-lg font-semibold">No inquiries yet</p>
              <p className="mt-1 text-sm text-neutral-450">
                When buyers message you about a listing, it lands here.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {farmerChats.map((chat) => {
                const buyerProfile = profiles.find(p => p.id === chat.buyer_id);
                const lastMsg = chat.messages[chat.messages.length - 1];

                return (
                  <div key={chat.id} className="flex flex-col gap-3 rounded-2xl border border-[#F7F1E4]/10 bg-[#1D1714]/40 p-5 shadow-soft">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-neutral-450 font-semibold">
                          Buyer: <span className="text-[#F7F1E4]">{buyerProfile?.full_name || 'Guest Buyer'}</span>
                        </p>
                        <p className="text-[10px] text-neutral-500 mt-0.5">
                          Phone: {buyerProfile?.phone_number || 'No contact'}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveChatId(chat.id);
                          setShowChatHub(true);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[var(--leaf)] text-xs text-white font-bold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                      >
                        Reply Chat
                      </button>
                    </div>
                    <p className="rounded-xl bg-[#2B2320]/30 border border-white/5 px-4 py-3 text-xs leading-relaxed text-neutral-300 italic">
                      “{lastMsg?.text || 'No messages yet'}”
                    </p>
                    <div className="text-[9px] text-neutral-500 text-right">
                      {lastMsg ? new Date(lastMsg.created_at).toLocaleString() : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Confirmation delete modal */}
      <ConfirmModal
        isOpen={!!confirmDeleteId}
        title="Delete Listing"
        message="Are you sure you want to permanently delete this listing from the network catalog? This action is irreversible."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmDeleteId(null)}
      />

      {/* ─── Activity Feed ─── */}
      <div className="mt-8 glass-panel rounded-3xl p-6 border border-[#F7F1E4]/10 bg-[#1D1714]/40">
        <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[
            { icon: '📨', text: 'New inquiry on "Cobb 500 Broilers"', time: '2 min ago', color: '#10b981' },
            { icon: '👀', text: '7 buyers viewed your Tomatoes listing', time: '14 min ago', color: '#E3A857' },
            { icon: '✅', text: 'Listing "Kienyeji Eggs" status updated to Active', time: '1 hr ago', color: '#4C7A52' },
            { icon: '💰', text: 'Escrow payment confirmed — KES 4,500 held', time: '3 hr ago', color: '#4ade80' },
            { icon: '🔔', text: 'Ready date approaching for Rabbit Litter batch', time: 'Yesterday', color: '#f59e0b' },
          ].map((item, i) => (
            <div 
              key={i} 
              className="activity-item flex items-start gap-3 py-2.5 border-b border-white/4 last:border-0"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span className="text-base mt-0.5">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/80 font-medium leading-snug">{item.text}</p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{item.time}</p>
              </div>
              <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color }} />
            </div>
          ))}
        </div>
      </div>

      {/* Quick Action Floating Dock */}
      <div className="fixed bottom-8 right-6 flex flex-col-reverse items-end gap-3 z-50">
        {/* Main FAB button */}
        <button
          onClick={() => setDockOpen(!dockOpen)}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl cursor-pointer transition-all duration-300"
          style={{ 
            background: 'linear-gradient(135deg, #4C7A52, #10b981)',
            boxShadow: '0 8px 32px rgba(16,185,129,0.35), 0 0 0 1px rgba(16,185,129,0.2)',
            transform: dockOpen ? 'rotate(45deg)' : 'rotate(0deg)'
          }}
        >
          <Plus className="w-6 h-6 text-white" />
        </button>

        {/* Speed dial items */}
        {dockOpen && (
          <>
            <button
              onClick={() => navigate('/platform/sell')}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <span className="bg-[#181310] border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Sell Produce
              </span>
              <div className="w-11 h-11 rounded-full flex items-center justify-center reveal" style={{ background: 'linear-gradient(135deg, #B54A32, #c9552f)', boxShadow: '0 4px 20px rgba(181,74,50,0.3)' }}>
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
            </button>
            <button
              onClick={() => navigate('/platform/chat')}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <span className="bg-[#181310] border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Open Chat
              </span>
              <div className="w-11 h-11 rounded-full flex items-center justify-center reveal reveal-delay-1" style={{ background: 'linear-gradient(135deg, #E3A857, #c9952f)', boxShadow: '0 4px 20px rgba(227,168,87,0.3)' }}>
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
