import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Wrench, Wifi, WifiOff, Cpu, RefreshCw, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

/**
 * Debug/QA tooling, grouped and demoted.
 *
 * These controls (network simulator, low-performance mode, the Developer
 * Sandbox link) were previously first-class citizens of the main header —
 * same visual weight as "Sign In" or the notifications bell. They're
 * genuinely useful for testing and demos, but they don't belong at that
 * level for a real user trying to sell or buy produce. This groups them
 * behind one small icon so they're still one click away.
 */
export default function DevToolsPanel() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const isOffline = useAppStore((state) => state.isOffline);
  const setOfflineStatus = useAppStore((state) => state.setOfflineStatus);
  const lowPerformanceMode = useAppStore((state) => state.lowPerformanceMode);
  const setLowPerformanceMode = useAppStore((state) => state.setLowPerformanceMode);
  const syncQueue = useAppStore((state) => state.syncQueue);

  const hasActiveOverride = isOffline || lowPerformanceMode || syncQueue.length > 0;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`relative p-2.5 rounded-full border transition-all cursor-pointer ${
          open
            ? 'bg-gray-800 border-white/10 text-white'
            : 'bg-gray-900/90 border-white/5 text-neutral-400 hover:text-white'
        }`}
        title="Developer tools"
        aria-expanded={open}
        aria-label="Developer tools"
      >
        <Wrench className="w-4 h-4" />
        {hasActiveOverride && (
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-500 rounded-full border border-[#030712]" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-3 w-72 rounded-2xl border border-white/10 bg-[#0b0f19] shadow-2xl z-50 p-3 space-y-2"
            >
              <div className="px-1 py-1 text-[10px] font-black text-neutral-500 uppercase tracking-widest">
                Developer &amp; Testing Tools
              </div>

              {/* Network simulator */}
              <button
                onClick={() => setOfflineStatus(!isOffline)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  isOffline
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                    : 'bg-white/[0.03] text-neutral-300 border-white/5 hover:border-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
                  Network Simulator
                </span>
                <span className="text-[10px] uppercase tracking-wide opacity-80">
                  {isOffline ? 'Offline' : 'Online'}
                </span>
              </button>

              {/* Performance mode */}
              <button
                onClick={() => setLowPerformanceMode(!lowPerformanceMode)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  lowPerformanceMode
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                    : 'bg-white/[0.03] text-neutral-300 border-white/5 hover:border-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" />
                  Performance Mode
                </span>
                <span className="text-[10px] uppercase tracking-wide opacity-80">
                  {lowPerformanceMode ? 'Eco' : 'Full FX'}
                </span>
              </button>

              {/* Sync queue status */}
              {syncQueue.length > 0 && (
                <div className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500 text-xs font-bold">
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Sync Queue
                  </span>
                  <span>{syncQueue.length} pending</span>
                </div>
              )}

              <div className="h-px bg-white/5 my-1" />

              {/* Developer Sandbox link */}
              <button
                onClick={() => {
                  navigate('/platform/sandbox');
                  setOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border border-white/5 bg-white/[0.03] hover:border-white/10 text-neutral-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
              >
                <span>Open Developer Sandbox</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
