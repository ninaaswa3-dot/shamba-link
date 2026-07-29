import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card } from '../../../core/design-system/atoms/Card';
import { Typography } from '../../../core/design-system/atoms/Typography';
import { Button } from '../../../core/design-system/atoms/Button';
import { Input } from '../../../core/design-system/atoms/Input';
import { TrendingUp, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export interface Bid {
  id: string;
  buyerName: string;
  amount: number;
  timestamp: Date;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface RealtimeBiddingProps {
  listingId: string;
  currentHighestBid: number;
  startingPrice: number;
  timeRemainingMs: number;
  bids: Bid[];
  onPlaceBid: (amount: number) => Promise<void>;
}

export const RealtimeBidding: React.FC<RealtimeBiddingProps> = ({
  listingId,
  currentHighestBid,
  startingPrice,
  timeRemainingMs,
  bids,
  onPlaceBid,
}) => {
  const [bidAmount, setBidAmount] = useState<string>('');
  const [isBidding, setIsBidding] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeRemainingMs);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms: number) => {
    if (ms <= 0) return 'Auction Ended';
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h}h ${m}m ${sec}s`;
  };

  const handleBidSubmit = async () => {
    const val = parseFloat(bidAmount);
    if (isNaN(val) || val <= currentHighestBid) return;
    
    setIsBidding(true);
    try {
      await onPlaceBid(val);
      setBidAmount('');
    } finally {
      setIsBidding(false);
    }
  };

  const minBid = Math.max(currentHighestBid + 5, startingPrice);

  return (
    <Card className="flex flex-col h-full bg-slate-900 border-emerald-500/20" padding="lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Typography variant="h4" className="text-emerald-400 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" /> Live Auction
          </Typography>
          <Typography variant="muted">Place bids in real-time</Typography>
        </div>
        <div className="text-right">
          <Typography variant="small" className="text-slate-400 mb-1 flex items-center justify-end gap-1">
            <Clock className="w-4 h-4 text-amber-500" /> Time Remaining
          </Typography>
          <Typography variant="h3" className={timeLeft < 60000 ? 'text-rose-500 animate-pulse' : 'text-slate-100'}>
            {formatTime(timeLeft)}
          </Typography>
        </div>
      </div>

      <div className="bg-slate-950 rounded-xl p-6 mb-6 flex items-center justify-between border border-white/5">
        <div>
          <Typography variant="muted" className="uppercase text-xs tracking-widest font-bold">Current Highest</Typography>
          <Typography variant="h2" className="text-emerald-400">KES {currentHighestBid.toLocaleString()}</Typography>
        </div>
        <div className="h-12 w-px bg-white/10" />
        <div className="text-right">
          <Typography variant="muted" className="uppercase text-xs tracking-widest font-bold">Starting Price</Typography>
          <Typography variant="h5" className="text-slate-300">KES {startingPrice.toLocaleString()}</Typography>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar mb-6 -mx-2 px-2 space-y-3">
        <Typography variant="small" className="text-slate-500 mb-2 font-semibold">RECENT BIDS</Typography>
        {bids.length === 0 ? (
          <div className="text-center py-8 text-slate-500 italic">No bids yet. Be the first!</div>
        ) : (
          bids.map((bid, i) => (
            <motion.div
              key={bid.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 border border-slate-700">
                  {bid.buyerName.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <Typography variant="small" className="font-semibold">{bid.buyerName}</Typography>
                  <Typography variant="muted" className="text-xs">
                    {bid.timestamp.toLocaleTimeString()}
                  </Typography>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Typography variant="large" className={i === 0 ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                  KES {bid.amount.toLocaleString()}
                </Typography>
                {i === 0 && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="pt-4 border-t border-white/10 mt-auto">
        <div className="flex gap-3">
          <Input
            type="number"
            placeholder={`Min KES ${minBid.toLocaleString()}`}
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            className="flex-1 text-lg"
            leftIcon={<span className="font-bold text-slate-400">KES</span>}
          />
          <Button
            variant="primary"
            size="lg"
            isLoading={isBidding}
            disabled={timeLeft <= 0 || parseFloat(bidAmount) < minBid || !bidAmount}
            onClick={handleBidSubmit}
          >
            Place Bid
          </Button>
        </div>
        {bidAmount && parseFloat(bidAmount) < minBid && (
          <Typography variant="muted" className="text-rose-400 mt-2 flex items-center gap-1 text-sm">
            <AlertTriangle className="w-4 h-4" /> Bid must be at least KES {minBid}
          </Typography>
        )}
      </div>
    </Card>
  );
};
