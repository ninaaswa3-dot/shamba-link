import React, { useEffect, useState, useRef } from 'react';
import { ChannelSidebar } from './ChannelSidebar';
import { useCommunicationsStore } from '../store';
import { fetchChannels, fetchMessages, sendChatMessage, createDirectMessageChannel } from '../storageService';
import { subscribeToChatMessages, createTypingChannel, broadcastTyping } from '../realtimeService';
import { SwipeableMessage } from './SwipeableMessage';
import { AudioVisualizer } from './AudioVisualizer';
import { ProfileCard } from './ProfileCard';
import { useAppStore } from '../../../store/useAppStore';
import { 
  Send, Mic, Square, Sparkles, DollarSign, 
  Sprout, UserCircle2, UserCheck, X, AlignLeft,
  ShieldCheck, Zap, Flame, Compass
} from 'lucide-react';
import { ChatMessage, TradeQuote } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { twMerge } from 'tailwind-merge';

export const Communications: React.FC = () => {
  const { activeChannelId, channels, messages, setActiveChannel } = useCommunicationsStore();
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const activeProfile = profiles.find((p) => p.id === currentUserId);

  const senderName = activeProfile?.full_name || 'Me';
  const senderRole = activeProfile?.role || 'farmer';

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [remoteTypers, setRemoteTypers] = useState<Map<string, {name: string, timeout: any}>>(new Map());
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null);
  
  const [inspectedUserId, setInspectedUserId] = useState<string | null>(null);

  const [showDealModal, setShowDealModal] = useState(false);
  const [showAIAssist, setShowAIAssist] = useState(false);

  // Trade Quote Form
  const [quoteProduce, setQuoteProduce] = useState('Fresh Hass Avocados');
  const [quotePrice, setQuotePrice] = useState(150);
  const [quoteUnit, setQuoteUnit] = useState('kg');
  const [quoteQuantity, setQuoteQuantity] = useState(250);
  const [quoteDepositPct, setQuoteDepositPct] = useState(20);

  // Voice Recording
  const [isRecording, setIsRecording] = useState(false);
  const [audioStream, setAudioStream] = useState<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const activeChannel = channels.find(c => c.id === activeChannelId);
  const activeMessages = activeChannelId ? (messages[activeChannelId] || []) : [];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchChannels();
  }, []);

  useEffect(() => {
    if (!activeChannelId) return;

    fetchMessages(activeChannelId);
    const unsubscribeMessages = subscribeToChatMessages(activeChannelId);
    
    const unsubscribeTyping = createTypingChannel(activeChannelId, currentUserId, (e) => {
      setRemoteTypers(prev => {
        const next = new Map<string, { name: string; timeout: any }>(prev);
        if (e.isTyping) {
          const existing = next.get(e.userId);
          if (existing) clearTimeout(existing.timeout);
          const timeout = setTimeout(() => {
            setRemoteTypers(p => { 
              const p2 = new Map<string, { name: string; timeout: any }>(p); 
              p2.delete(e.userId); 
              return p2; 
            });
          }, 3000);
          next.set(e.userId, { name: e.userName, timeout });
        } else {
          const existing = next.get(e.userId);
          if (existing) clearTimeout(existing.timeout);
          next.delete(e.userId);
        }
        return next;
      });
    });

    return () => {
      unsubscribeMessages();
      unsubscribeTyping();
    };
  }, [activeChannelId, currentUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    if (!isTyping && activeChannelId) {
      setIsTyping(true);
      broadcastTyping(activeChannelId, currentUserId, senderName, true);
      setTimeout(() => setIsTyping(false), 2000);
    }
  };

  const handleSendText = async () => {
    if (!inputText.trim() || !activeChannelId) return;
    const text = inputText;
    setInputText('');
    setReplyTo(null);
    broadcastTyping(activeChannelId, currentUserId, senderName, false);
    await sendChatMessage(activeChannelId, text, currentUserId, senderName, senderRole, replyTo?.id);
  };

  const handleCreateTradeQuote = async () => {
    if (!activeChannelId) return;
    const total = quotePrice * quoteQuantity;
    const deposit = Math.round(total * (quoteDepositPct / 100));

    const quote: TradeQuote = {
      id: crypto.randomUUID(),
      produceTitle: quoteProduce,
      pricePerUnit: quotePrice,
      unit: quoteUnit,
      totalQuantity: quoteQuantity,
      depositPercentage: quoteDepositPct,
      totalAmount: total,
      depositRequired: deposit,
      status: 'pending',
      farmerName: senderName
    };

    setShowDealModal(false);
    await sendChatMessage(
      activeChannelId, 
      `📋 Official Trade Quote created for ${quoteQuantity} ${quoteUnit}s of ${quoteProduce}.`, 
      currentUserId, 
      senderName, 
      senderRole, 
      undefined, 
      quote
    );
  };

  const handleAIRephrase = (mode: 'professional' | 'swahili' | 'escrow') => {
    if (mode === 'professional') {
      setInputText(`Greetings, I have a prime harvest lot of ${quoteProduce} ready for immediate dispatch. All terms locked under M-Pesa Escrow.`);
    } else if (mode === 'swahili') {
      setInputText(`Hujambo, nina mzigo wa mazao bora ya kilimo. Weka miadi ya malipo kupitia ShambaLink M-Pesa Escrow.`);
    } else if (mode === 'escrow') {
      setInputText(`I've generated an official trade quote with ${quoteDepositPct}% deposit requirement. Tap 'Lock Escrow' to secure order.`);
    }
    setShowAIAssist(false);
  };

  const toggleRecording = async () => {
    if (isRecording) {
      if (mediaRecorderRef.current) mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (audioStream) {
        audioStream.getTracks().forEach(t => t.stop());
        setAudioStream(null);
      }
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setAudioStream(stream);
        setIsRecording(true);
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = async (e) => {
          if (activeChannelId) {
            await sendChatMessage(activeChannelId, "🎵 Voice Note (Recorded)", currentUserId, senderName, senderRole);
          }
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
      } catch (err) {
        console.error("Recording error", err);
      }
    }
  };

  const handleStartDM = async (targetUserId: string, targetName: string) => {
    const channelId = await createDirectMessageChannel(currentUserId, targetUserId, targetName);
    setActiveChannel(channelId);
    setInspectedUserId(null); 
  };

  return (
    <div className="flex h-full w-full bg-[#EBF3EC]/60 text-slate-900 overflow-hidden font-sans relative">
      
      {/* 1. Segmented Channel Sidebar */}
      <ChannelSidebar onSelectUser={(uid) => setInspectedUserId(uid)} />
      
      {/* 2. Main Chat Panel */}
      <div className="flex-1 flex flex-col bg-white/50 backdrop-blur-2xl relative z-10 border-r border-slate-200/60 overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="h-[72px] border-b border-slate-200/80 px-6 flex items-center justify-between bg-white/80 backdrop-blur-2xl z-10 sticky top-0 shrink-0 shadow-sm">
          {activeChannel ? (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={activeChannel.id}
              className="flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white flex items-center justify-center font-black shadow-md shadow-emerald-600/20">
                {activeChannel.type === 'dm' ? <UserCircle2 size={22} /> : <Sprout size={22} />}
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2 tracking-tight">
                  {activeChannel.name}
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] font-mono font-black px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                    {activeChannel.type}
                  </span>
                </h2>
                <p className="text-[11px] text-slate-500 font-medium truncate max-w-md mt-0.5">
                  {activeChannel.description || 'Encrypted Agricultural Trade Stream'}
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <Compass size={18} className="text-emerald-600" />
              <span>Select a channel to enter the trade stream</span>
            </div>
          )}

          {/* Member Avatars Stack & Inspect Profile Button */}
          {activeChannel && (
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center -space-x-2 overflow-hidden py-1">
                {profiles.slice(0, 4).map((p) => (
                  <div 
                    key={p.id} 
                    className="w-7 h-7 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-600 text-white text-[10px] font-black flex items-center justify-center border-2 border-white shadow-sm"
                    title={p.full_name}
                  >
                    {p.full_name.charAt(0)}
                  </div>
                ))}
                {profiles.length > 4 && (
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold flex items-center justify-center border-2 border-white shadow-sm">
                    +{profiles.length - 4}
                  </div>
                )}
              </div>

              {activeChannel.type === 'dm' && (
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const targetUid = activeChannel.participants?.find(p => p !== currentUserId);
                    if (targetUid) setInspectedUserId(targetUid);
                  }}
                  className="text-emerald-800 font-extrabold text-xs flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 rounded-2xl border border-emerald-200 cursor-pointer transition-all shadow-sm"
                >
                  <UserCheck size={16} />
                  <span className="hidden sm:inline">Inspect Trader</span>
                </motion.button>
              )}
            </div>
          )}
        </div>

        {/* Message Feed with Staggered Animations */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar flex flex-col justify-end bg-gradient-to-b from-transparent to-emerald-50/20">
          {!activeChannelId && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4"
            >
              <div className="w-20 h-20 rounded-3xl bg-white border border-slate-200 flex items-center justify-center shadow-xl relative">
                <Flame size={36} className="text-emerald-600 animate-pulse" />
              </div>
              <p className="text-base font-black text-slate-900">Select a channel to begin</p>
              <p className="text-xs font-medium text-slate-500 text-center max-w-sm">
                Pick a channel from the left sidebar or initiate a direct trade offer to lock M-Pesa escrow contracts.
              </p>
            </motion.div>
          )}
          
          <div className="mt-auto space-y-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {activeMessages.map((msg, idx) => (
                <SwipeableMessage 
                  key={msg.id}
                  message={msg}
                  isOwnMessage={msg.senderId === currentUserId}
                  onReply={(m) => setReplyTo(m)}
                  onEdit={() => {}}
                  onSelectUser={(uid) => setInspectedUserId(uid)}
                  currentUserId={currentUserId}
                  index={idx}
                />
              ))}
            </AnimatePresence>
            
            {remoteTypers.size > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-xs text-emerald-800 font-bold ml-12 italic flex items-center gap-2.5 bg-white px-4 py-2 rounded-full w-fit border border-emerald-200 shadow-md"
              >
                <div className="flex gap-1">
                  <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                </div>
                <span>{Array.from(remoteTypers.values() as any).map((t: any) => t.name).join(', ')} typing...</span>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Composer Toolbar */}
        {activeChannelId && (
          <div className="p-4 bg-white/90 backdrop-blur-2xl border-t border-slate-200/80 flex flex-col gap-2.5 shrink-0 z-20 shadow-lg">
            
            {/* Reply Preview */}
            <AnimatePresence>
              {replyTo && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, scale: 0.95 }}
                  animate={{ opacity: 1, height: 'auto', scale: 1 }}
                  exit={{ opacity: 0, height: 0, scale: 0.95 }}
                  className="bg-emerald-50 p-3 rounded-2xl flex justify-between items-start border-l-4 border-emerald-600 text-xs mb-2 overflow-hidden shadow-sm border border-emerald-200/60"
                >
                  <div>
                    <span className="font-mono font-black text-emerald-900 block text-[10px] uppercase tracking-wider mb-0.5">Replying to {replyTo.senderName}</span>
                    <span className="text-slate-700 line-clamp-1 font-medium">{replyTo.content}</span>
                  </div>
                  <button onClick={() => setReplyTo(null)} className="text-slate-400 hover:text-slate-600 bg-white p-1 rounded-full shadow-sm">
                    <X size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* AI Copilot Drawer */}
            <AnimatePresence>
              {showAIAssist && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute bottom-[85px] left-4 z-30 bg-slate-900 text-white rounded-3xl p-4 shadow-2xl border border-slate-800 space-y-3 text-xs w-80 backdrop-blur-2xl"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <span className="font-black text-emerald-400 flex items-center gap-2 text-xs tracking-wide">
                      <Sparkles size={16} /> AI Agronomist Copilot
                    </span>
                    <button onClick={() => setShowAIAssist(false)} className="text-slate-400 hover:text-white bg-slate-800 p-1 rounded-full">
                      <X size={14} />
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    <button onClick={() => handleAIRephrase('professional')} className="w-full text-left p-2.5 rounded-xl hover:bg-slate-800 text-[11px] font-bold text-slate-200 transition-colors flex items-center gap-2.5">
                      <AlignLeft size={15} className="text-sky-400" />
                      Professional Trade Tone
                    </button>
                    <button onClick={() => handleAIRephrase('swahili')} className="w-full text-left p-2.5 rounded-xl hover:bg-slate-800 text-[11px] font-bold text-slate-200 transition-colors flex items-center gap-2.5">
                      <span className="text-rose-400 font-black text-xs">KE</span>
                      Translate to Swahili
                    </button>
                    <button onClick={() => handleAIRephrase('escrow')} className="w-full text-left p-2.5 rounded-xl hover:bg-slate-800 text-[11px] font-bold text-slate-200 transition-colors flex items-center gap-2.5">
                      <ShieldCheck size={15} className="text-emerald-400" />
                      Generate Escrow Requirement Prompt
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Input Form Pill */}
            <div className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/60 rounded-full pl-2.5 pr-2 py-2 border border-slate-200/80 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all duration-300 relative shadow-inner">
              <button 
                onClick={() => setShowAIAssist(!showAIAssist)}
                className="w-9 h-9 flex items-center justify-center text-emerald-700 hover:text-emerald-800 bg-white rounded-full transition-all border border-slate-200 shadow-sm"
                title="AI Copilot Assistant"
              >
                <Sparkles size={16} />
              </button>

              <button 
                onClick={() => setShowDealModal(true)}
                className="text-emerald-800 font-black text-[11px] px-3.5 h-9 bg-emerald-100/80 hover:bg-emerald-200 border border-emerald-300 rounded-full flex items-center gap-1.5 transition-colors shrink-0 shadow-sm uppercase tracking-wider"
                title="Create Official Trade Quote"
              >
                <DollarSign size={14} />
                <span className="hidden lg:inline">Create Quote</span>
              </button>
              
              {isRecording ? (
                <div className="flex-1 flex items-center px-4 bg-red-50 border border-red-200 rounded-full h-9">
                  <AudioVisualizer stream={audioStream} isRecording={isRecording} />
                </div>
              ) : (
                <input
                  type="text"
                  value={inputText}
                  onChange={handleTextChange}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendText()}
                  placeholder="Type message or offer terms..."
                  className="flex-1 bg-transparent outline-none text-slate-800 text-xs font-medium px-2 placeholder:text-slate-400"
                />
              )}

              <div className="flex items-center gap-1">
                {inputText.trim() ? (
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendText}
                    className="w-9 h-9 flex items-center justify-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black rounded-full shadow-md shadow-emerald-600/20"
                  >
                    <Send size={15} className="ml-0.5" />
                  </motion.button>
                ) : (
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleRecording}
                    className={twMerge(
                      "w-9 h-9 flex items-center justify-center rounded-full transition-all cursor-pointer",
                      isRecording 
                        ? "bg-red-500 text-white shadow-lg shadow-red-500/30" 
                        : "bg-white text-slate-500 hover:text-slate-800 border border-slate-200 shadow-sm"
                    )}
                  >
                    {isRecording ? <Square size={14} className="fill-current" /> : <Mic size={16} />}
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Profile Inspector Drawer */}
      <AnimatePresence>
        {inspectedUserId && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className="w-[340px] h-full z-30 flex-shrink-0 absolute right-0 shadow-2xl"
          >
            <ProfileCard 
              userId={inspectedUserId} 
              onClose={() => setInspectedUserId(null)}
              onStartDM={handleStartDM}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trade Quote Modal */}
      <AnimatePresence>
        {showDealModal && (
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
              className="bg-white border border-slate-100 rounded-[2.5rem] max-w-md w-full p-6 shadow-2xl text-slate-900 space-y-5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600" />
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-slate-900">
                  <Zap size={22} className="text-emerald-600" />
                  <h3 className="font-extrabold text-lg tracking-tight">Create Trade Quote</h3>
                </div>
                <button onClick={() => setShowDealModal(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 p-1.5 rounded-full transition-colors cursor-pointer">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1.5 uppercase font-mono text-[10px]">Produce Title</label>
                  <input 
                    type="text" 
                    value={quoteProduce}
                    onChange={(e) => setQuoteProduce(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-600 font-semibold text-slate-900 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5 uppercase font-mono text-[10px]">Price (KES)</label>
                    <input 
                      type="number" 
                      value={quotePrice}
                      onChange={(e) => setQuotePrice(Number(e.target.value))}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-600 font-bold text-emerald-700 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5 uppercase font-mono text-[10px]">Unit</label>
                    <select 
                      value={quoteUnit} 
                      onChange={(e) => setQuoteUnit(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-600 font-semibold text-slate-800 transition-all appearance-none"
                    >
                      <option value="kg">Kilogram (kg)</option>
                      <option value="bag">Bag (50kg)</option>
                      <option value="crate">Crate</option>
                      <option value="ton">Ton</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5 uppercase font-mono text-[10px]">Quantity</label>
                    <input 
                      type="number" 
                      value={quoteQuantity}
                      onChange={(e) => setQuoteQuantity(Number(e.target.value))}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-600 font-bold text-slate-900 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5 uppercase font-mono text-[10px]">Escrow Deposit (%)</label>
                    <input 
                      type="number" 
                      value={quoteDepositPct}
                      onChange={(e) => setQuoteDepositPct(Number(e.target.value))}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-600 font-bold text-emerald-700 transition-all"
                    />
                  </div>
                </div>

                <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/80 space-y-2">
                  <div className="flex justify-between items-center text-slate-600 text-xs">
                    <span>Total Deal Valuation:</span>
                    <span className="font-black text-slate-900">KES {(quotePrice * quoteQuantity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-emerald-800 font-bold border-t border-emerald-200/60 pt-2 text-xs">
                    <span>Required Escrow Lock:</span>
                    <span className="text-sm font-black font-mono">KES {Math.round((quotePrice * quoteQuantity) * (quoteDepositPct / 100)).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCreateTradeQuote}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                BROADCAST OFFICIAL TRADE QUOTE
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
