import React from 'react';
import { SellFormWizard } from '../features/marketplace/components/sell/SellFormWizard';
import { motion } from 'motion/react';
import { PlusCircle, Sparkles } from 'lucide-react';

const SellPage: React.FC = () => {
    return (
        <main className="w-full max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="mb-10 text-center space-y-4">
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-2"
                >
                    <Sparkles className="w-4 h-4" />
                    <span>Global Marketplace Listing</span>
                </motion.div>
                
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                    Create a <span className="text-emerald-600">New Listing</span>
                </h1>
                
                <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">
                    Deploy your agricultural assets to our global network. Complete the verification steps below to launch your product.
                </p>
            </div>

            {/* Main Form Container */}
            <div className="agri-glass-card p-6 md:p-10 border-t-4 border-t-emerald-500 relative overflow-hidden">
                {/* Decorative background accents */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-emerald-100 rounded-full blur-[80px] opacity-60 pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-emerald-100 rounded-full blur-[80px] opacity-60 pointer-events-none" />
                
                <div className="relative z-10">
                    <SellFormWizard />
                </div>
            </div>
            
        </main>
    );
};

export default SellPage;
