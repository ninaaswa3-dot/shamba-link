import React, { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { motion, AnimatePresence } from "motion/react";

interface InquiryDialogProps {
  listingId: string;
  listingTitle: string;
  farmerId: string;
  unit: string;
  trigger: React.ReactNode;
}

export default function InquiryDialog({ listingId, listingTitle, farmerId, unit, trigger }: InquiryDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [contact, setContact] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");

  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const createChat = useAppStore((state) => state.createChat);
  const sendChatMessage = useAppStore((state) => state.sendChatMessage);
  const setActiveChatId = useAppStore((state) => state.setActiveChatId);
  const setShowChatHub = useAppStore((state) => state.setShowChatHub);

  const currentUserProfile = profiles.find(p => p.id === currentUserId);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(quantity);
    const finalBuyerName = currentUserProfile?.full_name || buyerName.trim();
    const finalContact = currentUserProfile?.phone_number || contact.trim();

    if (!finalBuyerName || !finalContact || !message.trim()) {
      alert("Please fill in your name, contact and message");
      return;
    }

    // 1. Create chat session
    const buyerId = currentUserId || 'guest-buyer';
    const chatId = createChat(buyerId, farmerId, listingId);

    // 2. Format and send the message
    const formattedText = `[Inquiry for ${listingTitle}]:
wants ${qty} ${unit}(s).
Message: "${message.trim()}"
Contact: ${finalContact} (${finalBuyerName})`;

    sendChatMessage(chatId, formattedText, buyerId);

    // 3. Focus and display the Chat Hub Drawer
    setActiveChatId(chatId);
    setShowChatHub(true);

    // 4. Close dialog and reset form
    setIsOpen(false);
    setMessage("");
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="w-full flex">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1D1714] border border-[#F7F1E4]/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-6 space-y-4 text-white"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="flex items-center space-x-1.5 text-[var(--maize)] font-black text-sm">
                  <MessageCircle className="w-5 h-5" />
                  <span>Message Seller</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-neutral-400 font-semibold truncate">
                About: {listingTitle}
              </div>

              <form onSubmit={submit} className="flex flex-col gap-4 text-left">
                {!currentUserProfile && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Your name</label>
                      <input
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="Jane Muthoni"
                        className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Phone or email</label>
                      <input
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+254 7xx xxx xxx"
                        className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Quantity wanted ({unit}s)</label>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi, is this still available? I'd like to discuss price, viewing and delivery..."
                    className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl p-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 h-11 rounded-xl font-semibold bg-[var(--maize)] text-[#2B2320] hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
