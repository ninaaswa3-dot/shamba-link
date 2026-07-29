import React from 'react';
import { FreshCard } from '../../../core/design-system/fresh/FreshCard';
import { FreshBadge } from '../../../core/design-system/fresh/FreshBadge';
import { FreshButton } from '../../../core/design-system/fresh/FreshButton';
import { Network, Plus, Settings, Play } from 'lucide-react';
import { useEscrowLedger, ContractNode, ContractEdge } from './EscrowLedgerContext';

export const SmartContractFlowchartBuilder: React.FC = () => {
  const { nodes, edges } = useEscrowLedger();

  return (
    <FreshCard className="h-[500px] flex flex-col relative overflow-hidden agri-glass-card p-6 border-emerald-100" variant="glass">
      
      <div className="flex items-center justify-between p-2 z-10">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Network className="w-5 h-5 text-emerald-600" />
            M-PESA Smart Contract Flow Builder
          </h3>
          <p className="text-xs text-slate-500">Visual order settlement & automated release logic for agricultural trades</p>
        </div>
        <div className="flex gap-2">
          <FreshButton variant="outline" size="sm" icon={<Plus className="w-4 h-4" />}>Add Node</FreshButton>
          <FreshButton variant="primary" size="sm" icon={<Play className="w-4 h-4" />}>Deploy Logic</FreshButton>
        </div>
      </div>

      <div className="flex-1 relative mt-4 border border-emerald-100 rounded-2xl bg-white/60 overflow-hidden group">
        {/* Render Edges */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#9ca3af" />
            </marker>
          </defs>
          {edges.map(edge => {
            const sourceNode = nodes.find(n => n.id === edge.source);
            const targetNode = nodes.find(n => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;
            
            const x1 = sourceNode.position.x + 100;
            const y1 = sourceNode.position.y + 40;
            const x2 = targetNode.position.x;
            const y2 = targetNode.position.y + 40;
            
            return (
              <g key={edge.id}>
                <path
                  d={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`}
                  stroke="#4b5563"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrow)"
                  className="group-hover:stroke-purple-500/50 transition-colors duration-500"
                />
              </g>
            );
          })}
        </svg>

        {/* Render Nodes */}
        {nodes.map(node => (
          <div
            key={node.id}
            className={`absolute w-[200px] bg-white/90 border ${
              node.type === 'trigger' ? 'border-teal-500/60' : 
              node.type === 'condition' ? 'border-amber-500/60' : 'border-emerald-500/60'
            } rounded-xl p-3 shadow-lg z-10 cursor-move hover:scale-105 transition-transform`}
            style={{ left: node.position.x, top: node.position.y }}
          >
            <div className="flex justify-between items-center mb-2">
              <FreshBadge variant={node.type === 'trigger' ? 'info' : node.type === 'condition' ? 'warning' : 'success'}>
                {node.type}
              </FreshBadge>
              <button className="text-slate-400 hover:text-slate-700 transition-colors">
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>
            <h4 className="text-sm font-bold text-slate-800 mb-1">{node.label}</h4>
            <div className="text-[10px] text-slate-500 font-mono">ID: {node.id}</div>
          </div>
        ))}
      </div>
    </FreshCard>
  );
};
