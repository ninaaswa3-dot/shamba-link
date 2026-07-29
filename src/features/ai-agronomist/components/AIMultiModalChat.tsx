import React, { useState, useRef, useEffect } from 'react';
import { Card } from '../../../core/design-system/atoms/Card';
import { Typography } from '../../../core/design-system/atoms/Typography';
import { Badge } from '../../../core/design-system/atoms/Badge';
import { Button } from '../../../core/design-system/atoms/Button';
import { Bot, Send, Paperclip, Camera, Image as ImageIcon, X, ShoppingBag, Truck, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../store/useAppStore';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: string[];
  suggestions?: string[];
  actionCards?: Array<{
    title: string;
    description: string;
    type: 'marketplace' | 'logistics' | 'escrow' | 'weather';
    actionText: string;
    payload?: any;
  }>;
}

export const AIMultiModalChat: React.FC = () => {
  const navigate = useNavigate();
  const activeCrossTabContext = useAppStore((state) => state.activeCrossTabContext);
  const setCrossTabContext = useAppStore((state) => state.setCrossTabContext);
  const listings = useAppStore((state) => state.listings);
  const setCheckoutListing = useAppStore((state) => state.setCheckoutListing);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am your Mkulima AI Agronomist. I analyze crop health, growth schedules, feed conversion ratios (FCR), and disease diagnostics. What can I help you optimize today?',
      timestamp: new Date(),
      suggestions: ['Identify disease from photo', 'Optimize Cobb 500 FCR', 'Analyze Kiambu soil & weather']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const processedPromptRef = useRef<string | null>(null);

  // Auto-process cross-tab incoming AI prompt
  useEffect(() => {
    if (activeCrossTabContext?.aiPrompt && processedPromptRef.current !== activeCrossTabContext.aiPrompt) {
      processedPromptRef.current = activeCrossTabContext.aiPrompt;
      const initialPrompt = activeCrossTabContext.aiPrompt;

      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: initialPrompt,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setTimeout(() => {
        const targetListing = activeCrossTabContext.listingId 
          ? listings.find(l => l.id === activeCrossTabContext.listingId)
          : listings[0];

        const aiReply: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `I've analyzed the batch details for "${targetListing?.title || 'your farm stock'}". Based on historical growth curves and regional climate metrics in ${targetListing?.county || 'Kiambu'}:

1. **Feeding & FCR**: Target an FCR of 1.55 by using standard starter crumbles followed by finisher pellets on Day 21.
2. **Health Safeguard**: Maintain biosecurity at 24°C and ensure clean nipple drinker lines.
3. **Escrow & Market Lock**: This batch has high regional demand. Locking an escrow pre-order will secure buyers early.`,
          timestamp: new Date(),
          actionCards: [
            {
              title: `Lock Escrow Pre-Order`,
              description: `Initiate Universal Escrow Checkout for ${targetListing?.title}`,
              type: 'marketplace',
              actionText: 'Pre-Order Now',
              payload: { listing: targetListing }
            },
            {
              title: `Inspect Fleet Pickup Route`,
              description: `View coordinates in Logistics Fleet Command`,
              type: 'logistics',
              actionText: 'Open Fleet Map',
              payload: { latitude: targetListing?.latitude || -1.15, longitude: targetListing?.longitude || 36.85, title: targetListing?.title }
            }
          ]
        };

        setMessages((prev) => [...prev, aiReply]);
        setIsTyping(false);
      }, 1800);
    }
  }, [activeCrossTabContext, listings]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim() && attachments.length === 0) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
      attachments: attachments.length > 0 ? [...attachments] : undefined
    };

    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    setAttachments([]);
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: newMsg.attachments ? "I've analyzed the photo. It appears to be early blight. I recommend applying a copper-based fungicide immediately and ensuring better air circulation around the plants." : "I understand. Based on current weather patterns in your region, planting in the next two weeks will yield the highest probability of avoiding the mid-season drought.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2500);
  };

  const handleAttachMockImage = () => {
    // Mock attaching an image
    setAttachments(prev => [...prev, 'https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=200&h=200&fit=crop']);
  };

  return (
    <Card className="w-full h-[800px] flex flex-col agri-glass-card border-emerald-100/80 shadow-2xl relative overflow-hidden p-0">
      {/* Background ambient glow */}
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="p-4 border-b border-emerald-100 bg-white/80 backdrop-blur-md flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
            <Bot className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <Typography variant="h5" className="font-bold flex items-center gap-2 text-slate-900">
              Mkulima AI Agronomist
              <Badge variant="success" size="sm" dot>Online</Badge>
            </Typography>
            <Typography variant="muted" className="text-xs text-emerald-700 font-semibold">Gemini 2.5 Agricultural Assistant</Typography>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 z-10 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
            >
              <div className="flex items-end gap-2 mb-1">
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex flex-shrink-0 items-center justify-center border border-emerald-500/30 mb-1">
                    <Bot className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                )}
                
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-br-sm shadow-md' 
                    : 'bg-white/90 text-slate-800 rounded-bl-sm border border-emerald-100 shadow-md'
                }`}>
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="flex gap-2 mb-3 overflow-x-auto">
                      {msg.attachments.map((url, i) => (
                        <img key={i} src={url} alt="Attached" className="w-32 h-32 object-cover rounded-lg border border-emerald-200" />
                      ))}
                    </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-wrap font-medium">{msg.content}</p>

                  {/* Render Dynamic Cross-Tab Action Cards */}
                  {msg.actionCards && msg.actionCards.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 space-y-2">
                      <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider block">
                        Recommended Cross-Tab Actions
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {msg.actionCards.map((card, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-500/20 flex flex-col justify-between"
                          >
                            <div>
                              <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                {card.type === 'marketplace' && <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />}
                                {card.type === 'logistics' && <Truck className="w-3.5 h-3.5 text-teal-600" />}
                                {card.title}
                              </h5>
                              <p className="text-[10px] text-slate-500 mt-0.5">{card.description}</p>
                            </div>
                            <button
                              onClick={() => {
                                if (card.type === 'marketplace' && card.payload?.listing) {
                                  setCheckoutListing(card.payload.listing);
                                } else if (card.type === 'logistics') {
                                  setCrossTabContext({
                                    mapLocation: {
                                      latitude: card.payload?.latitude || -1.15,
                                      longitude: card.payload?.longitude || 36.85,
                                      title: card.payload?.title || 'Farm Pickup'
                                    }
                                  });
                                  navigate('/platform/logistics/fleet');
                                }
                              }}
                              className="mt-2.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-all shadow-sm"
                            >
                              <span>{card.actionText}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <span className="text-[10px] text-slate-400 px-8">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>

              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3 ml-8">
                  {msg.suggestions.map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => setInputValue(suggestion)}
                      className="px-3.5 py-1.5 text-xs bg-white/90 hover:bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 rounded-full transition-colors shadow-sm"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-emerald-600 ml-8">
            <Bot className="w-4 h-4" />
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/80 backdrop-blur-md border-t border-emerald-100 z-10">
        <AnimatePresence>
          {attachments.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex gap-2 mb-3">
              {attachments.map((url, i) => (
                <div key={i} className="relative group">
                  <img src={url} alt="To attach" className="w-16 h-16 object-cover rounded-lg border border-emerald-500/30" />
                  <button 
                    onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))}
                    className="absolute -top-2 -right-2 bg-rose-500 rounded-full p-0.5 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end gap-2">
          <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
            <button onClick={handleAttachMockImage} className="p-2.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
              <Camera className="w-5 h-5" />
            </button>
            <button className="p-2.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
              <ImageIcon className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask Mkulima AI Agronomist (e.g. How do I manage fall armyworm in maize?)"
              className="w-full fresh-input text-slate-800 rounded-xl px-4 py-3 min-h-[52px] max-h-[150px] resize-none custom-scrollbar"
              rows={1}
            />
          </div>

          <Button
            variant={inputValue.trim() || attachments.length > 0 ? 'primary' : 'secondary'}
            size="icon"
            className="h-[52px] w-[52px] rounded-xl flex-shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={handleSend}
            disabled={!inputValue.trim() && attachments.length === 0}
          >
            <Send className={`w-5 h-5 ${inputValue.trim() || attachments.length > 0 ? 'text-white' : 'text-slate-400 ml-1'}`} />
          </Button>
        </div>
      </div>
    </Card>
  );
};
