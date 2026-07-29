import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, MessageSquare, PhoneCall, Send } from 'lucide-react';
import { FreshButton } from './shared/FreshButton';

interface InquiryModalProps {
  listing: any;
  farmer: any;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ listing, farmer, onClose }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    alert(`Message sent to ${farmer.full_name}: ${message}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-[#0b0f19] rounded-3xl w-full max-w-sm overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl p-6 space-y-4"
      >
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-3">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">Direct Farm Gate Contact</h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-gray-100 dark:bg-gray-900 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 border border-gray-100 dark:border-white/5">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mb-1">Inquiring about:</p>
          <p className="text-sm font-extrabold text-agri-green-600 dark:text-agri-green-400">{listing.title}</p>
          <div className="flex items-center space-x-2 mt-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xs font-black text-gray-700 dark:text-gray-300">
              {farmer.full_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">{farmer.full_name}</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{farmer.phone || 'Contact via platform'}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <FreshButton variant="outline" className="flex items-center justify-center gap-2">
            <PhoneCall className="w-4 h-4" />
            <span>Call</span>
          </FreshButton>
          <FreshButton variant="outline" className="flex items-center justify-center gap-2">
            <MessageSquare className="w-4 h-4" />
            <span>SMS</span>
          </FreshButton>
        </div>

        <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-white/5">
          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Or send a secure message:</label>
          <textarea
            className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm text-gray-900 dark:text-white outline-none focus:border-agri-green-500 transition-colors placeholder:text-gray-400"
            rows={3}
            placeholder={`Hi ${farmer.full_name}, is this still available?`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <FreshButton variant="primary" fullWidth onClick={handleSend} className="gap-2">
            <Send className="w-4 h-4" />
            Send Inquiry
          </FreshButton>
        </div>
      </motion.div>
    </div>
  );
};
