import { WifiOff } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function OfflineBanner() {
  const isOffline = useAppStore((state) => state.isOffline);

  if (!isOffline) return null;

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-800 px-4 py-2.5 flex items-center justify-center text-sm font-medium">
      <WifiOff className="w-4 h-4 mr-2" />
      You are currently offline. You can still draft new Projects, and they will automatically publish when your signal returns.
    </div>
  );
}
