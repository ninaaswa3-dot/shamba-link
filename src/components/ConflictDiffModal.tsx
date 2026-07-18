import React, { useState } from 'react';
import { ShieldAlert, Server, Smartphone, Check, HelpCircle, FileDiff, ArrowRight } from 'lucide-react';
import { SyncConflict } from '../utils/crdt';

interface ConflictDiffModalProps {
  isOpen: boolean;
  conflicts: SyncConflict[];
  onResolve: (resolutions: Record<string, 'local' | 'remote'>) => void;
  onClose: () => void;
}

export default function ConflictDiffModal({ isOpen, conflicts, onResolve, onClose }: ConflictDiffModalProps) {
  const [selections, setSelections] = useState<Record<string, 'local' | 'remote'>>({});

  if (!isOpen || conflicts.length === 0) return null;

  const handleSelect = (conflictId: string, choice: 'local' | 'remote') => {
    setSelections((prev) => ({
      ...prev,
      [conflictId]: choice
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default unresolved fields to 'remote' to remain secure
    const finalResolutions: Record<string, 'local' | 'remote'> = {};
    conflicts.forEach((c) => {
      const key = `${c.id}-${c.field}`;
      finalResolutions[key] = selections[key] || 'remote';
    });
    onResolve(finalResolutions);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#0b0f19] rounded-3xl w-full max-w-2xl border border-white/10 shadow-2xl p-6 space-y-5 text-white max-h-[85vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-3">
          <div className="flex items-center space-x-2 text-amber-450">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white uppercase tracking-wider">Sync Conflict Resolution Center</h3>
          </div>
          <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-black uppercase">
            {conflicts.length} Fields in Conflict
          </span>
        </div>

        <p className="text-xs text-neutral-400 leading-relaxed font-semibold">
          Platform vector clock increments detected concurrent offline modifications. Review the differences below and select which state to preserve on-chain.
        </p>

        {/* List of conflicts */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            {conflicts.map((c) => {
              const key = `${c.id}-${c.field}`;
              const selection = selections[key] || 'remote';

              return (
                <div key={key} className="bg-black/30 border border-white/5 rounded-2xl p-4.5 space-y-3">
                  
                  {/* Field detail */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-xs font-black text-white">
                      Field Specification: <span className="text-emerald-400 font-mono font-bold">.{c.field}</span>
                    </span>
                    <span className="text-[9px] text-neutral-500 font-mono font-bold">ID: {c.id.substring(0, 10)}...</span>
                  </div>

                  {/* Side by side comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Left Card: Local */}
                    <div
                      onClick={() => handleSelect(c.id + '-' + c.field, 'local')}
                      className={`premium-card p-4 space-y-2 cursor-pointer border transition-all ${
                        selection === 'local'
                          ? 'border-emerald-500 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.06)]'
                          : 'border-white/5 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] text-neutral-400 font-bold uppercase">
                        <span className="flex items-center"><Smartphone className="w-3.5 h-3.5 mr-1" /> Local Cache</span>
                        {selection === 'local' && <span className="text-emerald-400 text-xs font-black">✓ Selected</span>}
                      </div>

                      <div className="text-xl font-black text-white font-mono break-all py-1">
                        {c.local.value.toString()}
                      </div>

                      <div className="text-[8.5px] text-neutral-500 space-y-0.5 font-semibold leading-relaxed">
                        <div>Modified: {new Date(c.local.timestamp).toLocaleTimeString()}</div>
                        <div>Vector Clock: {JSON.stringify(c.local.clock)}</div>
                      </div>
                    </div>

                    {/* Right Card: Remote */}
                    <div
                      onClick={() => handleSelect(c.id + '-' + c.field, 'remote')}
                      className={`premium-card p-4 space-y-2 cursor-pointer border transition-all ${
                        selection === 'remote'
                          ? 'border-emerald-500 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.06)]'
                          : 'border-white/5 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] text-neutral-400 font-bold uppercase">
                        <span className="flex items-center"><Server className="w-3.5 h-3.5 mr-1" /> Cloud Node</span>
                        {selection === 'remote' && <span className="text-emerald-400 text-xs font-black">✓ Selected</span>}
                      </div>

                      <div className="text-xl font-black text-white font-mono break-all py-1">
                        {c.remote.value.toString()}
                      </div>

                      <div className="text-[8.5px] text-neutral-500 space-y-0.5 font-semibold leading-relaxed">
                        <div>Modified: {new Date(c.remote.timestamp).toLocaleTimeString()}</div>
                        <div>Vector Clock: {JSON.stringify(c.remote.clock)}</div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-white/5 bg-gray-900 hover:bg-gray-805 text-neutral-400 py-3 rounded-full text-xs font-bold transition-colors cursor-pointer"
            >
              Postpone Merge
            </button>
            
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 py-3 rounded-full text-xs font-black transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer text-slate-955"
            >
              <Check className="w-4 h-4" />
              <span>Confirm Conflict Resolutions</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
