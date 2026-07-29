export interface TradeQuote {
  id: string;
  produceTitle: string;
  pricePerUnit: number;
  unit: string;
  totalQuantity: number;
  depositPercentage: number;
  totalAmount: number;
  depositRequired: number;
  status: 'pending' | 'accepted' | 'declined' | 'escrow_locked';
  listingId?: string;
  farmerName: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  type: 'announcement' | 'chat' | 'dm' | 'video_room';
  description?: string;
  isPrivate?: boolean;
  participants?: string[]; // User IDs for 1-on-1 DMs or private groups
  pinnedMessageIds?: string[];
  lastReadBy?: Record<string, string>; // userId -> ISO timestamp
  listingId?: string;
  rfqId?: string;
  orderId?: string;
  contextType?: 'listing' | 'rfq' | 'order' | 'general';
  contextTitle?: string;
  createdBy?: string;
  createdAt?: string;
}

export interface ChatAttachment {
  id: string;
  name: string;
  type: 'image' | 'document' | 'link' | 'audio' | 'video' | 'trade_quote';
  url: string;
  size?: number;
  mimeType?: string;
  tradeQuote?: TradeQuote;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  senderRole?: 'admin' | 'farmer' | 'buyer' | 'b2b_buyer' | 'sandbox' | 'viewer';
  content: string;
  timestamp: string; // ISO String
  editedAt?: string;
  isPinned?: boolean;
  replyToId?: string;
  reactions?: Record<string, string[]>; // emoji -> array of userId[]
  attachments?: ChatAttachment[];
  mentions?: string[];
  isDeleted?: boolean;
  tradeQuote?: TradeQuote;
}

export interface CommunicationsData {
  channels: ChatChannel[];
  messages: Record<string, ChatMessage[]>;
}
