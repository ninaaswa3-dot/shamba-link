import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-[#0b0f19] border border-white/10 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl p-6 space-y-4 text-white"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <div className="flex items-center space-x-1.5 text-amber-500 font-black text-sm">
              <AlertTriangle className="w-5 h-5" />
              <span>{title}</span>
            </div>
            <button 
              onClick={onCancel} 
              className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-neutral-400 leading-relaxed font-semibold">
            {message}
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={onCancel}
              className="border border-white/5 bg-gray-900 hover:bg-gray-800 text-neutral-300 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2.5 rounded-xl text-xs transition-all active:scale-[0.98] cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
