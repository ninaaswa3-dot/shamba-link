import { supabase } from '../../lib/supabase';
import { useCommunicationsStore } from './store';
import { ChatMessage } from './types';

// Postgres Changes Subscription
export const subscribeToChatMessages = (channelId: string | null) => {
  const filter = channelId ? `channel_id=eq.${channelId}` : undefined;
  const channelName = filter ? `prism-db:chat_messages:${filter}` : `prism-db:chat_messages`;
  
  const channel = supabase.channel(channelName)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_messages', filter }, (payload) => {
      if (payload.eventType === 'INSERT') {
        const newRecord = payload.new;
        const msg: ChatMessage = {
          id: newRecord.id,
          channelId: newRecord.channel_id,
          senderId: newRecord.sender_id,
          senderName: newRecord.sender_name,
          senderRole: newRecord.sender_role,
          content: newRecord.content,
          timestamp: newRecord.created_at,
          editedAt: newRecord.edited_at,
          isPinned: newRecord.is_pinned,
          replyToId: newRecord.reply_to_id,
          reactions: newRecord.reactions,
          attachments: newRecord.attachments,
          isDeleted: newRecord.is_deleted,
        };
        // Use optimistic add to avoid duplicate if we are the sender
        useCommunicationsStore.getState().addOptimisticMessage(msg.channelId, msg);
      } else if (payload.eventType === 'UPDATE') {
        const updatedRecord = payload.new;
        useCommunicationsStore.getState().updateMessage(updatedRecord.channel_id, updatedRecord.id, {
          content: updatedRecord.content,
          editedAt: updatedRecord.edited_at,
          reactions: updatedRecord.reactions,
          isDeleted: updatedRecord.is_deleted,
        });
      } else if (payload.eventType === 'DELETE') {
        const deletedRecord = payload.old;
        useCommunicationsStore.getState().removeMessage(deletedRecord.channel_id, deletedRecord.id);
      }
    })
    .subscribe();
    
    return () => {
      supabase.removeChannel(channel);
    };
};

// Typing Broadcasting Channels
export const createTypingChannel = (chatChannelId: string, currentUserId: string, onTypingEvent: (e: {userId: string, userName: string, isTyping: boolean}) => void) => {
  const channelName = `prism-typing:${chatChannelId}`;
  const channel = supabase.channel(channelName, { config: { broadcast: { self: false } } });
  
  channel.on('broadcast', { event: 'typing' }, (payload) => {
      if (payload.payload.userId !== currentUserId) {
        onTypingEvent(payload.payload);
      }
  }).subscribe();

  return () => { supabase.removeChannel(channel); };
};

export const broadcastTyping = (chatChannelId: string, userId: string, userName: string, isTyping: boolean = true) => {
  const channel = supabase.channel(`prism-typing:${chatChannelId}`);
  channel.send({
      type: 'broadcast',
      event: 'typing',
      payload: { userId, userName, channelId: chatChannelId, isTyping }
  });
};
