import React from 'react';
import { EscrowLedgerProvider } from './EscrowLedgerContext';
import { SmartContractFlowchartBuilder } from './SmartContractFlowchartBuilder';
import { MultiCurrencyPayoutChart } from './MultiCurrencyPayoutChart';
import { CryptographicSignatureLog } from './CryptographicSignatureLog';
import { TokenomicsPanel } from './TokenomicsPanel';
import { motion } from 'motion/react';

export const LedgerDashboardGrid: React.FC = () => {
  return (
    <EscrowLedgerProvider>
      <div className="space-y-6">
        {/* Top Row: Tokenomics and Flowchart Builder */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="xl:col-span-4"
          >
            <TokenomicsPanel />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="xl:col-span-8"
          >
            <SmartContractFlowchartBuilder />
          </motion.div>
        </div>

        {/* Bottom Row: Multi-currency Data Grid and Signatures */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="xl:col-span-8 h-[500px]"
          >
            <MultiCurrencyPayoutChart />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="xl:col-span-4 h-[500px]"
          >
            <CryptographicSignatureLog />
          </motion.div>
        </div>
      </div>
    </EscrowLedgerProvider>
  );
};
