
import React, { useState } from 'react';
import { FreshCard } from '../../../../core/design-system/fresh/FreshCard';
import { PricingEngine } from './pricing/PricingEngine';
import { MediaUploadStep } from './media/MediaUploadStep';

export const SellFormWizard: React.FC = () => {
    const [step, setStep] = useState(1);

    return (
        <div className="max-w-7xl mx-auto p-6 space-y-8">
            <div className="flex gap-4 mb-8">
                {[1, 2, 3, 4, 5].map(s => (
                    <div key={s} className={`flex-1 h-2 rounded-full ${step >= s ? 'bg-emerald-500' : 'bg-white/10'}`} />
                ))}
            </div>
            
            {step === 1 && (
                <FreshCard className="agri-glass-card p-8">
                    <h2 className="text-3xl font-bold agri-gradient-text mb-6">Enterprise Basic Info</h2>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Listing Title</label>
                            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" placeholder="e.g. Premium Grade A Arabica Coffee" />
                        </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                        <button onClick={() => setStep(2)} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors">Next Step</button>
                    </div>
                </FreshCard>
            )}

            {step === 2 && (
                <div>
                    <PricingEngine />
                    <div className="mt-8 flex justify-between">
                        <button onClick={() => setStep(1)} className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors">Back</button>
                        <button onClick={() => setStep(3)} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors">Next Step</button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div>
                    <MediaUploadStep />
                    <div className="mt-8 flex justify-between">
                        <button onClick={() => setStep(2)} className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors">Back</button>
                        <button onClick={() => setStep(4)} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors">Next Step</button>
                    </div>
                </div>
            )}
            
            {step === 4 && (
                <FreshCard className="agri-glass-card p-8">
                    <h2 className="text-3xl font-bold agri-gradient-text mb-6">Document Verification Queue</h2>
                    <p className="text-slate-300">Upload your phytosanitary certificates, organic certifications, and export licenses here.</p>
                    <div className="mt-8 flex justify-between">
                        <button onClick={() => setStep(3)} className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors">Back</button>
                        <button onClick={() => setStep(5)} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors">Next Step</button>
                    </div>
                </FreshCard>
            )}

            {step === 5 && (
                <FreshCard className="agri-glass-card p-8 text-center">
                    <h2 className="text-3xl font-bold agri-gradient-text mb-6">Review & Submit</h2>
                    <p className="text-slate-300 mb-8">Deploying this listing will mint a smart contract and register it on the Mavuno escrow ledger.</p>
                    <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/20 transition-all hover:scale-105">Deploy Enterprise Listing</button>
                    <div className="mt-8 flex justify-center">
                        <button onClick={() => setStep(4)} className="px-6 py-3 bg-white/5 hover:bg-white/10 text-slate-400 rounded-lg font-medium transition-colors">Back</button>
                    </div>
                </FreshCard>
            )}
        </div>
    );
};
