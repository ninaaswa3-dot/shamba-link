import React, { useRef, useState } from 'react';
import { motion, useAnimation, PanInfo } from 'motion/react';
import { ChatMessage } from '../types';
import { Reply, Edit2, ShieldCheck, CheckCircle2, Sprout, Lock, Zap } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useCommunicationsStore } from '../store';

interface SwipeableMessageProps {
  message: ChatMessage;
  isOwnMessage: boolean;
  onReply: (msg: ChatMessage) => void;
  onEdit?: (msg: ChatMessage) => void;
  onSelectUser?: (userId: string) => void;
  currentUserId: string;
  index: number;
}

export const SwipeableMessage: React.FC<SwipeableMessageProps> = ({ 
  message, 
  isOwnMessage, 
  onReply, 
  onEdit,
  onSelectUser,
  currentUserId,
  index
}) => {
  const controls = useAnimation();
  const constraintsRef = useRef(null);
  const [swipeAction, setSwipeAction] = useState<'reply' | 'edit' | null>(null);
  const { toggleReaction, updateTradeQuoteStatus } = useCommunicationsStore();

  const handleDragEnd = async (event: any, info: PanInfo) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (offset >= 76 || (offset > 40 && velocity > 500)) {
      onReply(message);
    } else if (isOwnMessage && onEdit && (offset <= -76 || (offset < -40 && velocity < -500))) {
      onEdit(message);
    }

    setSwipeAction(null);
    await controls.start({ x: 0, transition: { type: 'spring', stiffness: 500, damping: 35 } });
  };

  const handleDrag = (event: any, info: PanInfo) => {
    if (info.offset.x > 40) {
      setSwipeAction('reply');
    } else if (isOwnMessage && info.offset.x < -40) {
      setSwipeAction('edit');
    } else {
      setSwipeAction(null);
    }
  };

  const AGRICULTURAL_EMOJIS = ['🌱', '🚜', '🌾', '💰', '👍', '❤️'];

  const bubbleVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.96 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.04,
        type: "spring",
        stiffness: 350,
        damping: 25
      }
    }),
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.15 } }
  };

  return (
    <motion.div 
      custom={index}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={bubbleVariants}
      layout="position"
      className="relative w-full flex items-end gap-2.5 my-1.5 group" 
      ref={constraintsRef}
    >
      
      {/* Sender Avatar */}
      {!isOwnMessage && (
        <motion.button
          whileHover={{ scale: 1.12, rotate: 6 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onSelectUser && onSelectUser(message.senderId)}
          className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 border border-emerald-200 text-white font-black text-xs flex items-center justify-center shadow-md shadow-emerald-600/10 cursor-pointer shrink-0 z-10"
        >
          {message.senderName.charAt(0)}
        </motion.button>
      )}

      {/* Main Message Column */}
      <div className={twMerge("flex-1 flex flex-col", isOwnMessage ? "items-end" : "items-start")}>
        
        {/* Reaction Popover on Hover */}
        <div 
          className={twMerge(
            "absolute -top-7 z-30 hidden group-hover:flex items-center gap-1 bg-white/90 backdrop-blur-xl px-2 py-1 rounded-full shadow-xl border border-slate-200 text-xs transition-all",
            isOwnMessage ? "right-2" : "left-10"
          )}
        >
          {AGRICULTURAL_EMOJIS.map((emoji, i) => (
            <motion.button
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              key={emoji}
              onClick={() => toggleReaction(message.channelId, message.id, emoji, currentUserId)}
              className="hover:bg-emerald-50 hover:scale-130 transition-all p-1 rounded-full cursor-pointer"
            >
              {emoji}
            </motion.button>
          ))}
        </div>

        {/* Swipe Indicators */}
        <div className="absolute inset-0 flex justify-between items-center px-4 -z-10 text-slate-400">
          <div className={clsx("transition-all duration-300 flex items-center gap-1.5 text-xs font-extrabold text-emerald-600", swipeAction === 'reply' ? "opacity-100 scale-110 translate-x-2" : "opacity-0")}>
            <div className="bg-emerald-100 p-1.5 rounded-full border border-emerald-200"><Reply size={14} /></div> Reply
          </div>
          {isOwnMessage && (
            <div className={clsx("transition-all duration-300 flex items-center gap-1.5 text-xs font-extrabold text-teal-600", swipeAction === 'edit' ? "opacity-100 scale-110 -translate-x-2" : "opacity-0")}>
              Edit <div className="bg-teal-100 p-1.5 rounded-full border border-teal-200"><Edit2 size={14} /></div>
            </div>
          )}
        </div>

        <motion.div
          drag="x"
          dragConstraints={{ left: isOwnMessage ? -80 : 0, right: 80 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          onDrag={handleDrag}
          animate={controls}
          className={twMerge(
            "flex w-full",
            isOwnMessage ? "justify-end" : "justify-start"
          )}
        >
          <div 
            className={twMerge(
              "relative max-w-[85%] sm:max-w-[75%] px-4 py-3 shadow-sm transition-all group-hover:shadow-md border backdrop-blur-xl",
              isOwnMessage 
                ? "bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl rounded-br-sm border-emerald-500/30 shadow-emerald-900/10" 
                : "bg-white text-slate-800 rounded-3xl rounded-bl-sm border-slate-200/80 shadow-slate-900/5"
            )}
          >
            {/* Sender Name */}
            {!isOwnMessage && (
              <button
                onClick={() => onSelectUser && onSelectUser(message.senderId)}
                className="flex items-center gap-2 mb-1.5 w-full text-left cursor-pointer group/name"
              >
                <span className="text-[11px] font-black text-emerald-700 group-hover/name:underline tracking-tight flex items-center gap-1">
                  {message.senderName}
                </span>
                {message.senderRole && (
                  <span className="text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {message.senderRole}
                  </span>
                )}
              </button>
            )}

            {/* Trade Quote Card */}
            {message.tradeQuote && (
              <div className="my-2.5 p-4 bg-slate-900 text-white rounded-2xl border border-emerald-500/40 shadow-xl space-y-3 font-sans relative overflow-hidden group/quote">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 relative z-10">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-black uppercase tracking-wider">
                    <Zap size={16} className="text-emerald-400 animate-pulse" />
                    <span>M-Pesa Trade Quote</span>
                  </div>
                  <span className={clsx(
                    "text-[9px] font-mono font-black uppercase px-2.5 py-1 rounded-lg tracking-widest border",
                    message.tradeQuote.status === 'escrow_locked' 
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" 
                      : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  )}>
                    {message.tradeQuote.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs relative z-10">
                  <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/60">
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold mb-0.5">Produce</span>
                    <span className="font-extrabold text-slate-100">{message.tradeQuote.produceTitle}</span>
                  </div>
                  <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/60">
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold mb-0.5">Unit Price</span>
                    <span className="font-extrabold text-emerald-400">KES {message.tradeQuote.pricePerUnit}<span className="text-[10px] text-slate-400 font-normal">/{message.tradeQuote.unit}</span></span>
                  </div>
                  <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/60">
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold mb-0.5">Batch Vol</span>
                    <span className="font-extrabold text-slate-200">{message.tradeQuote.totalQuantity} {message.tradeQuote.unit}s</span>
                  </div>
                  <div className="bg-emerald-950/80 p-2.5 rounded-xl border border-emerald-500/40">
                    <span className="text-emerald-400 block text-[9px] uppercase tracking-wider font-bold mb-0.5">Required Escrow</span>
                    <span className="font-mono font-black text-emerald-300">KES {message.tradeQuote.depositRequired}</span>
                  </div>
                </div>

                {message.tradeQuote.status !== 'escrow_locked' ? (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => updateTradeQuoteStatus(message.channelId, message.id, 'escrow_locked')}
                    className="w-full mt-1 py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer relative z-10 tracking-wide"
                  >
                    <Lock size={16} />
                    <span>LOCK ESCROW (KES {message.tradeQuote.depositRequired})</span>
                  </motion.button>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold justify-center py-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/30 relative z-10">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span>Escrow Funds Secured</span>
                  </div>
                )}
              </div>
            )}
            
            {/* Main Message Text */}
            <div className={twMerge(
              "text-[13px] whitespace-pre-wrap break-words leading-relaxed font-medium relative z-10",
              isOwnMessage ? "text-emerald-50" : "text-slate-800"
            )}>
              {message.content}
            </div>
            
            {/* Timestamp & Checkmark */}
            <div className={twMerge(
              "float-right flex items-center gap-1.5 text-[9px] font-mono ml-3 mt-1.5 relative top-0.5",
              isOwnMessage ? "text-emerald-100/90" : "text-slate-400"
            )}>
              <span>
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                {message.editedAt && " • edited"}
              </span>
              
              {isOwnMessage && (
                <div className="flex items-center text-sky-200">
                  <svg viewBox="0 0 16 15" width="14" height="13" className="fill-current">
                    <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033L5.438 7.164a.365.365 0 0 0-.513.012l-.427.454a.364.364 0 0 0 .015.513l3.543 3.3a.324.324 0 0 0 .48-.034l6.53-7.585a.366.366 0 0 0-.057-.508zM9.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L2.666 9.879a.32.32 0 0 1-.484.033L.438 7.164a.365.365 0 0 0-.513.012l-.427.454a.364.364 0 0 0 .015.513l3.543 3.3a.324.324 0 0 0 .48-.034l6.53-7.585a.366.366 0 0 0-.057-.508z" />
                  </svg>
                </div>
              )}
            </div>

            <div className="clear-both" />

            {/* Reactions Badges */}
            {message.reactions && Object.keys(message.reactions).length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2 relative z-10">
                {Object.entries(message.reactions).map(([emoji, users]) => {
                  const userList = Array.isArray(users) ? (users as string[]) : [];
                  return (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      key={emoji}
                      onClick={() => toggleReaction(message.channelId, message.id, emoji, currentUserId)}
                      className={twMerge(
                        "text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 border transition-all cursor-pointer shadow-sm",
                        userList.includes(currentUserId)
                          ? "bg-emerald-100 border-emerald-300 text-emerald-900 font-bold"
                          : "bg-white border-slate-200 text-slate-700"
                      )}
                    >
                      <span>{emoji}</span>
                      {userList.length > 1 && <span className="font-mono text-[9px] font-bold text-slate-500">{userList.length}</span>}
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
