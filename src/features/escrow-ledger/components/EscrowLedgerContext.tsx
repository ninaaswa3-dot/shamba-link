import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ContractNode {
  id: string;
  type: 'trigger' | 'condition' | 'action';
  label: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

export interface ContractEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface CryptoLog {
  id: string;
  timestamp: string;
  nodeId: string;
  action: string;
  hash: string;
  status: 'pending' | 'verified' | 'rejected';
}

export interface PayoutData {
  id: string;
  date: string;
  amountKsh: number;
  amountUsd: number;
  amountUsdc: number;
  recipient: string;
  status: 'processing' | 'completed' | 'failed';
}

interface EscrowLedgerState {
  nodes: ContractNode[];
  edges: ContractEdge[];
  logs: CryptoLog[];
  payouts: PayoutData[];
  selectedContractId: string | null;
  addNode: (node: ContractNode) => void;
  updateNodePosition: (id: string, position: { x: number; y: number }) => void;
  addEdge: (edge: ContractEdge) => void;
  addLog: (log: CryptoLog) => void;
  setSelectedContract: (id: string | null) => void;
}

const defaultState: EscrowLedgerState = {
  nodes: [
    { id: 'node-1', type: 'trigger', label: 'Produce Received', config: {}, position: { x: 50, y: 50 } },
    { id: 'node-2', type: 'condition', label: 'Quality > 90%', config: {}, position: { x: 250, y: 150 } },
    { id: 'node-3', type: 'action', label: 'Release Funds', config: {}, position: { x: 450, y: 250 } },
  ],
  edges: [
    { id: 'edge-1', source: 'node-1', target: 'node-2' },
    { id: 'edge-2', source: 'node-2', target: 'node-3' },
  ],
  logs: [
    { id: 'log-1', timestamp: new Date().toISOString(), nodeId: 'validator-nbi-01', action: 'SIGN_BLOCK', hash: '0x39f...8a1b', status: 'verified' },
    { id: 'log-2', timestamp: new Date(Date.now() - 5000).toISOString(), nodeId: 'validator-msa-04', action: 'VERIFY_ESCROW', hash: '0x11c...99df', status: 'verified' },
  ],
  payouts: [
    { id: 'po-1', date: '2026-07-20', amountKsh: 45000, amountUsd: 310.34, amountUsdc: 310.00, recipient: 'farmer-1', status: 'completed' },
    { id: 'po-2', date: '2026-07-21', amountKsh: 120000, amountUsd: 827.58, amountUsdc: 827.00, recipient: 'coop-central', status: 'processing' },
  ],
  selectedContractId: null,
  addNode: () => {},
  updateNodePosition: () => {},
  addEdge: () => {},
  addLog: () => {},
  setSelectedContract: () => {},
};

const EscrowLedgerContext = createContext<EscrowLedgerState>(defaultState);

export const EscrowLedgerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [nodes, setNodes] = useState<ContractNode[]>(defaultState.nodes);
  const [edges, setEdges] = useState<ContractEdge[]>(defaultState.edges);
  const [logs, setLogs] = useState<CryptoLog[]>(defaultState.logs);
  const [payouts, setPayouts] = useState<PayoutData[]>(defaultState.payouts);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);

  const addNode = (node: ContractNode) => setNodes((prev) => [...prev, node]);
  const updateNodePosition = (id: string, position: { x: number; y: number }) => {
    setNodes((prev) => prev.map((n) => n.id === id ? { ...n, position } : n));
  };
  const addEdge = (edge: ContractEdge) => setEdges((prev) => [...prev, edge]);
  const addLog = (log: CryptoLog) => setLogs((prev) => [log, ...prev]);
  const setSelectedContract = (id: string | null) => setSelectedContractId(id);

  return (
    <EscrowLedgerContext.Provider value={{
      nodes, edges, logs, payouts, selectedContractId,
      addNode, updateNodePosition, addEdge, addLog, setSelectedContract
    }}>
      {children}
    </EscrowLedgerContext.Provider>
  );
};

export const useEscrowLedger = () => useContext(EscrowLedgerContext);
