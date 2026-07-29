# Communications System Architecture & Reusable Implementation Blueprint

> [!NOTE]
> This document provides a thorough code analysis of the **Communications System** in `solar-mtaani-instructor-os` (excluding the video meeting module) and serves as an exact, production-ready **Implementation Blueprint** for building the same communication system in your target application.

---

## 1. Architectural Overview & Design Patterns

The communications module uses a **Hybrid Optimistic Real-Time Architecture**. It delivers zero-latency UI responses while maintaining strict multi-client synchronization across web and mobile platforms.

```mermaid
flowchart TD
    subgraph UI ["Frontend UI Layer (React + Framer Motion)"]
        CS[ChannelSidebar Component]
        CM[Communications Main Container]
        SM[SwipeableMessage Component]
        AI[AI Assist & Summarizer]
        VA[Voice Recorder & Audio Visualizer]
    end

    subgraph Service ["Service & Logic Layer"]
        SS[storageService.ts\n(Optimistic State & DB Helpers)]
        RS[realtimeService.ts\n(Supabase Realtime & Broadcast)]
        PS[profileService.ts\n(Users Directory & Avatars)]
        NS[notificationService.ts\n(Service Worker Push)]
    end

    subgraph Backend ["Backend & Database (Supabase + Cloud Storage)"]
        DB1[(PostgreSQL: chat_channels)]
        DB2[(PostgreSQL: chat_messages)]
        DB3[(PostgreSQL: profiles)]
        ST[Cloud Storage: library_documents]
        WS[Realtime WebSocket Server]
        AI_API[Edge/API: /api/ai/chat]
    end

    CM --> SS
    CM --> RS
    CM --> PS
    CM --> AI

    SS -- 1. Instant Local State Mutation --> CM
    SS -- 2. Background DB Writes --> DB1 & DB2
    SS -- Attachments Upload --> ST

    RS -- Postgres Changes Subscription --> DB2 & DB1
    RS -- Ephemeral Typing Events (No DB) --> WS
    WS -- Broadcast to Clients --> CM

    AI -- Stream Request --> AI_API
```

### Key Architectural Highlights:
1. **Optimistic UI Engine with Background Sync**: When a user sends, edits, reacts to, or deletes a message, the UI updates **instantaneously** in local state (`AppData`). Async calls to Supabase Postgres run in the background. If a network call fails, errors are logged gracefully without interrupting the user.
2. **Dual Real-time Signaling**:
   - **Postgres Changes Subscription**: Listen for persistent `INSERT`, `UPDATE`, and `DELETE` events on `chat_messages` and `chat_channels`.
   - **WebSocket Broadcast Channels**: Ephemeral typing indicators (`prism-typing:channelId`) are transmitted directly over WebSockets without touching the database, saving DB write ops and latency.
3. **Self-Healing Realtime Connection**: Includes a 30-second background health monitor that checks channel subscription state and tears down stale closures or dropped WebSockets automatically.
4. **Decoupled Data Store**: Communications state is organized cleanly under `AppData.communications` with `channels: ChatChannel[]` and `messages: Record<channelId, ChatMessage[]>`.

---

## 2. Database Schema & Data Models

### 2.1 Supabase DDL (PostgreSQL Schema)

```sql
-- 1. Profiles Table (User identity and avatar)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'instructor', 'viewer')),
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Chat Channels Table
CREATE TABLE public.chat_channels (
    id TEXT PRIMARY KEY DEFAULT ('chan_' || gen_random_uuid()),
    name TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL CHECK (type IN ('announcement', 'chat', 'dm', 'video_room')),
    is_private BOOLEAN DEFAULT false,
    participants JSONB DEFAULT '[]'::jsonb, -- Array of user UUID strings for DM or private channels
    last_read_by JSONB DEFAULT '{}'::jsonb, -- Map of { [userId]: ISO_Timestamp_String }
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Chat Messages Table
CREATE TABLE public.chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    channel_id TEXT NOT NULL REFERENCES public.chat_channels(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id),
    sender_name TEXT NOT NULL,
    sender_role TEXT DEFAULT 'viewer',
    content TEXT NOT NULL,
    reply_to_id UUID REFERENCES public.chat_messages(id) ON DELETE SET NULL,
    is_pinned BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    reactions JSONB DEFAULT '{}'::jsonb, -- Map of { [emoji]: string[] (user_ids) }
    attachments JSONB DEFAULT '[]'::jsonb, -- Array of ChatAttachment objects
    edited_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for Speed
CREATE INDEX idx_chat_messages_channel_created ON public.chat_messages (channel_id, created_at ASC);
CREATE INDEX idx_chat_channels_type ON public.chat_channels (type);

-- Row Level Security (RLS)
ALTER TABLE public.chat_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Channels viewable by authenticated users" ON public.chat_channels FOR SELECT USING (true);
CREATE POLICY "Channels insertable by authenticated users" ON public.chat_channels FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Channels deletable by admins" ON public.chat_channels FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Messages viewable by authenticated users" ON public.chat_messages FOR SELECT USING (true);
CREATE POLICY "Messages insertable by authenticated users" ON public.chat_messages FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Messages updatable by message owner or admin" ON public.chat_messages FOR UPDATE USING (
    auth.uid() = sender_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
```

### 2.2 TypeScript Data Interfaces (`types.ts`)

```typescript
export interface ChatChannel {
  id: string;
  name: string;
  type: 'announcement' | 'chat' | 'dm' | 'video_room';
  description?: string;
  isPrivate?: boolean;
  participants?: string[]; // User IDs for 1-on-1 DMs or private groups
  pinnedMessageIds?: string[];
  lastReadBy?: Record<string, string>; // userId -> ISO timestamp
  createdBy?: string;
  createdAt?: string;
}

export interface ChatAttachment {
  id: string;
  name: string;
  type: 'image' | 'document' | 'link' | 'audio' | 'video';
  url: string;
  size?: number;
  mimeType?: string;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  senderRole?: 'admin' | 'instructor' | 'viewer';
  content: string;
  timestamp: string; // ISO String
  editedAt?: string;
  isPinned?: boolean;
  replyToId?: string;
  reactions?: Record<string, string[]>; // emoji -> array of userId[]
  attachments?: ChatAttachment[];
  mentions?: string[];
  isDeleted?: boolean;
}
```

---

## 3. Detailed Feature Breakdown & Mechanisms

### 3.1 Channel & Direct Messaging Mechanics
1. **Channel Categorization**:
   - **Broadcasts** (`type: 'announcement'`): Restricted posting (or template-assisted posting) for organization-wide notices.
   - **Public Channels** (`type: 'chat'`): Topic-based channels (e.g. `#general`, `#announcements`).
   - **Direct Messages** (`type: 'dm'`): Private 1-on-1 conversations.
2. **DM Channel Deduplication**: When starting a direct message, `createDirectMessage(userA, userB)` queries existing `chat_channels` where `type = 'dm'` and `participants` contains both IDs. If found, it returns the existing channel; otherwise, it creates a new record.

### 3.2 Messaging, Markdown & Rich Interactivity
1. **Markdown Parser**: Custom lightweight renderer (`renderMarkdown`) supporting:
   - Bold (`**text**`), Italic (`*text*`), Code (`\`code\``), Strikethrough (`~~text~~`).
   - `@mentions` with highlighted badges.
2. **Message Grouping**: Sequential messages from the same sender within short intervals are clustered under a single avatar header to reduce visual noise.
3. **Threading (Replies)**: Message payload contains `replyToId`. When replying, a preview bar appears above the composer. Rendered messages display a quoted snippet that scrolls to the parent message when clicked.
4. **Reactions**: Saved as a JSON object on the message row (`{ "👍": ["uuid-1", "uuid-2"] }`). Clicking an emoji toggles the current user's UUID in the array.
5. **Read Receipts & Unread Badges**:
   - Each channel tracks `lastReadBy: { [userId]: ISO_String }`.
   - When viewing a channel, `markChannelRead()` updates local state and writes to Supabase.
   - Read ticks (WhatsApp-style double checkmarks `✓✓`) turn blue `#38bdf8` when another user's `lastReadBy` timestamp is greater than the message timestamp.
   - `getUnreadCount(channelId)` compares message timestamps against `lastReadBy[currentUserId]` to show unread notification badges.

### 3.3 Ephemeral Real-time Typing Indicators
- Powered by Supabase Broadcast channels (`prism-typing:${chatChannelId}`).
- When a user types in `textarea`, `broadcastTyping(channelId, userId, userName, true)` fires a WebSocket event with `{ self: false }`.
- Receiving clients maintain a `remoteTypers` Map with a 3-second auto-expiring timer (`setTimeout`), showing a smooth dot-bounce indicator animation (`TypingIndicator`).

### 3.4 Audio Recording & Visualizer Waveform
- Uses standard HTML5 `MediaRecorder` API to capture audio (`audio/webm`).
- Real-time audio waveform visualizer runs using `AudioContext` and `AnalyserNode` connected to the microphone input stream, mapping frequency spectrum array to 18 dynamic vertical bars.
- Includes a fallback visualizer that simulates realistic speech frequency movement if microphone permissions or `AudioContext` are restricted.

### 3.5 AI Assistant Features (`/api/ai/chat`)
- **Composer Rephrasing**: Fixes grammar, adjusts tone to professional/encouraging, or translates message between Swahili and English.
- **Message Bubble Assist**: Explains complex terms, summarizes lengthy text, or translates individual received messages.
- **Channel Synthesis**: Generates a summary of the channel's last 20 messages, extracting key decisions and action items into a bulleted list.

### 3.6 Mobile UX & Gesture Physics
- **Swipe Gestures (`SwipeableMessage`)**: Built with Framer Motion `motion.div` with drag constraints:
  - Swipe Right ($\ge +76\text{px}$) $\rightarrow$ Triggers **Reply to message**.
  - Swipe Left on own message ($\le -76\text{px}$) $\rightarrow$ Triggers **Quick Edit mode**.
  - Releases with an animated spring snap back (`stiffness: 500, damping: 35`).
- **Capacitor Haptics**: Uses `@capacitor/haptics` on iOS/Android (with `navigator.vibrate` fallback on web) for tactile feedback when long-pressing messages, reacting, or sending.
- **Theming**: Custom chat wallpapers (`mesh`, `midnight`, `sunset`, `emerald`, `doodle`) and message bubble glassmorphism gradients persisted in `localStorage`.

---

## 4. Reusable Implementation Blueprint (Step-by-Step)

Follow these exact steps to implement this communications system in your target application:

```mermaid
gantt
    title Implementation Timeline
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundation
    Database Schema & RLS Setup        :active, p1, 2026-07-23, 1d
    Type Definitions & Helper Models   :active, p2, 2026-07-24, 1d
    section Phase 2: Core Data Services
    Storage & Optimistic Logic         :p3, 2026-07-25, 2d
    Realtime & Typing Broadcast        :p4, 2026-07-27, 1d
    section Phase 3: Components & UI
    Channel Sidebar & DM Directory      :p5, 2026-07-28, 2d
    Message Feed, Grouping & Gestures   :p6, 2026-07-30, 2d
    Voice Recorder & Attachments        :p7, 2026-08-01, 1d
    section Phase 4: Polish & AI
    AI Stream Service & Mobile Polish  :p8, 2026-08-02, 2d
```

### Step 1: Database Setup
1. Execute the SQL DDL script provided in **Section 2.1** in your Supabase SQL Editor.
2. Enable Supabase Realtime for `chat_messages` and `chat_channels` tables in Supabase Dashboard $\rightarrow$ Database $\rightarrow$ Publications.

### Step 2: Service Layer Files

#### `services/realtimeService.ts`
Implement table subscriptions and broadcast channels:
```typescript
import { supabase } from './supabase';
import { RealtimeChannel } from '@supabase/supabase-js';

export const subscribeToChatMessages = (channelId: string | null, callback: (payload: any) => void) => {
    const filter = channelId ? `channel_id=eq.${channelId}` : undefined;
    const channelName = filter ? `prism-db:chat_messages:${filter}` : `prism-db:chat_messages`;
    
    return supabase.channel(channelName)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_messages', filter }, callback)
        .subscribe();
};

export const createTypingChannel = (chatChannelId: string, currentUserId: string, onTypingEvent: (e: any) => void) => {
    const channelName = `prism-typing:${chatChannelId}`;
    const channel = supabase.channel(channelName, { config: { broadcast: { self: false } } });
    
    channel.on('broadcast', { event: 'typing' }, (payload) => {
        if (payload.payload.userId !== currentUserId) onTypingEvent(payload.payload);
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
```

#### `services/storageService.ts`
Implement optimistic message mutation:
```typescript
export const addChatMessage = async (data: AppData, payload: Partial<ChatMessage>): Promise<AppData> => {
  const id = payload.id || crypto.randomUUID();
  const optimisticMsg: ChatMessage = {
    id,
    channelId: payload.channelId!,
    senderId: payload.senderId!,
    senderName: payload.senderName!,
    senderRole: payload.senderRole || 'viewer',
    content: payload.content!,
    timestamp: new Date().toISOString(),
    attachments: payload.attachments || [],
    replyToId: payload.replyToId
  };

  // 1. Instant local update
  const messages = data.communications.messages || {};
  const newData = {
    ...data,
    communications: {
      ...data.communications,
      messages: {
        ...messages,
        [payload.channelId!]: [...(messages[payload.channelId!] || []), optimisticMsg]
      }
    }
  };

  // 2. Background DB write
  supabase.from('chat_messages').insert({
    id,
    channel_id: payload.channelId,
    content: payload.content,
    sender_id: payload.senderId,
    sender_name: payload.senderName,
    sender_role: payload.senderRole,
    reply_to_id: payload.replyToId,
    attachments: payload.attachments || []
  }).then(({ error }) => { if (error) console.error("Send error:", error); });

  return newData;
};
```

### Step 3: UI Component Construction

1. **`ChannelSidebar.tsx`**: Render categories (`Broadcasts`, `Channels`, `Direct Messages`). Include a `+` action button to open the DM directory modal or New Channel creation form.
2. **`SwipeableMessage.tsx`**: Wrap message bubbles with Framer Motion `drag="x"` to handle reply/edit gestures.
3. **`Communications.tsx`**: Main parent container hosting state for active channel, message input, voice recorder, AI assists, and realtime listeners.

---

## 5. Verification & Testing Plan

### Automated & Unit Checks
- [ ] **Optimistic Mutation Tests**: Verify `addChatMessage` appends to state synchronously prior to promise resolution.
- [ ] **Deduplication Tests**: Verify `createDirectMessage` returns existing channel ID when called twice for same user pair.

### Manual Verification Matrix
| Test Case | Procedure | Expected Result |
| :--- | :--- | :--- |
| **Realtime Chat Sync** | Open app in two browser tabs; send message in Tab A. | Tab B displays new message instantly with incoming chime sound. |
| **Typing Indicator** | Start typing in Tab A. | Tab B shows dynamic dot animation `User is typing...` and clears after 3s. |
| **Gesture Swipe** | Swipe message bubble right on touchscreen or trackpad. | Message enters reply preview mode; input focuses automatically. |
| **Voice Note Recording**| Click microphone icon; speak for 5 seconds; stop. | Audio wave visualizer responds to voice; webm file attaches to composer queue. |
| **AI Assist Rephrase** | Type informal text; click AI Assist $\rightarrow$ Professional Tone. | Text input updates with polished, grammatically correct phrasing. |
| **Soft Delete Cleanup** | Delete a message containing an image attachment. | Message displays `This message was deleted` and attachment file is removed from cloud storage. |

---

## 6. Summary of Key Files in Source Workspace

| File Path | Description / Key Responsibility |
| :--- | :--- |
| [components/Communications.tsx](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/components/Communications.tsx) | Main Communications container component (3,334 lines, full UI, gestures, state, AI, audio). |
| [components/comms/ChannelSidebar.tsx](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/components/comms/ChannelSidebar.tsx) | Channel & DM navigation sidebar with unread badges and categories. |
| [components/comms/helpers.ts](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/components/comms/helpers.ts) | Deterministic avatar color gradient generation and date formatting utilities. |
| [components/comms/MeshBackground.tsx](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/components/comms/MeshBackground.tsx) | Animated glassmorphic background effect for chat container. |
| [services/storageService.ts](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/services/storageService.ts) | Fetching, optimistic CRUD mutations for messages, channels, reactions, pins, and DMs. |
| [services/realtimeService.ts](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/services/realtimeService.ts) | Realtime Postgres subscriptions, connection health checker, and WebSocket typing indicators. |
| [services/profileService.ts](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/services/profileService.ts) | Fetching active users directory for DMs and pre-loading avatar maps. |
| [services/cloudStorageService.ts](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/services/cloudStorageService.ts) | Attachment file upload & storage URL resolution. |
| [types.ts](file:///c:/Users/DELL/Downloads/solar-mtaani-instructor-os/types.ts) | Interfaces for `ChatChannel`, `ChatMessage`, `ChatAttachment`, `AppData`. |
