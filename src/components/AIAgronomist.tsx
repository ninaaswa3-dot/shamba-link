import React, { useState } from 'react';
import { Bot, Send, Sparkles, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { LiquidGlassCard, LiquidButton } from './ui/liquid-glass';

export default function AIAgronomist() {
  const navigate = useNavigate();
  const setCrossTabContext = useAppStore((state) => state.setCrossTabContext);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Jambo! I am your AI Agronomist. Ask me about crop diseases, pest control, or farming best practices.' }
  ]);

  const handleOpenFullHub = () => {
    setCrossTabContext({
      aiPrompt: query || 'Analyze optimal crop health and disease protection schedule.'
    });
    navigate('/platform/ai');
  };

  const handleSend = () => {
    if (!query.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: query }]);
    const userQuery = query;
    setQuery('');
    
    setTimeout(() => {
      let reply = "I recommend checking your soil pH and using a nitrogen-rich fertilizer.";
      if (userQuery.toLowerCase().includes('disease') || userQuery.toLowerCase().includes('sick')) {
        reply = "Isolate the affected crops immediately. If you notice yellowing leaves, it could be a sign of nitrogen deficiency or blight. Consider applying a copper-based fungicide.";
      } else if (userQuery.toLowerCase().includes('pest') || userQuery.toLowerCase().includes('bug')) {
        reply = "For common pests like aphids or fall armyworms, consider integrated pest management. Neem oil is a great organic alternative to chemical pesticides.";
      }
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    }, 1000);
  };

  return (
    <LiquidGlassCard className="rounded-3xl border border-emerald-500/20 overflow-hidden flex flex-col h-[400px] shadow-xl">
      <div className="bg-gradient-to-r from-emerald-500/20 to-green-600/10 p-4 border-b border-emerald-500/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
            <Bot className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              AI Agronomist <Sparkles className="w-3 h-3 text-amber-400" />
            </h3>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">Online & Ready</p>
          </div>
        </div>

        <LiquidButton
          onClick={handleOpenFullHub}
          variant="secondary"
          className="!px-3 !py-1 !rounded-full !text-xs !font-bold"
        >
          <span>Full AI Hub</span>
          <ExternalLink className="w-3 h-3" />
        </LiquidButton>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-xs font-semibold leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-br-none shadow-sm' 
                : 'bg-white/70 dark:bg-slate-800/70 text-slate-800 dark:text-neutral-200 rounded-bl-none border border-emerald-500/10 shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-emerald-500/20 bg-white/40 dark:bg-black/20">
        <div className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about crop diseases..."
            className="w-full bg-white/80 dark:bg-[#080a0f] border border-emerald-500/20 rounded-full py-2.5 pl-4 pr-10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
          <button 
            onClick={handleSend}
            className="absolute right-1.5 top-1.5 p-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-full transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </LiquidGlassCard>
  );
}

