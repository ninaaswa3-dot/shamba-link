import React, { useState } from "react";
import { FreshButton } from '../../../core/design-system/fresh/FreshButton';
import { FreshCard } from '../../../core/design-system/fresh/FreshCard';
import { FreshBadge } from '../../../core/design-system/fresh/FreshBadge';


export interface RoutingPanelProps0 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel0: React.FC<RoutingPanelProps0> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 0 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps1 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel1: React.FC<RoutingPanelProps1> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 1 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps2 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel2: React.FC<RoutingPanelProps2> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 2 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps3 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel3: React.FC<RoutingPanelProps3> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 3 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps4 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel4: React.FC<RoutingPanelProps4> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 4 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps5 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel5: React.FC<RoutingPanelProps5> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 5 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps6 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel6: React.FC<RoutingPanelProps6> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 6 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps7 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel7: React.FC<RoutingPanelProps7> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 7 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps8 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel8: React.FC<RoutingPanelProps8> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 8 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps9 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel9: React.FC<RoutingPanelProps9> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 9 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps10 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel10: React.FC<RoutingPanelProps10> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 10 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps11 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel11: React.FC<RoutingPanelProps11> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 11 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps12 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel12: React.FC<RoutingPanelProps12> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 12 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps13 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel13: React.FC<RoutingPanelProps13> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 13 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps14 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel14: React.FC<RoutingPanelProps14> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 14 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps15 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel15: React.FC<RoutingPanelProps15> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 15 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps16 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel16: React.FC<RoutingPanelProps16> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 16 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps17 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel17: React.FC<RoutingPanelProps17> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 17 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps18 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel18: React.FC<RoutingPanelProps18> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 18 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps19 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel19: React.FC<RoutingPanelProps19> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 19 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps20 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel20: React.FC<RoutingPanelProps20> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 20 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps21 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel21: React.FC<RoutingPanelProps21> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 21 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps22 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel22: React.FC<RoutingPanelProps22> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 22 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps23 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel23: React.FC<RoutingPanelProps23> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 23 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps24 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel24: React.FC<RoutingPanelProps24> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 24 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps25 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel25: React.FC<RoutingPanelProps25> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 25 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps26 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel26: React.FC<RoutingPanelProps26> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 26 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps27 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel27: React.FC<RoutingPanelProps27> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 27 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps28 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel28: React.FC<RoutingPanelProps28> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 28 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps29 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel29: React.FC<RoutingPanelProps29> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 29 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps30 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel30: React.FC<RoutingPanelProps30> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 30 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps31 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel31: React.FC<RoutingPanelProps31> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 31 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps32 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel32: React.FC<RoutingPanelProps32> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 32 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps33 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel33: React.FC<RoutingPanelProps33> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 33 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps34 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel34: React.FC<RoutingPanelProps34> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 34 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps35 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel35: React.FC<RoutingPanelProps35> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 35 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps36 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel36: React.FC<RoutingPanelProps36> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 36 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps37 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel37: React.FC<RoutingPanelProps37> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 37 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps38 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel38: React.FC<RoutingPanelProps38> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 38 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps39 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel39: React.FC<RoutingPanelProps39> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 39 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps40 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel40: React.FC<RoutingPanelProps40> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 40 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps41 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel41: React.FC<RoutingPanelProps41> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 41 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps42 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel42: React.FC<RoutingPanelProps42> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 42 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps43 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel43: React.FC<RoutingPanelProps43> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 43 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps44 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel44: React.FC<RoutingPanelProps44> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 44 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps45 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel45: React.FC<RoutingPanelProps45> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 45 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps46 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel46: React.FC<RoutingPanelProps46> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 46 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps47 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel47: React.FC<RoutingPanelProps47> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 47 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps48 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel48: React.FC<RoutingPanelProps48> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 48 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps49 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel49: React.FC<RoutingPanelProps49> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 49 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps50 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel50: React.FC<RoutingPanelProps50> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 50 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps51 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel51: React.FC<RoutingPanelProps51> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 51 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps52 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel52: React.FC<RoutingPanelProps52> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 52 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps53 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel53: React.FC<RoutingPanelProps53> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 53 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps54 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel54: React.FC<RoutingPanelProps54> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 54 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps55 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel55: React.FC<RoutingPanelProps55> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 55 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps56 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel56: React.FC<RoutingPanelProps56> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 56 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps57 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel57: React.FC<RoutingPanelProps57> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 57 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps58 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel58: React.FC<RoutingPanelProps58> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 58 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps59 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel59: React.FC<RoutingPanelProps59> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 59 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps60 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel60: React.FC<RoutingPanelProps60> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 60 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps61 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel61: React.FC<RoutingPanelProps61> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 61 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps62 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel62: React.FC<RoutingPanelProps62> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 62 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps63 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel63: React.FC<RoutingPanelProps63> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 63 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps64 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel64: React.FC<RoutingPanelProps64> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 64 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps65 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel65: React.FC<RoutingPanelProps65> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 65 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps66 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel66: React.FC<RoutingPanelProps66> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 66 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps67 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel67: React.FC<RoutingPanelProps67> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 67 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps68 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel68: React.FC<RoutingPanelProps68> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 68 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps69 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel69: React.FC<RoutingPanelProps69> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 69 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps70 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel70: React.FC<RoutingPanelProps70> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 70 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps71 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel71: React.FC<RoutingPanelProps71> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 71 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps72 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel72: React.FC<RoutingPanelProps72> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 72 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps73 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel73: React.FC<RoutingPanelProps73> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 73 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps74 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel74: React.FC<RoutingPanelProps74> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 74 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps75 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel75: React.FC<RoutingPanelProps75> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 75 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps76 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel76: React.FC<RoutingPanelProps76> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 76 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps77 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel77: React.FC<RoutingPanelProps77> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 77 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps78 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel78: React.FC<RoutingPanelProps78> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 78 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps79 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel79: React.FC<RoutingPanelProps79> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 79 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps80 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel80: React.FC<RoutingPanelProps80> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 80 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps81 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel81: React.FC<RoutingPanelProps81> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 81 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps82 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel82: React.FC<RoutingPanelProps82> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 82 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps83 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel83: React.FC<RoutingPanelProps83> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 83 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps84 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel84: React.FC<RoutingPanelProps84> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 84 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps85 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel85: React.FC<RoutingPanelProps85> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 85 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps86 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel86: React.FC<RoutingPanelProps86> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 86 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps87 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel87: React.FC<RoutingPanelProps87> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 87 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps88 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel88: React.FC<RoutingPanelProps88> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 88 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps89 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel89: React.FC<RoutingPanelProps89> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 89 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps90 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel90: React.FC<RoutingPanelProps90> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 90 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps91 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel91: React.FC<RoutingPanelProps91> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 91 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps92 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel92: React.FC<RoutingPanelProps92> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 92 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps93 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel93: React.FC<RoutingPanelProps93> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 93 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps94 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel94: React.FC<RoutingPanelProps94> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 94 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps95 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel95: React.FC<RoutingPanelProps95> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 95 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps96 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel96: React.FC<RoutingPanelProps96> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 96 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps97 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel97: React.FC<RoutingPanelProps97> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 97 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps98 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel98: React.FC<RoutingPanelProps98> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 98 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps99 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel99: React.FC<RoutingPanelProps99> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 99 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps100 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel100: React.FC<RoutingPanelProps100> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 100 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps101 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel101: React.FC<RoutingPanelProps101> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 101 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps102 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel102: React.FC<RoutingPanelProps102> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 102 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps103 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel103: React.FC<RoutingPanelProps103> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 103 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps104 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel104: React.FC<RoutingPanelProps104> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 104 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps105 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel105: React.FC<RoutingPanelProps105> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 105 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps106 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel106: React.FC<RoutingPanelProps106> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 106 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps107 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel107: React.FC<RoutingPanelProps107> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 107 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps108 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel108: React.FC<RoutingPanelProps108> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 108 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps109 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel109: React.FC<RoutingPanelProps109> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 109 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps110 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel110: React.FC<RoutingPanelProps110> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 110 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps111 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel111: React.FC<RoutingPanelProps111> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 111 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps112 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel112: React.FC<RoutingPanelProps112> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 112 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps113 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel113: React.FC<RoutingPanelProps113> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 113 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps114 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel114: React.FC<RoutingPanelProps114> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 114 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps115 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel115: React.FC<RoutingPanelProps115> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 115 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps116 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel116: React.FC<RoutingPanelProps116> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 116 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps117 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel117: React.FC<RoutingPanelProps117> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 117 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps118 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel118: React.FC<RoutingPanelProps118> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 118 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps119 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel119: React.FC<RoutingPanelProps119> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 119 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps120 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel120: React.FC<RoutingPanelProps120> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 120 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps121 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel121: React.FC<RoutingPanelProps121> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 121 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps122 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel122: React.FC<RoutingPanelProps122> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 122 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps123 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel123: React.FC<RoutingPanelProps123> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 123 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps124 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel124: React.FC<RoutingPanelProps124> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 124 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps125 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel125: React.FC<RoutingPanelProps125> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 125 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps126 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel126: React.FC<RoutingPanelProps126> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 126 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps127 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel127: React.FC<RoutingPanelProps127> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 127 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps128 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel128: React.FC<RoutingPanelProps128> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 128 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps129 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel129: React.FC<RoutingPanelProps129> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 129 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps130 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel130: React.FC<RoutingPanelProps130> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 130 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps131 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel131: React.FC<RoutingPanelProps131> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 131 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps132 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel132: React.FC<RoutingPanelProps132> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 132 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps133 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel133: React.FC<RoutingPanelProps133> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 133 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps134 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel134: React.FC<RoutingPanelProps134> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 134 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps135 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel135: React.FC<RoutingPanelProps135> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 135 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps136 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel136: React.FC<RoutingPanelProps136> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 136 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps137 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel137: React.FC<RoutingPanelProps137> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 137 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps138 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel138: React.FC<RoutingPanelProps138> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 138 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps139 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel139: React.FC<RoutingPanelProps139> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 139 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps140 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel140: React.FC<RoutingPanelProps140> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 140 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps141 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel141: React.FC<RoutingPanelProps141> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 141 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps142 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel142: React.FC<RoutingPanelProps142> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 142 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps143 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel143: React.FC<RoutingPanelProps143> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 143 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps144 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel144: React.FC<RoutingPanelProps144> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 144 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps145 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel145: React.FC<RoutingPanelProps145> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 145 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps146 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel146: React.FC<RoutingPanelProps146> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 146 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps147 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel147: React.FC<RoutingPanelProps147> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 147 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps148 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel148: React.FC<RoutingPanelProps148> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 148 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps149 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel149: React.FC<RoutingPanelProps149> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 149 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps150 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel150: React.FC<RoutingPanelProps150> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 150 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps151 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel151: React.FC<RoutingPanelProps151> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 151 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps152 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel152: React.FC<RoutingPanelProps152> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 152 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps153 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel153: React.FC<RoutingPanelProps153> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 153 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps154 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel154: React.FC<RoutingPanelProps154> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 154 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps155 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel155: React.FC<RoutingPanelProps155> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 155 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps156 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel156: React.FC<RoutingPanelProps156> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 156 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps157 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel157: React.FC<RoutingPanelProps157> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 157 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps158 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel158: React.FC<RoutingPanelProps158> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 158 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps159 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel159: React.FC<RoutingPanelProps159> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 159 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps160 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel160: React.FC<RoutingPanelProps160> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 160 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps161 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel161: React.FC<RoutingPanelProps161> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 161 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps162 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel162: React.FC<RoutingPanelProps162> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 162 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps163 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel163: React.FC<RoutingPanelProps163> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 163 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps164 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel164: React.FC<RoutingPanelProps164> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 164 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps165 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel165: React.FC<RoutingPanelProps165> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 165 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps166 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel166: React.FC<RoutingPanelProps166> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 166 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps167 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel167: React.FC<RoutingPanelProps167> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 167 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps168 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel168: React.FC<RoutingPanelProps168> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 168 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps169 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel169: React.FC<RoutingPanelProps169> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 169 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps170 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel170: React.FC<RoutingPanelProps170> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 170 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps171 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel171: React.FC<RoutingPanelProps171> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 171 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps172 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel172: React.FC<RoutingPanelProps172> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 172 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps173 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel173: React.FC<RoutingPanelProps173> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 173 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps174 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel174: React.FC<RoutingPanelProps174> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 174 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps175 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel175: React.FC<RoutingPanelProps175> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 175 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps176 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel176: React.FC<RoutingPanelProps176> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 176 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps177 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel177: React.FC<RoutingPanelProps177> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 177 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps178 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel178: React.FC<RoutingPanelProps178> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 178 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps179 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel179: React.FC<RoutingPanelProps179> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 179 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps180 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel180: React.FC<RoutingPanelProps180> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 180 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps181 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel181: React.FC<RoutingPanelProps181> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 181 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps182 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel182: React.FC<RoutingPanelProps182> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 182 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps183 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel183: React.FC<RoutingPanelProps183> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 183 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps184 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel184: React.FC<RoutingPanelProps184> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 184 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps185 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel185: React.FC<RoutingPanelProps185> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 185 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps186 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel186: React.FC<RoutingPanelProps186> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 186 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps187 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel187: React.FC<RoutingPanelProps187> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 187 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps188 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel188: React.FC<RoutingPanelProps188> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 188 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps189 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel189: React.FC<RoutingPanelProps189> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 189 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps190 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel190: React.FC<RoutingPanelProps190> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 190 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps191 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel191: React.FC<RoutingPanelProps191> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 191 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps192 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel192: React.FC<RoutingPanelProps192> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 192 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps193 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel193: React.FC<RoutingPanelProps193> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 193 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps194 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel194: React.FC<RoutingPanelProps194> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 194 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps195 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel195: React.FC<RoutingPanelProps195> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 195 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps196 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel196: React.FC<RoutingPanelProps196> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 196 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps197 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel197: React.FC<RoutingPanelProps197> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 197 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps198 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel198: React.FC<RoutingPanelProps198> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 198 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps199 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel199: React.FC<RoutingPanelProps199> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 199 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps200 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel200: React.FC<RoutingPanelProps200> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 200 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps201 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel201: React.FC<RoutingPanelProps201> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 201 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps202 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel202: React.FC<RoutingPanelProps202> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 202 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps203 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel203: React.FC<RoutingPanelProps203> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 203 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps204 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel204: React.FC<RoutingPanelProps204> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 204 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps205 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel205: React.FC<RoutingPanelProps205> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 205 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps206 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel206: React.FC<RoutingPanelProps206> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 206 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps207 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel207: React.FC<RoutingPanelProps207> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 207 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps208 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel208: React.FC<RoutingPanelProps208> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 208 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps209 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel209: React.FC<RoutingPanelProps209> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 209 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps210 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel210: React.FC<RoutingPanelProps210> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 210 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps211 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel211: React.FC<RoutingPanelProps211> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 211 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps212 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel212: React.FC<RoutingPanelProps212> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 212 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps213 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel213: React.FC<RoutingPanelProps213> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 213 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps214 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel214: React.FC<RoutingPanelProps214> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 214 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps215 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel215: React.FC<RoutingPanelProps215> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 215 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps216 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel216: React.FC<RoutingPanelProps216> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 216 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps217 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel217: React.FC<RoutingPanelProps217> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 217 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps218 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel218: React.FC<RoutingPanelProps218> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 218 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps219 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel219: React.FC<RoutingPanelProps219> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 219 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps220 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel220: React.FC<RoutingPanelProps220> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 220 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps221 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel221: React.FC<RoutingPanelProps221> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 221 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps222 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel222: React.FC<RoutingPanelProps222> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 222 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps223 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel223: React.FC<RoutingPanelProps223> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 223 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps224 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel224: React.FC<RoutingPanelProps224> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 224 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps225 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel225: React.FC<RoutingPanelProps225> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 225 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps226 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel226: React.FC<RoutingPanelProps226> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 226 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps227 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel227: React.FC<RoutingPanelProps227> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 227 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps228 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel228: React.FC<RoutingPanelProps228> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 228 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps229 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel229: React.FC<RoutingPanelProps229> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 229 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps230 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel230: React.FC<RoutingPanelProps230> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 230 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps231 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel231: React.FC<RoutingPanelProps231> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 231 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps232 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel232: React.FC<RoutingPanelProps232> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 232 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps233 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel233: React.FC<RoutingPanelProps233> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 233 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps234 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel234: React.FC<RoutingPanelProps234> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 234 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps235 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel235: React.FC<RoutingPanelProps235> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 235 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps236 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel236: React.FC<RoutingPanelProps236> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 236 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps237 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel237: React.FC<RoutingPanelProps237> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 237 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps238 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel238: React.FC<RoutingPanelProps238> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 238 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps239 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel239: React.FC<RoutingPanelProps239> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 239 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps240 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel240: React.FC<RoutingPanelProps240> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 240 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps241 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel241: React.FC<RoutingPanelProps241> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 241 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps242 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel242: React.FC<RoutingPanelProps242> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 242 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps243 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel243: React.FC<RoutingPanelProps243> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 243 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps244 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel244: React.FC<RoutingPanelProps244> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 244 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps245 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel245: React.FC<RoutingPanelProps245> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 245 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps246 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel246: React.FC<RoutingPanelProps246> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 246 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps247 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel247: React.FC<RoutingPanelProps247> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 247 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps248 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel248: React.FC<RoutingPanelProps248> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 248 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};

export interface RoutingPanelProps249 {
    routeId: string;
    waypoints: string[];
    driverId: string;
}

export const RoutingPanel249: React.FC<RoutingPanelProps249> = (props) => {
    const [assigned, setAssigned] = useState(false);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-xl font-bold mb-4">Routing Panel 249 - {props.routeId}</h2>
            <FreshCard className="mb-4 bg-white/5 p-4">
                <p className="text-gray-300 mb-2">Driver: {props.driverId}</p>
                <p className="text-gray-300 mb-2">Waypoints:</p>
                <ul className="list-disc list-inside text-white font-mono text-sm">
                    {props.waypoints.map((wp, idx) => <li key={idx}>{wp}</li>)}
                </ul>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => setAssigned(true)}>
                    {assigned ? "Reassign Route" : "Assign Route"}
                </FreshButton>
                <FreshBadge variant={assigned ? "success" : "warning"}>
                    {assigned ? "Assigned" : "Pending Assignment"}
                </FreshBadge>
            </div>
        </div>
    );
};
