import { create } from 'zustand';
import { Role, Profile, Listing, B2BRFQ, RFQOffer, SyncOperation, AppNotification, Chat, ChatMessage, EscrowContract } from '../types';
import { Blockchain, generateKeypair, verifySignature } from '../utils/blockchain';
import * as idb from '../lib/idb';
import { supabase } from '../lib/supabase';
import { detectConflicts } from '../utils/crdt';

interface AppState {
  isOffline: boolean;
  setOfflineStatus: (status: boolean) => Promise<void>;
  userRole: Role | null;
  setUserRole: (role: Role | null) => void;
  currentUserId: string;
  setCurrentUserId: (id: string) => void;
  lowPerformanceMode: boolean;
  setLowPerformanceMode: (mode: boolean) => void;
  
  // Theme state
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Notifications state
  notifications: AppNotification[];
  addNotification: (title: string, description: string, type: AppNotification['type']) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Chats state
  chats: Chat[];
  sendChatMessage: (chatId: string, text: string, senderId: string) => void;
  createChat: (buyerId: string, farmerId: string, listingId?: string) => string;
  showChatHub: boolean;
  setShowChatHub: (val: boolean) => void;
  activeChatId: string | null;
  setActiveChatId: (val: string | null) => void;

  // Escrow state
  escrows: EscrowContract[];
  addEscrowContract: (escrow: Omit<EscrowContract, 'id' | 'timestamp'>) => void;
  releaseEscrow: (escrowId: string) => void;

  // Weekly weights state
  actualWeights: Record<string, number[]>;
  logWeightReading: (listingId: string, weekIndex: number, weightInGrams: number) => void;

  // In-chat dynamic triggers
  requestMpesaPayment: (chatId: string, amount: number) => void;

  // Auth Session State
  session: any | null;
  authError: string | null;
  signUp: (phone: string, fullName: string, county: string, role: Role) => Promise<boolean>;
  signIn: (phone: string) => Promise<boolean>;
  verifyOTP: (phone: string, code: string) => Promise<boolean>;
  signOut: () => Promise<void>;

  // Collections (In-memory DB representation)
  profiles: Profile[];
  listings: Listing[];
  rfqs: B2BRFQ[];
  offers: RFQOffer[];
  syncQueue: SyncOperation[];
  
  isHydrating: boolean;
  // Initial Hydration & Sync
  hydrateFromCache: () => Promise<void>;
  updateListing: (id: string, updates: Partial<Omit<Listing, 'id'>>) => Promise<void>;
  deleteListing: (id: string) => Promise<void>;
  
  // Cross-Tab Interconnectivity State
  activeCrossTabContext: {
    listingId?: string;
    farmerId?: string;
    rfqId?: string;
    escrowId?: string;
    fleetVehicleId?: string;
    aiPrompt?: string;
    aiAttachment?: string;
    mapLocation?: { latitude: number; longitude: number; title: string; subtitle?: string };
  } | null;
  setCrossTabContext: (context: Partial<{
    listingId?: string;
    farmerId?: string;
    rfqId?: string;
    escrowId?: string;
    fleetVehicleId?: string;
    aiPrompt?: string;
    aiAttachment?: string;
    mapLocation?: { latitude: number; longitude: number; title: string; subtitle?: string };
  }> | null) => void;
  clearCrossTabContext: () => void;
  checkoutListing: Listing | null;
  setCheckoutListing: (listing: Listing | null) => void;
  createEscrowOrderFromCheckout: (payload: {
    listing: Listing;
    quantity: number;
    totalAmount: number;
    depositAmount: number;
    buyerPhone: string;
    paymentMethod: 'mpesa' | 'crypto';
    deliveryCounty?: string;
  }) => EscrowContract;

  // Actions
  addListing: (listing: Omit<Listing, 'id' | 'created_at' | 'status'> & { status?: Listing['status'] }, imageBlob?: Blob) => Promise<string>;
  addRFQ: (rfq: Omit<B2BRFQ, 'id' | 'created_at'>) => Promise<string>;
  addOffer: (offer: Omit<RFQOffer, 'id' | 'created_at'>) => Promise<string>;
  acceptOffer: (offerId: string) => Promise<void>;
  reserveProjectUnits: (listingId: string, units: number, buyerId: string) => Promise<void>;
  payToActivateListing: (listingId: string, phoneNumber: string) => Promise<boolean>;
  clearCommissionBalance: (farmerId: string) => Promise<void>;
  toggleVerification: (farmerId: string) => void;
  syncPendingOperations: () => Promise<void>;
  blockchain: Blockchain;
  userPublicKey: string;
  pendingConflicts: any[];
  mineBlock: () => any;
  resolveConflicts: (resolutions: Record<string, 'local' | 'remote'>) => void;
  simulateConflictState: () => void;
}

// Utility function to generate collision-safe IDs
const generateUUID = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Check if real Supabase keys are configured
const isRealSupabase = () => {
  const url = import.meta.env.VITE_SUPABASE_URL || '';
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  return url && 
         !url.includes("placeholder") && 
         !url.includes("ckvszhsjhiqofwuchcmc") &&
         key && 
         !key.includes("placeholder-anon-key");
};

// Initial Mock Seed Data
const mockProfiles: Profile[] = [
  {
    id: 'farmer-1',
    full_name: 'Mama Beatrice',
    phone_number: '0712345678',
    county: 'Kiambu',
    role: 'farmer',
    verified_status: true,
    balance: -120, // KES 120 commission balance outstanding
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'farmer-2',
    full_name: 'David Kiprono',
    phone_number: '0722334455',
    county: 'Nakuru',
    role: 'farmer',
    verified_status: true,
    balance: 0,
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'buyer-1',
    full_name: 'John Kamau',
    phone_number: '0733556677',
    county: 'Nairobi',
    role: 'buyer',
    verified_status: true,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'b2b-1',
    full_name: 'Nairobi Serena Procurement',
    phone_number: '0744112233',
    county: 'Nairobi',
    role: 'b2b_buyer',
    verified_status: true,
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

const mockListings: Listing[] = [
  {
    id: 'list-1',
    farmer_id: 'farmer-1',
    title: '150 Broilers Batch (Sept 15)',
    description: 'Premium organic broilers, currently at 2 weeks. Vaccinated against Gumboro and Newcastle diseases. Forward sell order.',
    price: 600,
    unit: 'pcs',
    quantity: 150,
    listing_type: 'project',
    ready_date: '2026-09-15',
    deposit_percentage: 20,
    status: 'active',
    image_url: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    county: 'Kiambu',
    location_name: 'Thika Farm',
    latitude: -1.1500,
    longitude: 36.8500
  },
  {
    id: 'list-2',
    farmer_id: 'farmer-2',
    title: 'Flemish Giant Rabbit Litter (Oct 1 weaning)',
    description: 'Litter of 12 weaning in early October. Purebred, extremely healthy parent stock. Accepting pre-orders.',
    price: 1500,
    unit: 'pcs',
    quantity: 12,
    listing_type: 'project',
    ready_date: '2026-10-01',
    deposit_percentage: 10,
    status: 'active',
    image_url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    county: 'Nakuru',
    location_name: 'Lanet Farm',
    latitude: -0.2800,
    longitude: 36.0600
  },
  {
    id: 'list-3',
    farmer_id: 'farmer-1',
    title: 'Fresh Kienyeji Eggs (Tray of 30)',
    description: 'Fresh double-yolk eggs from free-range Kienyeji chicken. Gathered daily.',
    price: 450,
    unit: 'tray',
    quantity: 15,
    listing_type: 'standard',
    status: 'active',
    image_url: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    county: 'Kiambu',
    location_name: 'Limuru Poultry Yard',
    latitude: -1.2100,
    longitude: 36.6400
  }
];

const mockRFQs: B2BRFQ[] = [
  {
    id: 'rfq-1',
    buyer_id: 'b2b-1',
    product: 'Dressed Poultry (Broilers)',
    quantity: 100,
    unit: 'kg',
    frequency: 'weekly',
    max_price: 550,
    county: 'Nairobi',
    description: 'Nairobi Serena Hotel requests high-grade dressed chicken weekly. Must be certified and delivered on ice Tuesday mornings.',
    status: 'open',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'rfq-2',
    buyer_id: 'b2b-1',
    product: 'Rabbit Meat (Processed)',
    quantity: 30,
    unit: 'pcs',
    frequency: 'monthly',
    max_price: 1200,
    county: 'Nairobi',
    description: 'Looking for rabbit carcass weight of 1.2kg - 1.5kg for restaurant menu rotation.',
    status: 'open',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

const mockOffers: RFQOffer[] = [
  {
    id: 'offer-1',
    rfq_id: 'rfq-1',
    farmer_id: 'farmer-1',
    price_per_unit: 530,
    delivery_lead_days: 2,
    notes: 'Can supply up to 120kg weekly. Fully certified processing.',
    status: 'pending',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

export const useAppStore = create<AppState>((set, get) => ({
  isOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
  isHydrating: true,
  userRole: 'farmer', // default role
  currentUserId: 'farmer-1', // default active profile
  lowPerformanceMode: false,
  blockchain: new Blockchain(),
  userPublicKey: generateKeypair('farmer-1').publicKey,
  pendingConflicts: [],
  session: { user: { id: 'farmer-1', phone: '0712345678' } },
  authError: null,

  // Cross-Tab Context State
  activeCrossTabContext: null,
  setCrossTabContext: (context) => {
    if (!context) {
      set({ activeCrossTabContext: null });
      return;
    }
    set((state) => ({
      activeCrossTabContext: {
        ...(state.activeCrossTabContext || {}),
        ...context
      }
    }));
  },
  clearCrossTabContext: () => set({ activeCrossTabContext: null }),

  checkoutListing: null,
  setCheckoutListing: (listing) => set({ checkoutListing: listing }),

  createEscrowOrderFromCheckout: (payload) => {
    const escrowId = 'esc-' + generateUUID().substring(0, 8);
    const buyerId = get().currentUserId || 'buyer-1';
    const farmerId = payload.listing.farmer_id;

    const newEscrow: EscrowContract = {
      id: escrowId,
      title: `${payload.listing.title} (${payload.quantity} ${payload.listing.unit})`,
      totalAmount: payload.totalAmount,
      depositAmount: payload.depositAmount,
      farmerId: farmerId,
      buyerId: buyerId,
      readyDate: payload.listing.ready_date || 'Immediate Dispatch',
      status: 'locked',
      timestamp: Date.now()
    };

    // 1. Add Escrow Contract
    set((state) => ({
      escrows: [newEscrow, ...state.escrows],
      // 2. Decrement Listing inventory or mark as reserved
      listings: state.listings.map((l) => {
        if (l.id === payload.listing.id) {
          const remQty = Math.max(0, l.quantity - payload.quantity);
          return {
            ...l,
            quantity: remQty,
            status: remQty === 0 ? ('sold' as const) : l.status
          };
        }
        return l;
      })
    }));

    // 3. Create or find chat & send automated escrow confirmation message
    const chatId = get().createChat(buyerId, farmerId, payload.listing.id);
    const systemText = `🔒 ESCROW CONTRACT LOCKED: ${payload.quantity} ${payload.listing.unit} of "${payload.listing.title}" ordered. Total KES ${payload.totalAmount.toLocaleString()} (Deposit KES ${payload.depositAmount.toLocaleString()} held in ${payload.paymentMethod.toUpperCase()} Escrow). Ready for dispatch.`;
    get().sendChatMessage(chatId, systemText, buyerId);

    // 4. Send Notification
    get().addNotification(
      'Escrow Booking Confirmed',
      `Deposit of KES ${payload.depositAmount.toLocaleString()} secured for ${payload.listing.title}. Logistics dispatch initiated.`,
      'escrow'
    );

    // 5. Record on Blockchain ledger
    try {
      get().blockchain.addTransaction({
        id: generateUUID(),
        sender: buyerId,
        recipient: farmerId,
        amount: payload.depositAmount,
        unit: payload.paymentMethod === 'crypto' ? 'ALGO' : 'KES',
        timestamp: Date.now()
      });
      get().mineBlock();
    } catch (e) {
      console.warn('Blockchain log note:', e);
    }

    return newEscrow;
  },

  theme: (typeof localStorage !== 'undefined' ? localStorage.getItem('mavuno-theme') as 'light' | 'dark' : 'light') || 'light',
  notifications: [
    {
      id: 'notif-1',
      type: 'b2b',
      title: 'New B2B RFQ Offer Bid',
      description: 'David Kiprono submitted a weekly Broiler supply bid of KES 530/kg.',
      timestamp: '10 mins ago',
      read: false
    },
    {
      id: 'notif-2',
      type: 'escrow',
      title: 'Escrow Booking Locked',
      description: 'John Kamau deposited KES 3,000 for Flemish Giant Rabbit litter batch.',
      timestamp: '2 hours ago',
      read: false
    },
    {
      id: 'notif-3',
      type: 'sync',
      title: 'IndexedDB Data Synced',
      description: 'Offline database reconciled successfully with remote platform schema.',
      timestamp: 'Yesterday',
      read: true
    }
  ],
  chats: [
    {
      id: 'chat-1',
      buyer_id: 'buyer-1',
      farmer_id: 'farmer-1',
      listing_id: 'list-3',
      updated_at: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
      messages: [
        {
          id: 'msg-1',
          sender_id: 'buyer-1',
          text: 'Hello Mama Beatrice, are the eggs available for collection today?',
          created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
        },
        {
          id: 'msg-2',
          sender_id: 'farmer-1',
          text: 'Habari John! Yes, they are freshly gathered. You can come by the Kiambu hub anytime before 5 PM.',
          created_at: new Date(Date.now() - 1.5 * 3600 * 1000).toISOString()
        },
        {
          id: 'msg-3',
          sender_id: 'buyer-1',
          text: 'Perfect, I will send my rider to pick them up in an hour. Please package them in 30-egg trays.',
          created_at: new Date(Date.now() - 1 * 3600 * 1000).toISOString()
        }
      ]
    }
  ],

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    set({ theme: next });
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('mavuno-theme', next);
    }
  },

  addNotification: (title, description, type) => {
    const newNotif: AppNotification = {
      id: 'notif-' + generateUUID().substring(0, 8),
      type,
      title,
      description,
      timestamp: 'Just now',
      read: false
    };
    set((state) => ({ notifications: [newNotif, ...state.notifications] }));
  },

  markNotificationRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) => n.id === id ? { ...n, read: true } : n)
    }));
  },

  clearAllNotifications: () => {
    set({ notifications: [] });
  },

  sendChatMessage: (chatId, text, senderId) => {
    const newMessage: ChatMessage = {
      id: 'msg-' + generateUUID().substring(0, 8),
      sender_id: senderId,
      text,
      created_at: new Date().toISOString()
    };

    set((state) => {
      const chatIndex = state.chats.findIndex((c) => c.id === chatId);
      if (chatIndex === -1) return {};

      const updatedChats = [...state.chats];
      const chat = updatedChats[chatIndex];
      const updatedMessages = [...chat.messages, newMessage];

      updatedChats[chatIndex] = {
        ...chat,
        messages: updatedMessages,
        updated_at: new Date().toISOString()
      };

      // Trigger automatic simulation replies for premium feel
      setTimeout(() => {
        // Only trigger reply if the sender was the buyer, simulating the farmer replying, and vice versa
        const currentChat = get().chats.find(c => c.id === chatId);
        if (!currentChat) return;
        const lastMsg = currentChat.messages[currentChat.messages.length - 1];
        if (lastMsg.id !== newMessage.id) return; // another message was sent already

        const recipientProfile = get().profiles.find(p => p.id === (senderId === chat.buyer_id ? chat.farmer_id : chat.buyer_id));
        const senderName = recipientProfile?.full_name || 'System';

        const replies = [
          `Sawa, I have received the update. Let me coordinate the logistics at the hub.`,
          `Habari! Thanks for reaching out. Yes, the stock is healthy. When would you like to collect?`,
          `Nimekusikia. The M-Pesa escrow deposit has been locked. I will prepare the batch.`,
          `Great! Please let me know once your rider is on the way.`
        ];
        const randomReplyText = replies[Math.floor(Math.random() * replies.length)];

        const simMessage: ChatMessage = {
          id: 'msg-' + generateUUID().substring(0, 8),
          sender_id: recipientProfile?.id || 'farmer-1',
          text: `[Auto-Reply from ${senderName}]: ${randomReplyText}`,
          created_at: new Date().toISOString()
        };

        set((state) => {
          const innerChats = [...state.chats];
          const innerIndex = innerChats.findIndex((c) => c.id === chatId);
          if (innerIndex !== -1) {
            innerChats[innerIndex] = {
              ...innerChats[innerIndex],
              messages: [...innerChats[innerIndex].messages, simMessage],
              updated_at: new Date().toISOString()
            };
          }
          return { chats: innerChats };
        });

        get().addNotification(
          `Message from ${senderName}`,
          randomReplyText,
          'system'
        );
      }, 3000);

      return { chats: updatedChats };
    });
  },

  createChat: (buyerId, farmerId, listingId) => {
    const existing = get().chats.find(
      (c) => c.buyer_id === buyerId && c.farmer_id === farmerId && c.listing_id === listingId
    );
    if (existing) return existing.id;

    const newChatId = 'chat-' + generateUUID().substring(0, 8);
    const newChat: Chat = {
      id: newChatId,
      buyer_id: buyerId,
      farmer_id: farmerId,
      listing_id: listingId,
      updated_at: new Date().toISOString(),
      messages: [
        {
          id: 'msg-' + generateUUID().substring(0, 8),
          sender_id: 'system',
          text: 'Chat channel opened. You can now direct message each other to agree on collection hubs and price points.',
          created_at: new Date().toISOString()
        }
      ]
    };

    set((state) => ({ chats: [newChat, ...state.chats] }));
    return newChatId;
  },

  showChatHub: false,
  setShowChatHub: (val) => set({ showChatHub: val }),
  activeChatId: null,
  setActiveChatId: (val) => set({ activeChatId: val }),

  escrows: [
    {
      id: 'esc-001',
      title: 'Mama Beatrice Cobb 500 pre-order',
      totalAmount: 18000,
      depositAmount: 3600,
      farmerId: 'farmer-1',
      buyerId: 'buyer-1',
      readyDate: '2026-09-15',
      status: 'locked',
      timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000
    },
    {
      id: 'esc-002',
      title: 'David Kiprono Flemish Giant Litter',
      totalAmount: 6000,
      depositAmount: 600,
      farmerId: 'farmer-2',
      buyerId: 'buyer-1',
      readyDate: '2026-10-01',
      status: 'locked',
      timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000
    },
    {
      id: 'esc-003',
      title: 'Eggs Tray Batch delivery',
      totalAmount: 2250,
      depositAmount: 2250,
      farmerId: 'farmer-1',
      buyerId: 'buyer-1',
      readyDate: 'Immediate',
      status: 'released',
      timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000
    }
  ],

  addEscrowContract: (escrow) => {
    const newEscrow: EscrowContract = {
      ...escrow,
      id: 'esc-' + generateUUID().substring(0, 8),
      timestamp: Date.now()
    };
    set((state) => ({ escrows: [newEscrow, ...state.escrows] }));
  },

  releaseEscrow: (escrowId) => {
    set((state) => {
      const updatedEscrows = state.escrows.map(esc => {
        if (esc.id === escrowId) {
          const farmerProfile = state.profiles.find(p => p.id === esc.farmerId);
          if (farmerProfile) {
            state.profiles = state.profiles.map(p => {
              if (p.id === esc.farmerId) {
                return { ...p, balance: (p.balance || 0) + esc.depositAmount * 0.95 };
              }
              return p;
            });
          }
          return { ...esc, status: 'released' as const };
        }
        return esc;
      });
      return { escrows: updatedEscrows, profiles: [...state.profiles] };
    });
  },

  actualWeights: {
    'list-1': [42, 180, 480],
  },

  logWeightReading: (listingId, weekIndex, weightInGrams) => {
    set((state) => {
      const currentList = state.actualWeights[listingId] ? [...state.actualWeights[listingId]] : [];
      currentList[weekIndex] = weightInGrams;
      return {
        actualWeights: {
          ...state.actualWeights,
          [listingId]: currentList
        }
      };
    });
    
    const listing = get().listings.find(l => l.id === listingId);
    get().addNotification(
      `Weight logged: ${listing?.title || 'Batch'}`,
      `Week ${weekIndex} weight updated to ${weightInGrams}g. Target Cobb conversion tracking active.`,
      'system'
    );
  },

  requestMpesaPayment: (chatId, amount) => {
    const chat = get().chats.find(c => c.id === chatId);
    if (!chat) return;

    const farmerProfile = get().profiles.find(p => p.id === chat.farmer_id);
    const listing = get().listings.find(l => l.id === chat.listing_id);

    const farmerName = farmerProfile?.full_name || 'Farmer';
    const listingTitle = listing?.title || 'Produce Batch';

    const requestMsg: ChatMessage = {
      id: 'msg-' + generateUUID().substring(0, 8),
      sender_id: chat.farmer_id,
      text: `[M-PESA PAYMENT REQUEST]: KES ${amount} (20% Booking Deposit for "${listingTitle}"). Tap "Confirm Escrow" to secure.`,
      created_at: new Date().toISOString()
    };

    set((state) => {
      const chatIndex = state.chats.findIndex((c) => c.id === chatId);
      const updatedChats = [...state.chats];
      updatedChats[chatIndex] = {
        ...chat,
        messages: [...chat.messages, requestMsg],
        updated_at: new Date().toISOString()
      };
      return { chats: updatedChats };
    });

    get().addNotification(
      `Payment Requested: ${listingTitle}`,
      `${farmerName} has sent an M-Pesa escrow request for KES ${amount}. Check your Messages Hub.`,
      'escrow'
    );
  },

  profiles: mockProfiles,
  listings: mockListings,
  rfqs: mockRFQs,
  offers: mockOffers,
  syncQueue: [],

  setOfflineStatus: async (status) => {
    const wasOffline = get().isOffline;
    set({ isOffline: status });
    if (status && !wasOffline) {
      get().addNotification(
        'Offline Mode Activated',
        'Changes will be saved locally on this device until internet connection is restored.',
        'sync'
      );
    } else if (!status && wasOffline) {
      get().addNotification(
        'Online Connection Restored',
        'Re-synchronizing local transactions...',
        'sync'
      );
      // Toggled to Online, replay sync operations
      await get().syncPendingOperations();
    }
  },
  
  setUserRole: (role) => {
    set({ userRole: role });
    // Keep active simulated profile synced
    if (role === 'farmer') {
      set({ currentUserId: 'farmer-1' });
    } else if (role === 'b2b_buyer') {
      set({ currentUserId: 'b2b-1' });
    } else {
      set({ currentUserId: 'buyer-1' });
    }
  },

  setCurrentUserId: (id) => {
    const profile = get().profiles.find(p => p.id === id);
    if (profile) {
      set({ currentUserId: id, userRole: profile.role });
    }
  },
  
  setLowPerformanceMode: (mode) => set({ lowPerformanceMode: mode }),

  // OTP Authentication Implementation (Zero Cost Setup)
  signUp: async (phone, fullName, county, role) => {
    set({ authError: null });
    
    // Normalise Safaricom phone format: standardise 07... or +254... to 254...
    let cleanPhone = phone.trim().replace(/\s+/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '254' + cleanPhone.substring(1);
    } else if (cleanPhone.startsWith('+')) {
      cleanPhone = cleanPhone.substring(1);
    }

    if (isRealSupabase()) {
      try {
        // Sign up with Supabase using passwordless/OTP or credentials depending on settings
        // To support simple bootstrapped flow, we create user profile directly
        const tempPassword = 'UserPassword123!';
        const { data, error } = await supabase.auth.signUp({
          phone: cleanPhone,
          password: tempPassword,
          options: {
            data: {
              full_name: fullName,
              county,
              role
            }
          }
        });

        if (error) throw error;
        
        if (data.user) {
          const profileData: Profile = {
            id: data.user.id,
            full_name: fullName,
            phone_number: cleanPhone,
            county,
            role,
            verified_status: false,
            balance: 0,
            created_at: new Date().toISOString()
          };

          const { error: profileErr } = await supabase
            .from('profiles')
            .insert([profileData]);

          if (profileErr) throw profileErr;
          
          set((state) => ({
            profiles: [...state.profiles, profileData],
            session: { user: data.user },
            currentUserId: data.user.id,
            userRole: role
          }));
          return true;
        }
      } catch (err: any) {
        set({ authError: err.message || 'Registration failed' });
        return false;
      }
    }

    // Local / Offline / Sandbox Mode OTP simulation
    const simulatedUserId = 'user-' + generateUUID().substring(0, 8);
    const newProfile: Profile = {
      id: simulatedUserId,
      full_name: fullName,
      phone_number: cleanPhone,
      county,
      role,
      verified_status: false,
      balance: 0,
      created_at: new Date().toISOString()
    };

    set((state) => ({
      profiles: [...state.profiles, newProfile],
      currentUserId: simulatedUserId,
      userRole: role,
      session: {
        user: {
          id: simulatedUserId,
          phone: cleanPhone,
          user_metadata: {
            full_name: fullName,
            county,
            role
          }
        }
      }
    }));
    return true;
  },

  signIn: async (phone) => {
    set({ authError: null });
    let cleanPhone = phone.trim().replace(/\s+/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '254' + cleanPhone.substring(1);
    } else if (cleanPhone.startsWith('+')) {
      cleanPhone = cleanPhone.substring(1);
    }

    if (isRealSupabase()) {
      try {
        const { error } = await supabase.auth.signInWithOtp({
          phone: cleanPhone
        });
        if (error) throw error;
        return true;
      } catch (err: any) {
        set({ authError: err.message || 'OTP trigger failed' });
        return false;
      }
    }

    // Local simulation: trigger simulated SMS prompt (accepted immediately)
    console.log(`[SMS Network Mock] Sandbox OTP verification triggered for ${cleanPhone}`);
    return true;
  },

  verifyOTP: async (phone, code) => {
    set({ authError: null });
    let cleanPhone = phone.trim().replace(/\s+/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '254' + cleanPhone.substring(1);
    } else if (cleanPhone.startsWith('+')) {
      cleanPhone = cleanPhone.substring(1);
    }

    if (isRealSupabase()) {
      try {
        const { data, error } = await supabase.auth.verifyOtp({
          phone: cleanPhone,
          token: code,
          type: 'sms'
        });
        if (error) throw error;

        if (data.user) {
          // Fetch user profile info
          const { data: profile, error: pErr } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          if (pErr) throw pErr;
          
          set({
            session: data,
            currentUserId: data.user.id,
            userRole: profile.role
          });
          return true;
        }
      } catch (err: any) {
        set({ authError: err.message || 'Incorrect verification token' });
        return false;
      }
    }

    // Local sandbox simulation: allow any 6-digit code or "123456"
    const matchedProfile = get().profiles.find(p => p.phone_number === cleanPhone);
    if (matchedProfile) {
      set({
        currentUserId: matchedProfile.id,
        userRole: matchedProfile.role,
        session: {
          user: {
            id: matchedProfile.id,
            phone: cleanPhone,
            user_metadata: {
              full_name: matchedProfile.full_name,
              county: matchedProfile.county,
              role: matchedProfile.role
            }
          }
        }
      });
      return true;
    } else {
      set({ authError: 'No profile found for this phone number. Please Register.' });
      return false;
    }
  },

  signOut: async () => {
    if (isRealSupabase()) {
      await supabase.auth.signOut();
    }
    set({
      session: null,
      currentUserId: 'buyer-1',
      userRole: 'buyer'
    });
  },

  hydrateFromCache: async () => {
    set({ isHydrating: true });
    try {
      await idb.initDB();
      const cachedListings = await idb.getCachedListings();
      const cachedRFQs = await idb.getCachedRFQs();
      const cachedOffers = await idb.getCachedOffers();
      const queue = await idb.getSyncQueue();

      // If we have cached listings, merge with mock seed data
      if (cachedListings && cachedListings.length > 0) {
        const allListings = [...cachedListings, ...mockListings.filter(m => !cachedListings.find(c => c.id === m.id))];
        set({ listings: allListings });
      } else {
        await idb.cacheListings(mockListings);
      }

      if (cachedRFQs && cachedRFQs.length > 0) {
        const allRFQs = [...cachedRFQs, ...mockRFQs.filter(m => !cachedRFQs.find(c => c.id === m.id))];
        set({ rfqs: allRFQs });
      } else {
        await idb.cacheRFQs(mockRFQs);
      }

      if (cachedOffers && cachedOffers.length > 0) {
        const allOffers = [...cachedOffers, ...mockOffers.filter(m => !cachedOffers.find(c => c.id === m.id))];
        set({ offers: allOffers });
      } else {
        await idb.cacheOffers(mockOffers);
      }

      set({ syncQueue: queue });
      
      // Fetch initial data from Supabase if online
      if (isRealSupabase() && !get().isOffline) {
        try {
          const { data: remoteListings } = await supabase.from('listings').select('*');
          if (remoteListings && remoteListings.length > 0) {
            const conflicts = detectConflicts(get().listings, remoteListings, get().currentUserId, 'supabase');
            if (conflicts.length > 0) {
              set({ pendingConflicts: conflicts });
            } else {
              set({ listings: remoteListings });
              await idb.cacheListings(remoteListings);
            }
          }
        } catch (supaErr) {
          console.warn("Supabase fetch fallback to local seed data:", supaErr);
        }
      }
    } catch (e) {
      console.warn("IndexedDB hydration warning (likely ssr/no-db environment):", e);
    } finally {
      set({ isHydrating: false });
    }
  },

  updateListing: async (id, updates) => {
    set((state) => ({
      listings: state.listings.map((l) =>
        l.id === id
          ? {
              ...l,
              ...updates,
              version: (l.version || 1) + 1,
              updated_at: new Date().toISOString(),
            }
          : l
      ),
    }));

    const updatedListings = get().listings;
    await idb.cacheListings(updatedListings);

    const listing = updatedListings.find((l) => l.id === id);
    if (!listing) return;

    if (get().isOffline) {
      const op: SyncOperation = {
        id: generateUUID(),
        entity_id: id,
        operation: 'update',
        entity_type: 'listings',
        payload: { ...updates, version: listing.version, updated_at: listing.updated_at },
        timestamp: new Date().toISOString(),
        retryCount: 0,
      };
      await idb.addToSyncQueue(op);
      set({ syncQueue: await idb.getSyncQueue() });
    } else {
      if (isRealSupabase()) {
        try {
          const { error } = await supabase
            .from('listings')
            .update({ ...updates, version: listing.version, updated_at: listing.updated_at })
            .eq('id', id);
          if (error) throw error;
        } catch (err) {
          console.warn("Supabase update failed, queuing operation", err);
          const op: SyncOperation = {
            id: generateUUID(),
            entity_id: id,
            operation: 'update',
            entity_type: 'listings',
            payload: { ...updates, version: listing.version, updated_at: listing.updated_at },
            timestamp: new Date().toISOString(),
            retryCount: 0,
          };
          await idb.addToSyncQueue(op);
          set({ syncQueue: await idb.getSyncQueue() });
        }
      }
    }
  },

  deleteListing: async (id) => {
    set((state) => ({
      listings: state.listings.filter((l) => l.id !== id),
    }));

    const updatedListings = get().listings;
    await idb.cacheListings(updatedListings);

    if (get().isOffline) {
      const op: SyncOperation = {
        id: generateUUID(),
        entity_id: id,
        operation: 'delete',
        entity_type: 'listings',
        payload: null,
        timestamp: new Date().toISOString(),
        retryCount: 0,
      };
      await idb.addToSyncQueue(op);
      set({ syncQueue: await idb.getSyncQueue() });
    } else {
      if (isRealSupabase()) {
        try {
          const { error } = await supabase.from('listings').delete().eq('id', id);
          if (error) throw error;
        } catch (err) {
          console.warn("Supabase delete failed, queuing operation", err);
          const op: SyncOperation = {
            id: generateUUID(),
            entity_id: id,
            operation: 'delete',
            entity_type: 'listings',
            payload: null,
            timestamp: new Date().toISOString(),
            retryCount: 0,
          };
          await idb.addToSyncQueue(op);
          set({ syncQueue: await idb.getSyncQueue() });
        }
      }
    }
  },

  addListing: async (listingData, imageBlob) => {
    const tempId = generateUUID();
    let image_url = listingData.image_url;

    // Supabase bucket upload if online and blob is provided
    if (isRealSupabase() && imageBlob && !get().isOffline) {
      try {
        const filePath = `${get().currentUserId}/${tempId}.webp`;
        const { error: uploadError } = await supabase.storage
          .from('listings')
          .upload(filePath, imageBlob, {
            contentType: 'image/webp',
            upsert: true
          });

        if (uploadError) throw uploadError;

        const { data: publicUrl } = supabase.storage
          .from('listings')
          .getPublicUrl(filePath);

        image_url = publicUrl.publicUrl;
      } catch (err) {
        console.error("Storage upload failed, fallback to payload base64:", err);
      }
    }

    const newListing: Listing = {
      ...listingData,
      id: tempId,
      image_url,
      status: listingData.status || (get().isOffline ? 'pending_payment' : 'active'),
      created_at: new Date().toISOString()
    };

    // Optimistic UI update
    set((state) => ({
      listings: [newListing, ...state.listings]
    }));

    if (get().isOffline || !isRealSupabase()) {
      const syncOp: SyncOperation = {
        id: `sync-${generateUUID().substring(0, 8)}`,
        entity_id: tempId,
        operation: 'create',
        entity_type: 'listings',
        payload: newListing,
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      
      set((state) => ({ syncQueue: [...state.syncQueue, syncOp] }));
      try {
        await idb.addToSyncQueue(syncOp);
        await idb.cacheListings(get().listings);
        if (get().isOffline) {
          get().addNotification(
            'Listing Saved Locally',
            'You are offline. Your listing has been cached and will sync automatically when network returns.',
            'sync'
          );
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Direct sync to Supabase
      try {
        const { error } = await supabase.from('listings').insert([newListing]);
        if (error) throw error;
        await idb.cacheListings(get().listings);
      } catch (e) {
        console.error("Supabase direct insert error, queuing instead:", e);
        const syncOp: SyncOperation = {
          id: `sync-${generateUUID().substring(0, 8)}`,
          entity_id: tempId,
          operation: 'create',
          entity_type: 'listings',
          payload: newListing,
          timestamp: new Date().toISOString(),
          retryCount: 0
        };
        set((state) => ({ syncQueue: [...state.syncQueue, syncOp] }));
        await idb.addToSyncQueue(syncOp);
        get().addNotification(
          'Listing Saved Locally',
          'Network request failed. Your listing has been queued for synchronization.',
          'sync'
        );
      }
    }

    return tempId;
  },

  addRFQ: async (rfqData) => {
    const tempId = generateUUID();
    const newRFQ: B2BRFQ = {
      ...rfqData,
      id: tempId,
      status: 'open',
      created_at: new Date().toISOString()
    };

    set((state) => ({
      rfqs: [newRFQ, ...state.rfqs]
    }));

    if (get().isOffline || !isRealSupabase()) {
      const syncOp: SyncOperation = {
        id: `sync-${generateUUID().substring(0, 8)}`,
        entity_id: tempId,
        operation: 'create',
        entity_type: 'rfqs',
        payload: newRFQ,
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      set((state) => ({ syncQueue: [...state.syncQueue, syncOp] }));
      try {
        await idb.addToSyncQueue(syncOp);
        await idb.cacheRFQs(get().rfqs);
        if (get().isOffline) {
          get().addNotification(
            'RFQ Saved Locally',
            'You are offline. Your B2B RFQ has been cached and will sync automatically when network returns.',
            'sync'
          );
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        const { error } = await supabase.from('rfqs').insert([newRFQ]);
        if (error) throw error;
        await idb.cacheRFQs(get().rfqs);
      } catch (e) {
        console.error(e);
        const syncOp: SyncOperation = {
          id: `sync-${generateUUID().substring(0, 8)}`,
          entity_id: tempId,
          operation: 'create',
          entity_type: 'rfqs',
          payload: newRFQ,
          timestamp: new Date().toISOString(),
          retryCount: 0
        };
        set((state) => ({ syncQueue: [...state.syncQueue, syncOp] }));
        await idb.addToSyncQueue(syncOp);
        get().addNotification(
          'RFQ Saved Locally',
          'Network request failed. Your B2B RFQ has been queued for synchronization.',
          'sync'
        );
      }
    }

    return tempId;
  },

  addOffer: async (offerData) => {
    const tempId = generateUUID();
    const newOffer: RFQOffer = {
      ...offerData,
      id: tempId,
      status: 'pending',
      created_at: new Date().toISOString()
    };

    set((state) => ({
      offers: [newOffer, ...state.offers]
    }));

    if (get().isOffline || !isRealSupabase()) {
      const syncOp: SyncOperation = {
        id: `sync-${generateUUID().substring(0, 8)}`,
        entity_id: tempId,
        operation: 'create',
        entity_type: 'offers',
        payload: newOffer,
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      set((state) => ({ syncQueue: [...state.syncQueue, syncOp] }));
      try {
        await idb.addToSyncQueue(syncOp);
        await idb.cacheOffers(get().offers);
        if (get().isOffline) {
          get().addNotification(
            'Bid Offer Saved Locally',
            'You are offline. Your bid offer has been cached and will sync automatically when network returns.',
            'sync'
          );
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        const { error } = await supabase.from('rfq_offers').insert([newOffer]);
        if (error) throw error;
        await idb.cacheOffers(get().offers);
      } catch (e) {
        console.error(e);
        const syncOp: SyncOperation = {
          id: `sync-${generateUUID().substring(0, 8)}`,
          entity_id: tempId,
          operation: 'create',
          entity_type: 'offers',
          payload: newOffer,
          timestamp: new Date().toISOString(),
          retryCount: 0
        };
        set((state) => ({ syncQueue: [...state.syncQueue, syncOp] }));
        await idb.addToSyncQueue(syncOp);
        get().addNotification(
          'Bid Offer Saved Locally',
          'Network request failed. Your bid offer has been queued for synchronization.',
          'sync'
        );
      }
    }

    return tempId;
  },

  acceptOffer: async (offerId) => {
    set((state) => {
      const targetOffer = state.offers.find(o => o.id === offerId);
      if (!targetOffer) return {};

      const updatedOffers = state.offers.map(o => {
        if (o.id === offerId) return { ...o, status: 'accepted' as const };
        if (o.rfq_id === targetOffer.rfq_id) return { ...o, status: 'declined' as const };
        return o;
      });

      const updatedRFQs = state.rfqs.map(r => {
        if (r.id === targetOffer.rfq_id) return { ...r, status: 'closed' as const };
        return r;
      });

      idb.cacheOffers(updatedOffers).catch(console.error);
      idb.cacheRFQs(updatedRFQs).catch(console.error);

      if (isRealSupabase() && !get().isOffline) {
        supabase.from('rfq_offers').update({ status: 'accepted' }).eq('id', offerId).then(({ error }) => { if (error) console.error(error); });
        supabase.from('rfq_offers').update({ status: 'declined' }).eq('rfq_id', targetOffer.rfq_id).neq('id', offerId).then(({ error }) => { if (error) console.error(error); });
        supabase.from('rfqs').update({ status: 'closed' }).eq('id', targetOffer.rfq_id).then(({ error }) => { if (error) console.error(error); });
      }

      return {
        offers: updatedOffers,
        rfqs: updatedRFQs
      };
    });
  },

  reserveProjectUnits: async (listingId, units, buyerId) => {
    const listing = get().listings.find(l => l.id === listingId);
    if (!listing || listing.listing_type !== 'project') return;

    const available = listing.quantity;
    if (available < units) return;

    if (isRealSupabase() && !get().isOffline) {
      try {
        // Call atomic unit decrement transaction inside Supabase
        const { error } = await supabase.rpc('reserve_project_units_atomic', {
          p_listing_id: listingId,
          p_units: units,
          p_buyer_id: buyerId,
          p_commission_rate: 0.05
        });
        
        if (error) throw error;
      } catch (err) {
        console.error("Atomic Supabase reserve failed, fallback to local transactional logic:", err);
      }
    }

    // Local state fallback / client sync
    set((state) => {
      const updatedListings = state.listings.map(l => {
        if (l.id === listingId) {
          const newQty = l.quantity - units;
          return {
            ...l,
            quantity: newQty,
            status: newQty === 0 ? 'sold' as const : l.status
          };
        }
        return l;
      });

      const commissionFee = Math.round(listing.price * units * (listing.deposit_percentage || 20) / 100 * 0.05);
      const updatedProfiles = state.profiles.map(p => {
        if (p.id === listing.farmer_id) {
          return {
            ...p,
            balance: (p.balance || 0) - commissionFee
          };
        }
        return p;
      });

      idb.cacheListings(updatedListings).catch(console.error);

      // Queue Cryptographic Escrow Transaction into local PoW Blockchain
      const depositVal = Math.round(listing.price * units * (listing.deposit_percentage || 20) / 100);
      const newTx = {
        id: 'tx-' + generateUUID().substring(0, 8),
        sender: buyerId,
        recipient: listing.farmer_id,
        amount: depositVal,
        unit: 'KES',
        timestamp: Date.now()
      };
      const chain = get().blockchain;
      chain.addTransaction(newTx);

      return {
        listings: updatedListings,
        profiles: updatedProfiles,
        blockchain: Object.assign(Object.create(Object.getPrototypeOf(chain)), chain)
      };
    });
  },

  payToActivateListing: async (listingId, phoneNumber) => {
    // Normalise Safaricom phone format: standardise 07... or +254... to 254...
    let cleanPhone = phoneNumber.trim().replace(/\s+/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '254' + cleanPhone.substring(1);
    } else if (cleanPhone.startsWith('+')) {
      cleanPhone = cleanPhone.substring(1);
    }

    if (!get().isOffline) {
      try {
        const listing = get().listings.find(l => l.id === listingId);
        const amount = listing?.listing_type === 'project' ? 50 : 30;
        
        console.log(`[Proxy Call] Sending STK Push request for listing ${listingId}`);
        const response = await fetch('/api/payments/stk-push', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Basic ' + btoa('mavuno:secure')
          },
          body: JSON.stringify({
            phone_number: cleanPhone,
            amount,
            external_reference: listingId
          })
        });

        if (!response.ok) {
          throw new Error(`STK Push API proxy responded with code: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`[PayHero STK Proxy Success] Payload:`, data);
      } catch (err) {
        console.warn("PayHero API integration proxy issue. Falling back to visual simulation:", err);
      }
    }

    // Local simulation execution path (ensures frictionless operation out-of-the-box)
    return new Promise((resolve) => {
      setTimeout(() => {
        set((state) => {
          const updatedListings = state.listings.map(l => {
            if (l.id === listingId) {
              return { ...l, status: 'active' as const };
            }
            return l;
          });
          
          idb.cacheListings(updatedListings).catch(console.error);
          return { listings: updatedListings };
        });
        resolve(true);
      }, 1500);
    });
  },

  clearCommissionBalance: async (farmerId) => {
    const profile = get().profiles.find(p => p.id === farmerId);
    const amount = Math.abs(profile?.balance || 0);

    if (profile && amount > 0 && !get().isOffline) {
      try {
        let cleanPhone = profile.phone_number;
        if (cleanPhone.startsWith('0')) {
          cleanPhone = '254' + cleanPhone.substring(1);
        }

        console.log(`[Proxy Call] Settle balance STK push to ${cleanPhone} for KES ${amount}`);
        await fetch('/api/payments/stk-push', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Basic ' + btoa('mavuno:secure')
          },
          body: JSON.stringify({
            phone_number: cleanPhone,
            amount,
            external_reference: `settle-${farmerId}`
          })
        });
      } catch (err) {
        console.warn("PayHero API balance clearing proxy failed, running visual simulation:", err);
      }
    }

    set((state) => {
      const updatedProfiles = state.profiles.map(p => {
        if (p.id === farmerId) {
          return { ...p, balance: 0 };
        }
        return p;
      });
      return { profiles: updatedProfiles };
    });
  },

  toggleVerification: (farmerId) => {
    set((state) => {
      const updatedProfiles = state.profiles.map(p => {
        if (p.id === farmerId) {
          return { ...p, verified_status: !p.verified_status };
        }
        return p;
      });
      
      if (isRealSupabase() && !get().isOffline) {
        const farmer = updatedProfiles.find(p => p.id === farmerId);
        if (farmer) {
          supabase.from('profiles').update({ verified_status: farmer.verified_status }).eq('id', farmerId).then(({ error }) => { if (error) console.error(error); });
        }
      }

      return { profiles: updatedProfiles };
    });
  },

  syncPendingOperations: async () => {
    const queue = await idb.getSyncQueue();
    if (queue.length === 0) {
      if (isRealSupabase() && !get().isOffline) {
        try {
          const { data: remoteListings } = await supabase.from('listings').select('*');
          if (remoteListings && remoteListings.length > 0) {
            const conflicts = detectConflicts(get().listings, remoteListings, get().currentUserId, 'supabase');
            if (conflicts.length > 0) {
              set({ pendingConflicts: conflicts });
            }
          }
        } catch (conflictErr) {
          console.error("Post-sync conflict check failed", conflictErr);
        }
      }
      return;
    }

    console.log(`Replaying ${queue.length} offline operations to database...`);
    
    // Process queue with error handling and retry increment limits
    for (const op of queue) {
      try {
        if (isRealSupabase() && !get().isOffline) {
          // Handle remote database updates
          const tableName = op.entity_type === 'listings' ? 'listings' : op.entity_type === 'rfqs' ? 'rfqs' : 'rfq_offers';
          if (op.operation === 'create') {
            const { error } = await supabase.from(tableName).insert([op.payload]);
            if (error) throw error;
          } else if (op.operation === 'update') {
            const { error } = await supabase.from(tableName).update(op.payload).eq('id', op.entity_id);
            if (error) throw error;
          } else if (op.operation === 'delete') {
            const { error } = await supabase.from(tableName).delete().eq('id', op.entity_id);
            if (error) throw error;
          }
        }
        
        // Reconcile and save local mock database state
        set((state) => {
          if (op.operation === 'create') {
            if (op.entity_type === 'listings') {
              const exists = state.listings.find(l => l.id === op.entity_id);
              if (exists) {
                return {
                  listings: state.listings.map(l => l.id === op.entity_id ? { ...l, ...op.payload } : l)
                };
              }
              return { listings: [op.payload, ...state.listings] };
            }
            if (op.entity_type === 'rfqs') {
              const exists = state.rfqs.find(r => r.id === op.entity_id);
              if (exists) return {};
              return { rfqs: [op.payload, ...state.rfqs] };
            }
            if (op.entity_type === 'offers') {
              const exists = state.offers.find(o => o.id === op.entity_id);
              if (exists) return {};
              return { offers: [op.payload, ...state.offers] };
            }
          } else if (op.operation === 'update') {
            if (op.entity_type === 'listings') {
              return { listings: state.listings.map(l => l.id === op.entity_id ? { ...l, ...op.payload } : l) };
            }
            if (op.entity_type === 'rfqs') {
              return { rfqs: state.rfqs.map(r => r.id === op.entity_id ? { ...r, ...op.payload } : r) };
            }
            if (op.entity_type === 'offers') {
              return { offers: state.offers.map(o => o.id === op.entity_id ? { ...o, ...op.payload } : o) };
            }
          } else if (op.operation === 'delete') {
            if (op.entity_type === 'listings') {
              return { listings: state.listings.filter(l => l.id !== op.entity_id) };
            }
            if (op.entity_type === 'rfqs') {
              return { rfqs: state.rfqs.filter(r => r.id !== op.entity_id) };
            }
            if (op.entity_type === 'offers') {
              return { offers: state.offers.filter(o => o.id !== op.entity_id) };
            }
          }
          return {};
        });

        // Clean sync queue
        await idb.removeFromSyncQueue(op.id);
      } catch (err) {
        console.error(`Sync failed for operation ${op.id}:`, err);
        // Increment retryCount inside IndexedDB queue
        op.retryCount += 1;
        if (op.retryCount > 5) {
          // Drop if excessive retries to avoid blocking sync
          console.warn(`Dropping sync operation ${op.id} due to excessive errors.`);
          await idb.removeFromSyncQueue(op.id);
        } else {
          await idb.addToSyncQueue(op);
        }
      }
    }

    // Refresh caches
    await idb.cacheListings(get().listings);
    await idb.cacheRFQs(get().rfqs);
    await idb.cacheOffers(get().offers);

    // Rehydrate state
    const currentQueue = await idb.getSyncQueue();
    set({ syncQueue: currentQueue });

    const processedCount = queue.length - currentQueue.length;
    if (processedCount > 0) {
      get().addNotification(
        'Database Synchronized',
        `${processedCount} offline operation(s) reconciled successfully with the remote platform schema.`,
        'sync'
      );
    }

    // Conflict detection post-sync
    if (isRealSupabase() && !get().isOffline) {
      try {
        const { data: remoteListings } = await supabase.from('listings').select('*');
        if (remoteListings && remoteListings.length > 0) {
          const conflicts = detectConflicts(get().listings, remoteListings, get().currentUserId, 'supabase');
          if (conflicts.length > 0) {
            set({ pendingConflicts: conflicts });
          }
        }
      } catch (conflictErr) {
        console.error("Post-sync conflict check failed", conflictErr);
      }
    }
  },

  mineBlock: () => {
    set((state) => {
      const chain = state.blockchain;
      const minerAddress = state.userPublicKey;
      chain.minePendingTransactions(minerAddress);
      const newBlockchain = Object.assign(Object.create(Object.getPrototypeOf(chain)), chain);
      return { blockchain: newBlockchain };
    });
  },

  resolveConflicts: (resolutions) => {
    set((state) => {
      const updatedListings = state.listings.map((listing) => {
        let updatedListing = { ...listing };
        let hasChanged = false;
        state.pendingConflicts.forEach((conflict) => {
          if (conflict.id === listing.id) {
            const key = `${conflict.id}-${conflict.field}`;
            const choice = resolutions[key];
            const finalVal = choice === 'local' ? conflict.local.value : conflict.remote.value;
            if (updatedListing[conflict.field as keyof Listing] !== finalVal) {
              updatedListing = {
                ...updatedListing,
                [conflict.field]: finalVal
              };
              hasChanged = true;
            }
          }
        });

        if (hasChanged) {
          updatedListing.version = (updatedListing.version || 1) + 1;
          updatedListing.updated_at = new Date().toISOString();
          
          if (isRealSupabase() && !get().isOffline) {
            supabase
              .from('listings')
              .update(updatedListing)
              .eq('id', listing.id)
              .then(({ error }) => {
                if (error) console.error("Conflict remote write error:", error);
              });
          }
        }
        return updatedListing;
      });

      idb.cacheListings(updatedListings).catch(console.error);

      return {
        listings: updatedListings,
        pendingConflicts: []
      };
    });
  },

  simulateConflictState: () => {
    set((state) => {
      const targetListing = state.listings[0];
      if (!targetListing) return {};

      const mockConflict = {
        id: targetListing.id,
        field: 'price',
        local: {
          value: targetListing.price * 0.9,
          timestamp: Date.now() - 5000,
          clock: { browser: 2 }
        },
        remote: {
          value: targetListing.price * 1.1,
          timestamp: Date.now() - 10000,
          clock: { server: 1 }
        }
      };

      return {
        pendingConflicts: [mockConflict]
      };
    });
  }
}));

// Setup window listener inside store
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    useAppStore.getState().setOfflineStatus(false).catch(console.error);
  });
  window.addEventListener('offline', () => {
    useAppStore.getState().setOfflineStatus(true).catch(console.error);
  });
  (window as any).useAppStore = useAppStore;
  (window as any).verifySignature = verifySignature;
}
