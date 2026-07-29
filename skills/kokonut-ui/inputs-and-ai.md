# Kokonut UI AI & Inputs Module

> **Module**: AI Prompts, Voice Controls, Command Search & File Uploads  
> **Skill**: `kokonut-ui`  
> **Component Location**: [`src/components/kokonutui/`](file:///c:/Users/DELL/Downloads/shamba%20link/src/components/kokonutui/)  

---

## 1. AI Prompt Bar (`ai-prompt.tsx`)

A modern AI prompt bar featuring model selection dropdowns, file attachment chips, voice recording indicators, and submit animations.

```tsx
import AIPrompt from "@/components/kokonutui/ai-prompt";

export const ShambaAIChatInput = () => (
  <AIPrompt
    placeholder="Ask Shamba AI about crop prices, weather alerts, or market trends..."
    onSubmit={(prompt) => console.log("User prompt:", prompt)}
  />
);
```

---

## 2. Action Search Bar (`action-search-bar.tsx`)

A command-K palette search input with instant keyboard shortcuts (`⌘K`), action tags, and search result filters.

```tsx
import ActionSearchBar from "@/components/kokonutui/action-search-bar";

export const PlatformSearchBar = () => (
  <ActionSearchBar
    placeholder="Search produce, sellers, counties..."
    onSelect={(item) => console.log("Selected:", item)}
  />
);
```

---

## 3. AI Voice Visualizer (`ai-voice.tsx`)

An animated audio frequency waveform visualizer for real-time voice search and speech recognition.

```tsx
import AIVoice from "@/components/kokonutui/ai-voice";

export const VoiceSearchModal = () => (
  <div className="p-8 bg-slate-900 rounded-3xl text-center">
    <AIVoice isListening={true} />
    <p className="mt-4 text-slate-300">Listening to voice query...</p>
  </div>
);
```

---

## 4. Drag & Drop File Upload (`file-upload.tsx`)

An interactive drag-and-drop file upload zone with file preview cards, progress indicators, and image validation.

```tsx
import FileUpload from "@/components/kokonutui/file-upload";

export const ProduceImageUpload = () => (
  <FileUpload
    onUpload={(files) => console.log("Uploaded files:", files)}
    maxFiles={5}
    accept="image/*"
  />
);
```
