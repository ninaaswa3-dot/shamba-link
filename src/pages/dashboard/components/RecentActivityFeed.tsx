import React from 'react';
import { CheckCircle2, MessageSquare, AlertTriangle, Coins } from 'lucide-react';

export const RecentActivityFeed: React.FC = () => {
  const activities = [
    { id: 1, type: 'message', content: 'New inquiry from Jane Doe regarding "Cobb 500 Broilers"', time: '10 min ago', icon: MessageSquare, color: 'text-teal-700', bg: 'bg-teal-100 border-teal-200' },
    { id: 2, type: 'payment', content: 'Escrow payment of KES 4,500 held for Tomatoes', time: '1 hr ago', icon: Coins, color: 'text-emerald-700', bg: 'bg-[#d1fae5] border-[#a7f3d0]' },
    { id: 3, type: 'status', content: 'Listing "Kienyeji Eggs" approved and live', time: '3 hrs ago', icon: CheckCircle2, color: 'text-emerald-700', bg: 'bg-[#d1fae5] border-[#a7f3d0]' },
    { id: 4, type: 'alert', content: 'Action needed: Update delivery status for Order #892', time: 'Yesterday', icon: AlertTriangle, color: 'text-amber-700', bg: 'bg-amber-100 border-amber-200' },
  ];

  return (
    <div className="rounded-[2rem] bg-[#eaf5ee] border border-emerald-200/80 p-6 shadow-lg text-slate-900 flex-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-extrabold text-base text-slate-900">Recent Activity</h3>
        <button className="text-xs text-[#047857] hover:underline font-extrabold">View all</button>
      </div>

      <div className="space-y-6">
        {activities.map((item, index) => (
          <div key={item.id} className="relative flex gap-4">
            {/* Timeline connector */}
            {index !== activities.length - 1 && (
              <div className="absolute left-5 top-10 bottom-[-24px] w-px bg-emerald-200/80" />
            )}
            
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border ${item.bg}`}>
              <item.icon className={`w-4 h-4 ${item.color}`} />
            </div>
            
            <div className="flex-1 pt-1">
              <p className="text-xs font-bold text-slate-800 leading-snug">{item.content}</p>
              <p className="text-[10px] text-slate-500 font-mono font-semibold mt-1">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
