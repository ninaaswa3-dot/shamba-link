import React from 'react';
import { Communications } from '../features/communications/components/Communications';

export default function ChatPortal() {
  return (
    <div className="w-full h-full overflow-hidden">
      <Communications />
    </div>
  );
}
