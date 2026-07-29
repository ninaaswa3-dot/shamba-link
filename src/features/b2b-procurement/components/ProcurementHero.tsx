import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ProcurementHero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[600px] rounded-xl overflow-hidden shadow-2xl mb-12 group">
      {/* HD Unsplash Image representing logistics and agriculture */}
      <img 
        src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=2944&auto=format&fit=crop" 
        alt="Agriculture Logistics HD" 
        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center p-12">
        <div className="max-w-3xl agri-glass-card p-10 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-white text-sm font-bold uppercase tracking-wider">Live Market Data</span>
          </div>
          
          <h1 className="text-6xl font-extrabold mb-6 agri-gradient-text tracking-tight leading-tight">
            Next-Gen B2B Procurement
          </h1>
          
          <p className="text-xl text-gray-200 mb-10 leading-relaxed font-medium">
            Streamline your agricultural supply chain with real-time Request for Quotation (RFQ) management, smart matching, and automated logistics tracking. Experience the premium standard of bulk sourcing.
          </p>
          
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/platform/procurement/rfq')}
              className="FreshButton bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-1 flex items-center gap-3 text-lg cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Create New RFQ
            </button>
            <button 
              onClick={() => navigate('/platform/dashboard')}
              className="FreshButton bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-lg font-bold transition-all backdrop-blur-sm flex items-center gap-3 text-lg hover:border-white/50 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
              View Analytics
            </button>
          </div>
        </div>
        
        {/* KPI Cards inside the hero */}
        <div className="absolute bottom-10 right-10 flex gap-6">
          <div className="agri-glass-card p-6 rounded-xl border border-white/10 min-w-[220px] shadow-2xl backdrop-blur-lg transform hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-between items-start mb-2">
              <p className="text-gray-300 text-sm font-bold uppercase tracking-wider">Active RFQs</p>
              <div className="p-2 bg-green-500/20 rounded-lg">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </div>
            </div>
            <p className="text-5xl font-black text-white tracking-tighter">1,284</p>
            <div className="flex items-center gap-2 mt-3 text-green-400 font-bold bg-green-400/10 inline-flex px-3 py-1 rounded-full text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              12% this week
            </div>
          </div>
          
          <div className="agri-glass-card p-6 rounded-xl border border-white/10 min-w-[220px] shadow-2xl backdrop-blur-lg transform hover:-translate-y-2 transition-transform duration-300 delay-75">
            <div className="flex justify-between items-start mb-2">
              <p className="text-gray-300 text-sm font-bold uppercase tracking-wider">Fulfillment Rate</p>
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
            </div>
            <p className="text-5xl font-black text-white tracking-tighter">98.5%</p>
            <div className="flex items-center gap-2 mt-3 text-emerald-400 font-bold bg-emerald-400/10 inline-flex px-3 py-1 rounded-full text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              2.1% this week
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
