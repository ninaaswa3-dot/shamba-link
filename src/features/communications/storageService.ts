import { supabase } from '../../lib/supabase';
import { useCommunicationsStore } from './store';
import { ChatMessage, ChatChannel, TradeQuote } from './types';

export const fetchChannels = async (): Promise<void> => {
  try {
    const { data, error } = await supabase
      .from('chat_channels')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      console.log('Using default channels fallback');
      return;
    }

    const channels: ChatChannel[] = data.map(c => ({
      id: c.id,
      name: c.name,
      type: c.type,
      description: c.description,
      isPrivate: c.is_private,
      participants: c.participants,
      lastReadBy: c.last_read_by,
      listingId: c.listing_id,
      rfqId: c.rfq_id,
      orderId: c.order_id,
      createdBy: c.created_by,
      createdAt: c.created_at,
    }));

    useCommunicationsStore.getState().setChannels(channels);
  } catch (err) {
    console.warn('Network issue fetching channels, falling back to cached state', err);
  }
};

export const fetchMessages = async (channelId: string): Promise<void> => {
  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('channel_id', channelId)
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) {
      return;
    }

    const messages: ChatMessage[] = data.map(m => ({
      id: m.id,
      channelId: m.channel_id,
      senderId: m.sender_id,
      senderName: m.sender_name,
      senderRole: m.sender_role,
      content: m.content,
      timestamp: m.created_at,
      editedAt: m.edited_at,
      isPinned: m.is_pinned,
      replyToId: m.reply_to_id,
      reactions: m.reactions,
      attachments: m.attachments,
      isDeleted: m.is_deleted,
      tradeQuote: m.attachments?.find((a: any) => a.type === 'trade_quote')?.tradeQuote,
    }));

    useCommunicationsStore.getState().setMessages(channelId, messages);
  } catch (err) {
    console.warn(`Network issue fetching messages for ${channelId}`, err);
  }
};

export const sendChatMessage = async (
  channelId: string,
  content: string,
  senderId: string,
  senderName: string,
  senderRole?: string,
  replyToId?: string,
  tradeQuote?: TradeQuote,
  attachments: any[] = []
): Promise<void> => {
  const id = crypto.randomUUID();
  
  const finalAttachments = [...attachments];
  if (tradeQuote) {
    finalAttachments.push({
      id: tradeQuote.id,
      name: `Trade Quote - ${tradeQuote.produceTitle}`,
      type: 'trade_quote',
      url: '#',
      tradeQuote
    });
  }

  const optimisticMsg: ChatMessage = {
    id,
    channelId,
    senderId,
    senderName,
    senderRole: (senderRole as any) || 'viewer',
    content,
    timestamp: new Date().toISOString(),
    attachments: finalAttachments,
    replyToId,
    tradeQuote,
  };

  // 1. Instant local update (Optimistic UI)
  useCommunicationsStore.getState().addOptimisticMessage(channelId, optimisticMsg);

  // 2. Background DB write
  try {
    const { error } = await supabase.from('chat_messages').insert({
      id,
      channel_id: channelId,
      content,
      sender_id: senderId,
      sender_name: senderName,
      sender_role: senderRole || 'viewer',
      reply_to_id: replyToId,
      attachments: finalAttachments,
    });

    if (error) console.error('Send error:', error);
  } catch (err) {
    console.warn('Offline mode: Message stored in optimistic state');
  }
};

export const createDirectMessageChannel = async (
  currentUserId: string,
  targetUserId: string,
  targetName: string
): Promise<string> => {
  const channelId = `dm_${[currentUserId, targetUserId].sort().join('_')}`;
  
  const newChannel: ChatChannel = {
    id: channelId,
    name: `💬 DM: ${targetName}`,
    type: 'dm',
    description: `Direct message conversation with ${targetName}`,
    isPrivate: true,
    participants: [currentUserId, targetUserId],
    createdAt: new Date().toISOString()
  };

  useCommunicationsStore.getState().addChannel(newChannel);

  try {
    await supabase.from('chat_channels').upsert({
      id: channelId,
      name: `DM: ${targetName}`,
      type: 'dm',
      is_private: true,
      participants: [currentUserId, targetUserId],
      created_by: currentUserId
    });
  } catch (err) {
    console.warn('Offline mode: Created DM locally');
  }

  return channelId;
};
