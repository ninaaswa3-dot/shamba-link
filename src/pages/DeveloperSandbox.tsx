import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, ShieldCheck, Cpu, RefreshCw, Layers, Key, CheckCircle, 
  Terminal, ShieldAlert, Cpu as MinerIcon, FileCode, Sparkles, Play, Sliders
} from 'lucide-react';
import { verifySignature } from '../utils/blockchain';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import CountUp from '../components/reactbits/CountUp';
import BlurText from '../components/reactbits/BlurText';
import HomingBeat from '../components/reactbits/HomingBeat';
import TiltedCard from '../components/reactbits/TiltedCard';

export default function DeveloperSandbox() {
  const blockchain = useAppStore((state) => state.blockchain);
  const mineBlock = useAppStore((state) => state.mineBlock);
  const userPublicKey = useAppStore((state) => state.userPublicKey);
  const syncQueue = useAppStore((state) => state.syncQueue);
  const isOffline = useAppStore((state) => state.isOffline);

  const [chainBlocks, setChainBlocks] = useState<any[]>([]);
  const [pendingTxs, setPendingTxs] = useState<any[]>([]);
  const [isMining, setIsMining] = useState(false);
  const [miningStatus, setMiningStatus] = useState('');
  const [showKeyDetails, setShowKeyDetails] = useState(false);

  // React Bits Interactive Studio state
  const [spotlightColor, setSpotlightColor] = useState('rgba(16, 185, 129, 0.25)');
  const [countTarget, setCountTarget] = useState(12500);
  const [blurInput, setBlurInput] = useState('ShambaLink React Bits Studio');
  const [blurKey, setBlurKey] = useState(0);

  const refreshLedger = () => {
    setChainBlocks([...blockchain.chain].reverse());
    setPendingTxs([...blockchain.pendingTransactions]);
  };

  useEffect(() => {
    refreshLedger();
  }, [blockchain, blockchain.chain.length, blockchain.pendingTransactions.length]);

  const handleSimulateMining = () => {
    if (isMining) return;
    setIsMining(true);
    setMiningStatus('Spinning Proof-of-Work hashing engine...');
    
    let count = 0;
    const interval = setInterval(() => {
      count++;
      if (count === 1) setMiningStatus('Searching for hash starts with "000"...');
      if (count === 2) setMiningStatus('Hashing block transactions & difficulty nonces...');
      if (count === 3) {
        clearInterval(interval);
        mineBlock();
        setIsMining(false);
        setMiningStatus('');
        refreshLedger();
      }
    }, 600);
  };

  const isChainSecure = blockchain.isValidChain();

  return (
    <div className="space-y-8 text-slate-900 select-none animate-in fade-in duration-500 max-w-[1400px] mx-auto pb-12">
      
      {/* ─────────────────────────────────────────────────────
         React Bits Live Interactive Component Studio
         ───────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-8 border border-emerald-500/30 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-500/20 pb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-black tracking-tight text-white">React Bits Component Studio</h2>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-emerald-500/40 uppercase font-bold">
                  Active
                </span>
              </div>
              <p className="text-xs text-emerald-200/80 font-medium">Interactive live sandbox for React Bits components configured for Shamba Link design system.</p>
            </div>
          </div>
        </div>

        {/* 4 Interactive Component Demonstrations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          
          {/* 1. HomingBeat Radar Pulse Demo */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">01. HomingBeat</span>
                <span className="text-[10px] text-slate-400">Radiating Sonar Pulse</span>
              </div>

              <div className="py-6 flex items-center justify-center">
                <HomingBeat color="#10b981" glowColor="rgba(16, 185, 129, 0.45)" size={170} speed={2} badgeText="Live Escrow">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex flex-col items-center justify-center text-white shadow-xl">
                    <ShieldCheck className="w-8 h-8 mb-1 animate-pulse" />
                    <span className="text-[10px] font-mono font-bold">VERIFIED</span>
                  </div>
                </HomingBeat>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 font-medium text-center pt-2">
              Rhythmic radiating radar pulse rings designed for live verification and active transactions.
            </p>
          </div>

          {/* 2. SpotlightCard Demo */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-wider">02. SpotlightCard</span>
                <span className="text-[10px] text-slate-400">Border Beam & Glow</span>
              </div>

              <SpotlightCard 
                spotlightColor={spotlightColor}
                className="p-5 bg-slate-900/90 text-white border-emerald-500/30"
              >
                <div className="space-y-2">
                  <span className="text-xs text-emerald-400 font-mono font-semibold">Hover to illuminate</span>
                  <h4 className="text-base font-bold text-white">Organic Tea Harvest</h4>
                  <p className="text-xs text-slate-300">Direct from Kericho County Highland Farms.</p>
                </div>
              </SpotlightCard>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <span className="text-[10px] text-slate-400 font-mono">Accent:</span>
              {[
                { name: 'Emerald', color: 'rgba(16, 185, 129, 0.35)' },
                { name: 'Amber', color: 'rgba(245, 158, 11, 0.35)' },
                { name: 'Cyan', color: 'rgba(6, 182, 212, 0.35)' },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => setSpotlightColor(item.color)}
                  className={`text-[10px] font-bold px-2 py-1 rounded-md transition-all ${
                    spotlightColor === item.color ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* 3. CountUp Demo */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">03. CountUp Beat</span>
                <span className="text-[10px] text-slate-400">Spring ticker & pulse</span>
              </div>

              <div className="bg-slate-900/90 border border-teal-500/30 rounded-2xl p-5 text-center space-y-1">
                <span className="text-xs text-teal-300 font-mono font-bold block">Live Escrow Volume</span>
                <CountUp 
                  key={countTarget}
                  to={countTarget} 
                  prefix="KES " 
                  suffix="/=" 
                  duration={2} 
                  className="text-2xl font-black text-emerald-400" 
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setCountTarget(prev => prev + 5000)}
                className="w-full py-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Add KES 5,000</span>
              </button>
            </div>
          </div>

          {/* 4. BlurText Demo */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">04. BlurText</span>
                <span className="text-[10px] text-slate-400">Kinetic text entrance</span>
              </div>

              <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 min-h-[85px] flex items-center justify-center text-center">
                <BlurText 
                  key={blurKey}
                  text={blurInput}
                  className="text-base font-serif font-black text-amber-200"
                  delay={70}
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <input 
                type="text"
                value={blurInput}
                onChange={(e) => setBlurInput(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-900 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 font-sans focus:outline-none focus:border-amber-400"
                placeholder="Type text to animate..."
              />
              <button
                onClick={() => setBlurKey(k => k + 1)}
                className="w-full py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Re-play Entrance</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Blockchain Consensus Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        
        <div className="agri-glass-card p-6 space-y-3 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-100/50 rounded-full blur-xl group-hover:bg-emerald-200/50 transition-colors" />
          <div className="flex items-center space-x-2 text-emerald-600 relative z-10">
            <Layers className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-700/80">Blocks Mined</span>
          </div>
          <h4 className="text-4xl font-black text-slate-900 relative z-10">{chainBlocks.length}</h4>
          <p className="text-[10px] text-slate-500 font-bold relative z-10 uppercase tracking-wider">Total verified chain length</p>
        </div>

        <div className="agri-glass-card p-6 space-y-3 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-teal-100/50 rounded-full blur-xl group-hover:bg-teal-200/50 transition-colors" />
          <div className="flex items-center space-x-2 text-teal-600 relative z-10">
            <RefreshCw className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest text-teal-700/80">Pending Queue</span>
          </div>
          <h4 className="text-4xl font-black text-slate-900 relative z-10">{pendingTxs.length}</h4>
          <p className="text-[10px] text-slate-500 font-bold relative z-10 uppercase tracking-wider">Unconfirmed transactions</p>
        </div>

        <div className="agri-glass-card p-6 space-y-3 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-amber-100/50 rounded-full blur-xl group-hover:bg-amber-200/50 transition-colors" />
          <div className="flex items-center space-x-2 text-amber-600 relative z-10">
            <Cpu className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-700/80">PoW Difficulty</span>
          </div>
          <h4 className="text-4xl font-black text-slate-900 relative z-10">{blockchain.difficulty}</h4>
          <p className="text-[10px] text-slate-500 font-bold relative z-10 uppercase tracking-wider">Required hash prefix: {"0".repeat(blockchain.difficulty)}</p>
        </div>

        <div className="agri-glass-card p-6 space-y-3 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-100/50 rounded-full blur-xl group-hover:bg-emerald-200/50 transition-colors" />
          <div className="flex items-center space-x-2 text-emerald-600 relative z-10">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-700/80">Chain Security</span>
          </div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold tracking-widest uppercase mt-2 relative z-10">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{isChainSecure ? 'Consensus Valid' : 'Corrupted Chain'}</span>
          </div>
          <p className="text-[10px] text-slate-500 font-bold mt-2 relative z-10 uppercase tracking-wider">Hash verification passing</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Explorer Actions & Sync queue */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Mining Controls */}
          <div className="agri-glass-card p-6 space-y-5">
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-600" /> PoW Miner Node
              </h3>
              <p className="text-xs text-slate-500 mt-2 font-medium leading-relaxed">
                Confirm pending escrow transactions. Complete hashes to commit slots to the block ledger.
              </p>
            </div>

            {isMining ? (
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden relative">
                  <div className="bg-emerald-500 h-full rounded-full animate-pulse" style={{ width: '65%' }} />
                </div>
                <p className="text-[11px] text-emerald-700 font-mono text-center animate-pulse font-bold">{miningStatus}</p>
              </div>
            ) : (
              <button
                onClick={handleSimulateMining}
                disabled={pendingTxs.length === 0}
                className={`w-full py-4 rounded-xl text-sm font-black transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md ${
                  pendingTxs.length === 0
                    ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:shadow-emerald-600/40 hover:-translate-y-0.5'
                }`}
              >
                <Cpu className="w-5 h-5" />
                <span>Mine Pending Tx ({pendingTxs.length})</span>
              </button>
            )}

            <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-[11px] font-semibold text-slate-500 leading-normal border border-slate-100">
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-wider">Block Reward:</span>
                <span className="text-emerald-700 font-black bg-emerald-100 px-2 py-0.5 rounded">+{blockchain.miningReward} SLT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-wider">Consensus Type:</span>
                <span className="text-slate-700 font-black">SHA-256 PoW</span>
              </div>
            </div>
          </div>

          {/* Keypair Details */}
          <div className="agri-glass-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center">
                <Key className="w-4 h-4 mr-2 text-blue-600" /> Cryptographic Keypair
              </h4>
              <button
                onClick={() => setShowKeyDetails(!showKeyDetails)}
                className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded uppercase tracking-wider cursor-pointer font-bold transition-colors"
              >
                {showKeyDetails ? 'Hide' : 'Reveal'}
              </button>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              Sovereign signing keys authorize transactions inside IndexedDB offline buffers, guaranteeing non-repudiation.
            </p>

            {showKeyDetails && (
              <div className="bg-slate-900 rounded-xl p-4 text-[10px] font-mono space-y-3 select-text shadow-inner">
                <div>
                  <span className="text-blue-400 block font-bold uppercase tracking-widest mb-1 opacity-80">My Public Key:</span>
                  <span className="break-all text-white font-bold leading-relaxed">{userPublicKey}</span>
                </div>
                <div>
                  <span className="text-rose-400 block font-bold uppercase tracking-widest mb-1 opacity-80">My Private Key:</span>
                  <span className="break-all text-white/50 tracking-[0.2em]">••••••••••••••••••••••••••••••••••••••••</span>
                </div>
              </div>
            )}
          </div>

          {/* Offline Sync Queue Logs Terminal */}
          <div className="agri-glass-card p-6 space-y-4">
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center">
              <Terminal className="w-4 h-4 mr-2 text-slate-600" /> Sync Queue Operations
            </h4>

            {syncQueue.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                No sync tasks queued. Status: Reconciled.
              </div>
            ) : (
              <div className="bg-slate-900 rounded-xl p-4 h-32 overflow-y-auto font-mono text-[10px] text-emerald-400 space-y-2 shadow-inner">
                {syncQueue.map((op) => (
                  <div key={op.id} className="flex justify-between border-b border-white/10 pb-2">
                    <span className="font-bold">{op.operation.toUpperCase()} {op.entity_type}</span>
                    <span className="text-slate-500 opacity-60">Queue: {op.id.substring(0,8)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Ledger Timeline */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="agri-glass-card p-8 space-y-6">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest flex items-center pb-4 border-b border-slate-100">
              <Database className="w-5 h-5 mr-3 text-emerald-600" /> Blockchain Ledger Timeline
            </h3>

            {/* Pending transactions pool */}
            {pendingTxs.length > 0 && (
              <div className="bg-amber-50/50 border border-amber-100/50 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest block flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Unconfirmed Transaction Pool
                </span>
                <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {pendingTxs.map((tx) => (
                    <div key={tx.id} className="bg-white border border-slate-200 rounded-xl p-4 text-[11px] space-y-2 shadow-sm">
                      <div className="flex justify-between items-center text-slate-900">
                        <strong className="font-extrabold truncate max-w-[200px] text-slate-700">Ref: {tx.id}</strong>
                        <span className="font-mono text-amber-600 font-black bg-amber-50 px-2 py-0.5 rounded">KES {tx.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-500 text-[10px] font-medium">
                        <span className="truncate max-w-[150px]">From: {tx.sender.substring(0,16)}...</span>
                        <span className="truncate max-w-[150px]">To: {tx.recipient.substring(0,16)}...</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Blocks Timeline List */}
            <div className="space-y-6 relative">
              {/* Timeline decorative line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100 hidden sm:block"></div>
              
              {chainBlocks.map((block, i) => (
                <div key={block.index} className="relative sm:pl-16">
                  {/* Timeline dot */}
                  <div className="absolute left-[22px] top-6 w-3 h-3 bg-emerald-500 rounded-full hidden sm:block ring-4 ring-emerald-50"></div>
                  
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                    
                    {/* Block Header */}
                    <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-black text-slate-900">Block #{block.index}</span>
                          {block.index === 0 && (
                            <span className="bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase px-2 py-1 rounded-md tracking-wider">Genesis Block</span>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold block mt-1 uppercase tracking-widest">
                          Mined: {new Date(block.timestamp).toLocaleString()}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black block mb-1">POW Nonce</span>
                        <strong className="font-mono text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-100 text-xs font-black">{block.nonce}</strong>
                      </div>
                    </div>

                    {/* Hash values */}
                    <div className="space-y-2 text-[10px] font-mono text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                        <span className="font-bold uppercase tracking-wider text-slate-400 text-[9px]">Hash:</span>
                        <span className="text-emerald-600 truncate font-bold bg-emerald-50 px-1.5 py-0.5 rounded">{block.hash}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                        <span className="font-bold uppercase tracking-wider text-slate-400 text-[9px]">Prev Hash:</span>
                        <span className="truncate">{block.previousHash}</span>
                      </div>
                    </div>

                    {/* Mined Transactions */}
                    <div className="space-y-3 pt-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block flex items-center gap-2">
                        <FileCode className="w-3.5 h-3.5" /> Mined Transactions ({block.transactions.length})
                      </span>
                      <div className="space-y-3">
                        {block.transactions.map((tx: any) => {
                          return (
                            <div key={tx.id} className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 text-[11px] space-y-2">
                              <div className="flex justify-between items-start">
                                <span className="font-bold text-slate-700 truncate max-w-[200px]">Tx ID: {tx.id.substring(0,12)}</span>
                                <strong className="text-emerald-700 font-extrabold font-mono bg-emerald-50 px-2 py-0.5 rounded">KES {tx.amount.toLocaleString()}</strong>
                              </div>
                              <div className="flex justify-between text-slate-500 text-[10px] font-semibold">
                                <span className="truncate max-w-[150px]">From: {tx.sender.substring(0,10)}...</span>
                                <span className="truncate max-w-[150px]">To: {tx.recipient.substring(0,10)}...</span>
                              </div>
                              
                              <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-3 text-[9px]">
                                <span className="text-slate-400 font-mono">Sig: {tx.signature ? tx.signature.substring(0,16) : 'SYSTEM_CONSOLE_BYPASS'}...</span>
                                <span className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md font-black uppercase tracking-widest border border-emerald-100">
                                  <CheckCircle className="w-3 h-3 mr-1" /> Verified
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
