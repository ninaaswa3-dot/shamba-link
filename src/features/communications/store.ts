import { create } from 'zustand';
import { ChatChannel, ChatMessage, TradeQuote } from './types';

const DEFAULT_INITIAL_CHANNELS: ChatChannel[] = [
  {
    id: 'chan_general',
    name: '🌱 General Farmers Forum',
    type: 'chat',
    description: 'Community chat for all registered farmers & buyers across Kenya',
    isPrivate: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'chan_b2b',
    name: '🏢 B2B Wholesale Trade',
    type: 'chat',
    description: 'Bulk procurement, container quotes, and RFQ negotiations',
    isPrivate: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'chan_agronomy',
    name: '🔬 AI Agronomy Q&A',
    type: 'chat',
    description: 'Discuss soil health, pest management, and crop disease diagnosis',
    isPrivate: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'chan_alerts',
    name: '📢 Market Price & Harvest Alerts',
    type: 'announcement',
    description: 'Real-time county market prices and fresh harvest notifications',
    isPrivate: false,
    createdAt: new Date().toISOString()
  }
];

const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  chan_general: [
    {
      id: 'm1',
      channelId: 'chan_general',
      senderId: 'user_kamau',
      senderName: 'Kamau Njuguna (Kiambu Produce)',
      senderRole: 'farmer',
      content: 'Hujambo farmers! Just harvested 50 bags of Grade-A Red Hass Avocados in Kiambu County. Anyone looking for wholesale pickup today?',
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
      reactions: { '🌱': ['user_123'], '👍': ['user_456'] }
    },
    {
      id: 'm2',
      channelId: 'chan_general',
      senderId: 'user_wairimu',
      senderName: 'Wairimu Agro-Hub',
      senderRole: 'b2b_buyer',
      content: 'Habari Kamau! What is your price per kg for bulk pickup of 20 bags?',
      timestamp: new Date(Date.now() - 3600000 * 3).toISOString()
    }
  ],
  chan_b2b: [
    {
      id: 'm3',
      channelId: 'chan_b2b',
      senderId: 'user_nairobi_hotel',
      senderName: 'Nairobi Grand Hotel (Procurement)',
      senderRole: 'b2b_buyer',
      content: 'Looking for a verified supplier of 500kg organic sweet potatoes weekly. Must have M-Pesa escrow safeguard enabled.',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
    }
  ],
  chan_agronomy: [
    {
      id: 'm4',
      channelId: 'chan_agronomy',
      senderId: 'system_ai',
      senderName: 'AI Agronomist Bot 🤖',
      senderRole: 'admin',
      content: 'Tip of the Day: High humidity in Nakuru & Uasin Gishu counties increases blight risk on tomatoes. Ensure adequate crop spacing and apply copper-based organic fungicides if early spots appear.',
      timestamp: new Date(Date.now() - 3600000 * 6).toISOString()
    }
  ],
  chan_alerts: [
    {
      id: 'm5',
      channelId: 'chan_alerts',
      senderId: 'system_alerts',
      senderName: 'ShambaLink Market Watch 📊',
      senderRole: 'admin',
      content: 'County Price Alert: Wholesale Onion prices in Wakulima Market Nairobi have reached KES 140/kg due to high demand.',
      timestamp: new Date(Date.now() - 3600000 * 12).toISOString()
    }
  ]
};

interface CommunicationsState {
  channels: ChatChannel[];
  messages: Record<string, ChatMessage[]>;
  activeChannelId: string;
  isLoading: boolean;
  
  // Actions
  setChannels: (channels: ChatChannel[]) => void;
  setMessages: (channelId: string, messages: ChatMessage[]) => void;
  setActiveChannel: (channelId: string) => void;
  addOptimisticMessage: (channelId: string, message: ChatMessage) => void;
  toggleReaction: (channelId: string, messageId: string, emoji: string, userId: string) => void;
  updateMessage: (channelId: string, messageId: string, updates: Partial<ChatMessage>) => void;
  removeMessage: (channelId: string, messageId: string) => void;
  addChannel: (channel: ChatChannel) => void;
  updateTradeQuoteStatus: (channelId: string, messageId: string, status: TradeQuote['status']) => void;
}

export const useCommunicationsStore = create<CommunicationsState>((set) => ({
  channels: DEFAULT_INITIAL_CHANNELS,
  messages: INITIAL_MESSAGES,
  activeChannelId: 'chan_general',
  isLoading: false,

  setChannels: (channels) => set((state) => {
    // Merge fetched channels with default channels to prevent empty UI
    const existingIds = new Set(channels.map(c => c.id));
    const merged = [...channels];
    for (const def of DEFAULT_INITIAL_CHANNELS) {
      if (!existingIds.has(def.id)) {
        merged.push(def);
      }
    }
    return { channels: merged };
  }),
  
  setMessages: (channelId, msgs) => set((state) => ({
    messages: {
      ...state.messages,
      [channelId]: msgs.length > 0 ? msgs : (state.messages[channelId] || [])
    }
  })),

  setActiveChannel: (channelId) => set({ activeChannelId: channelId }),

  addOptimisticMessage: (channelId, message) => set((state) => {
    const existing = state.messages[channelId] || [];
    if (existing.some(m => m.id === message.id)) return state;
    
    return {
      messages: {
        ...state.messages,
        [channelId]: [...existing, message]
      }
    };
  }),

  toggleReaction: (channelId, messageId, emoji, userId) => set((state) => {
    const existing = state.messages[channelId] || [];
    const updated = existing.map(m => {
      if (m.id !== messageId) return m;
      const reactions = { ...(m.reactions || {}) };
      const userList = reactions[emoji] || [];
      if (userList.includes(userId)) {
        reactions[emoji] = userList.filter(id => id !== userId);
        if (reactions[emoji].length === 0) delete reactions[emoji];
      } else {
        reactions[emoji] = [...userList, userId];
      }
      return { ...m, reactions };
    });

    return {
      messages: {
        ...state.messages,
        [channelId]: updated
      }
    };
  }),

  updateTradeQuoteStatus: (channelId, messageId, status) => set((state) => {
    const existing = state.messages[channelId] || [];
    const updated = existing.map(m => {
      if (m.id !== messageId || !m.tradeQuote) return m;
      return {
        ...m,
        tradeQuote: {
          ...m.tradeQuote,
          status
        }
      };
    });

    return {
      messages: {
        ...state.messages,
        [channelId]: updated
      }
    };
  }),

  updateMessage: (channelId, messageId, updates) => set((state) => {
    const existing = state.messages[channelId] || [];
    return {
      messages: {
        ...state.messages,
        [channelId]: existing.map(m => m.id === messageId ? { ...m, ...updates } : m)
      }
    };
  }),

  removeMessage: (channelId, messageId) => set((state) => {
    const existing = state.messages[channelId] || [];
    return {
      messages: {
        ...state.messages,
        [channelId]: existing.filter(m => m.id !== messageId)
      }
    };
  }),
  
  addChannel: (channel) => set((state) => {
    if (state.channels.some(c => c.id === channel.id)) return state;
    return {
      channels: [channel, ...state.channels],
      activeChannelId: channel.id
    };
  })
}));
