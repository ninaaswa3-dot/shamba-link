import React from 'react';
import { PlusCircle, MessageCircle, FileText, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="rounded-[2rem] bg-[#eaf5ee] border border-emerald-200/80 p-6 shadow-lg text-slate-900">
      <h3 className="font-extrabold text-base text-slate-900 mb-4">Quick Farm Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => navigate('/platform/sell')}
          className="flex items-center gap-2 p-3 rounded-xl bg-white border border-emerald-200 text-emerald-900 font-extrabold text-xs hover:bg-[#d1fae5] transition-all cursor-pointer shadow-sm"
        >
          <PlusCircle className="w-4 h-4 text-[#047857]" />
          <span>New Listing</span>
        </button>

        <button 
          onClick={() => navigate('/platform/chat')}
          className="flex items-center gap-2 p-3 rounded-xl bg-white border border-teal-200 text-teal-900 font-extrabold text-xs hover:bg-teal-50 transition-all cursor-pointer shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-teal-700" />
          <span>Check Inbox</span>
        </button>

        <button 
          onClick={() => navigate('/platform/procurement/rfq')}
          className="flex items-center gap-2 p-3 rounded-xl bg-white border border-emerald-200 text-emerald-900 font-extrabold text-xs hover:bg-[#d1fae5] transition-all cursor-pointer shadow-sm"
        >
          <FileText className="w-4 h-4 text-[#047857]" />
          <span>Create RFQ</span>
        </button>

        <button 
          onClick={() => navigate('/platform/farmer')}
          className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200 text-slate-800 font-extrabold text-xs hover:bg-slate-100 transition-all cursor-pointer shadow-sm"
        >
          <Settings className="w-4 h-4 text-slate-600" />
          <span>Farm Settings</span>
        </button>
      </div>
    </div>
  );
};
