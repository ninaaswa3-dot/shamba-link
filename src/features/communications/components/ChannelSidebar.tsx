import React, { useState } from 'react';
import { useCommunicationsStore } from '../store';
import { useAppStore } from '../../../store/useAppStore';
import { createDirectMessageChannel } from '../storageService';
import { 
  Hash, Megaphone, UserCircle2, Plus, Search, MessageSquare, 
  Sparkles, Mic, MicOff, Headphones, Globe2, Building2, X,
  Radio, Check, Zap
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'motion/react';

interface ChannelSidebarProps {
  onSelectUser?: (userId: string) => void;
}

const TABS = [
  { id: 'global', label: 'Community', icon: Globe2 },
  { id: 'b2b', label: 'Trade Hub', icon: Building2 },
  { id: 'dms', label: 'Inbox', icon: MessageSquare },
] as const;

const STATUS_OPTIONS = [
  { id: 'online', label: 'Online', color: 'bg-emerald-500', ring: 'ring-emerald-500/30' },
  { id: 'idle', label: 'Away', color: 'bg-amber-400', ring: 'ring-amber-400/30' },
  { id: 'do_not_disturb', label: 'Do Not Disturb', color: 'bg-rose-500', ring: 'ring-rose-500/30' },
  { id: 'invisible', label: 'Offline', color: 'bg-slate-400', ring: 'ring-slate-400/30' },
] as const;

export const ChannelSidebar: React.FC<ChannelSidebarProps> = ({ onSelectUser }) => {
  const { channels, activeChannelId, setActiveChannel } = useCommunicationsStore();
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const activeProfile = profiles.find((p) => p.id === currentUserId);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewDmModal, setShowNewDmModal] = useState(false);
  const [activeServer, setActiveServer] = useState<typeof TABS[number]['id']>('global');
  
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const [userStatus, setUserStatus] = useState<typeof STATUS_OPTIONS[number]['id']>('online');
  const [showStatusPicker, setShowStatusPicker] = useState(false);

  const filteredChannels = channels.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getVisibleChannels = () => {
    if (activeServer === 'global') {
      return filteredChannels.filter(c => c.type !== 'dm' && c.id !== 'chan_b2b');
    } else if (activeServer === 'b2b') {
      return filteredChannels.filter(c => c.id === 'chan_b2b');
    } else {
      return filteredChannels.filter(c => c.type === 'dm');
    }
  };

  const visibleChannels = getVisibleChannels();

  const handleStartDM = async (targetUserId: string, targetName: string) => {
    const channelId = await createDirectMessageChannel(currentUserId, targetUserId, targetName);
    setActiveChannel(channelId);
    setShowNewDmModal(false);
  };

  const currentStatusObj = STATUS_OPTIONS.find(s => s.id === userStatus) || STATUS_OPTIONS[0];

  const ChannelItem = ({ id, name, type, description }: { id: string, name: string, type: string, description?: string, key?: string }) => {
    const isActive = activeChannelId === id;
    return (
      <motion.button
        layout
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ scale: 1.015, x: 2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setActiveChannel(id)}
        className={twMerge(
          "w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl transition-all cursor-pointer text-left relative overflow-hidden group border",
          isActive 
            ? "bg-emerald-800 text-white border-emerald-600/40 shadow-lg shadow-emerald-900/15" 
            : "hover:bg-emerald-50/80 text-slate-700 border-transparent hover:border-emerald-100"
        )}
      >
        {/* Left Glow Active Stripe */}
        {isActive && (
          <motion.div 
            layoutId="activeChannelGlow"
            className="absolute left-0 top-2 bottom-2 w-1 bg-white rounded-r-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          />
        )}

        <div className={twMerge(
          "shrink-0 flex items-center justify-center w-9 h-9 rounded-xl transition-transform group-hover:scale-105 shadow-inner",
          isActive 
            ? "bg-white/20 text-white" 
            : "bg-emerald-100/60 text-emerald-700 border border-emerald-200/50"
        )}>
          {type === 'announcement' && <Megaphone size={16} className={isActive ? "text-amber-300" : "text-amber-600"} />}
          {type === 'chat' && <Hash size={16} className={isActive ? "text-white" : "text-emerald-700"} />}
          {type === 'dm' && <UserCircle2 size={16} className={isActive ? "text-white" : "text-teal-700"} />}
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex items-center justify-between">
            <span className={twMerge(
              "text-xs truncate block font-extrabold tracking-tight",
              isActive ? "text-white" : "text-slate-900 group-hover:text-emerald-800"
            )}>
              {name}
            </span>
            {isActive && (
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
            )}
          </div>
          {description && (
            <p className={twMerge(
              "text-[10px] truncate leading-snug mt-0.5 font-medium",
              isActive ? "text-emerald-100" : "text-slate-500"
            )}>
              {description}
            </p>
          )}
        </div>
      </motion.button>
    );
  };

  return (
    <div className="w-80 h-full bg-white/80 backdrop-blur-2xl border-r border-slate-200/80 flex flex-col overflow-hidden shrink-0 text-slate-800 relative z-20">
      
      {/* Segmented Control Header */}
      <div className="p-4 space-y-3.5 shrink-0 bg-emerald-50/40 border-b border-slate-200/60">
        
        {/* Brand Header */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center text-white font-black shadow-md shadow-emerald-600/20">
              <Zap size={18} className="fill-current" />
            </div>
            <div>
              <h1 className="text-xs font-black tracking-wider uppercase text-slate-900 font-mono flex items-center gap-1.5">
                Shamba<span className="text-emerald-600">Connect</span>
              </h1>
              <span className="text-[9px] font-semibold text-slate-500 block -mt-0.5">Verified Trade Network</span>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-emerald-100/70 px-2 py-1 rounded-xl border border-emerald-200/60 text-[10px] font-mono text-emerald-800 font-bold">
            <Radio size={12} className="animate-pulse text-emerald-600" />
            <span>LIVE</span>
          </div>
        </div>

        {/* Segmented Tab Pill */}
        <div className="relative flex items-center bg-slate-200/60 p-1.5 rounded-2xl border border-slate-300/40 shadow-inner">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeServer === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveServer(tab.id)}
                className={twMerge(
                  "relative flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-extrabold transition-colors z-10 cursor-pointer rounded-xl",
                  isActive ? "text-white" : "text-slate-600 hover:text-slate-900"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeServerTabGlow"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl shadow-md shadow-emerald-600/20 border border-emerald-500/30"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search channels or contacts..."
            className="w-full pl-9 pr-8 py-2 bg-white/90 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600">
              <X size={12} />
            </button>
          )}
          {activeServer === 'dms' && !searchQuery && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNewDmModal(true)}
              className="absolute right-1.5 top-1.5 p-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg shadow-sm cursor-pointer"
            >
              <Plus size={14} />
            </motion.button>
          )}
        </div>
      </div>

      {/* Channel List Container */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {visibleChannels.map(c => (
            <ChannelItem key={c.id} id={c.id} name={c.name} type={c.type} description={c.description} />
          ))}
          {visibleChannels.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-xs text-center text-slate-400 py-12 font-medium"
            >
              No channels match your query
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User Footer Card & Status Selector */}
      {activeProfile && (
        <div className="relative bg-white/90 border-t border-slate-200/80 p-3 flex items-center justify-between shrink-0 shadow-lg">
          
          {/* Status Dropdown Popover */}
          <AnimatePresence>
            {showStatusPicker && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-16 left-3 z-50 bg-white border border-slate-200 rounded-2xl p-1.5 shadow-2xl w-48 space-y-1 backdrop-blur-2xl"
              >
                <div className="px-2 py-1 text-[10px] font-mono font-bold text-slate-400 uppercase border-b border-slate-100 mb-1">
                  Set Your Status
                </div>
                {STATUS_OPTIONS.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => { setUserStatus(st.id); setShowStatusPicker(false); }}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className={twMerge("w-2.5 h-2.5 rounded-full", st.color)} />
                      <span>{st.label}</span>
                    </div>
                    {userStatus === st.id && <Check size={14} className="text-emerald-600" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-2.5 flex-1 overflow-hidden mr-2">
            <div 
              onClick={() => setShowStatusPicker(!showStatusPicker)}
              className="relative cursor-pointer group shrink-0"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white font-black text-sm flex items-center justify-center shadow-md shadow-emerald-600/20">
                {activeProfile.full_name.charAt(0)}
              </div>
              <div className={twMerge(
                "absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm transition-all group-hover:scale-110",
                currentStatusObj.color
              )} />
            </div>

            <div 
              className="overflow-hidden cursor-pointer flex-1"
              onClick={() => onSelectUser && onSelectUser(activeProfile.id)}
            >
              <div className="flex items-center gap-1">
                <span className="text-xs font-black truncate text-slate-900 leading-none">
                  {activeProfile.full_name}
                </span>
              </div>
              <span className="text-[10px] text-emerald-700 font-mono block mt-1 font-bold">
                @{activeProfile.role}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/60 shrink-0">
            <button 
              onClick={() => setIsMuted(!isMuted)} 
              className={twMerge("p-1.5 hover:bg-white rounded-lg transition-all cursor-pointer", isMuted ? "text-rose-500" : "text-slate-500 hover:text-slate-800")}
            >
              {isMuted ? <MicOff size={15} /> : <Mic size={15} />}
            </button>
            <button 
              onClick={() => setIsDeafened(!isDeafened)}
              className={twMerge("p-1.5 hover:bg-white rounded-lg transition-all cursor-pointer", isDeafened ? "text-rose-500" : "text-slate-500 hover:text-slate-800")}
            >
              <Headphones size={15} />
            </button>
          </div>
        </div>
      )}

      {/* New DM Modal */}
      <AnimatePresence>
        {showNewDmModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="bg-white border border-slate-100 rounded-[2rem] max-w-md w-full p-6 shadow-2xl space-y-4 text-slate-900 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-slate-900">
                  <Sparkles size={20} className="text-emerald-600" />
                  <h3 className="font-extrabold text-base">New Direct Message</h3>
                </div>
                <button 
                  onClick={() => setShowNewDmModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-500 p-1.5 rounded-full cursor-pointer transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2 custom-scrollbar">
                {profiles.filter(p => p.id !== currentUserId).map(profile => (
                  <motion.button
                    whileHover={{ scale: 1.01, x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    key={profile.id}
                    onClick={() => handleStartDM(profile.id, profile.full_name)}
                    className="w-full p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/60 flex items-center justify-between text-left transition-colors cursor-pointer group shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white font-black text-sm flex items-center justify-center shadow-sm">
                        {profile.full_name.charAt(0)}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 block group-hover:text-emerald-700 transition-colors">
                          {profile.full_name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {profile.county} • {profile.role}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-black uppercase text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity tracking-wider">
                      Message
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
