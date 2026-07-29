import { WifiOff } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function OfflineBanner() {
  const isOffline = useAppStore((state) => state.isOffline);

  if (!isOffline) return null;

  return (
    <div className="bg-amber-500/15 border-b border-amber-500/30 text-amber-900 px-4 py-2.5 flex items-center justify-center text-xs font-bold font-mono tracking-tight shadow-sm">
      <WifiOff className="w-4 h-4 mr-2 text-amber-600 flex-shrink-0 animate-pulse" />
      <span>OFFLINE MODE ACTIVE — Local changes queued for auto-sync on reconnect</span>
    </div>
  );
}
