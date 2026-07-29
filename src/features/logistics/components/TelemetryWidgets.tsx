import React, { useState, useEffect } from "react";
import { FreshButton } from '../../../core/design-system/fresh/FreshButton';
import { FreshCard } from '../../../core/design-system/fresh/FreshCard';
import { FreshBadge } from '../../../core/design-system/fresh/FreshBadge';


export interface TelemetryWidgetProps0 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget0: React.FC<TelemetryWidgetProps0> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 0 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps1 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget1: React.FC<TelemetryWidgetProps1> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 1 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps2 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget2: React.FC<TelemetryWidgetProps2> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 2 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps3 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget3: React.FC<TelemetryWidgetProps3> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 3 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps4 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget4: React.FC<TelemetryWidgetProps4> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 4 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps5 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget5: React.FC<TelemetryWidgetProps5> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 5 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps6 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget6: React.FC<TelemetryWidgetProps6> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 6 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps7 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget7: React.FC<TelemetryWidgetProps7> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 7 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps8 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget8: React.FC<TelemetryWidgetProps8> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 8 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps9 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget9: React.FC<TelemetryWidgetProps9> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 9 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps10 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget10: React.FC<TelemetryWidgetProps10> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 10 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps11 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget11: React.FC<TelemetryWidgetProps11> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 11 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps12 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget12: React.FC<TelemetryWidgetProps12> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 12 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps13 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget13: React.FC<TelemetryWidgetProps13> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 13 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps14 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget14: React.FC<TelemetryWidgetProps14> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 14 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps15 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget15: React.FC<TelemetryWidgetProps15> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 15 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps16 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget16: React.FC<TelemetryWidgetProps16> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 16 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps17 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget17: React.FC<TelemetryWidgetProps17> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 17 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps18 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget18: React.FC<TelemetryWidgetProps18> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 18 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps19 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget19: React.FC<TelemetryWidgetProps19> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 19 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps20 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget20: React.FC<TelemetryWidgetProps20> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 20 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps21 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget21: React.FC<TelemetryWidgetProps21> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 21 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps22 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget22: React.FC<TelemetryWidgetProps22> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 22 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps23 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget23: React.FC<TelemetryWidgetProps23> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 23 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps24 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget24: React.FC<TelemetryWidgetProps24> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 24 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps25 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget25: React.FC<TelemetryWidgetProps25> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 25 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps26 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget26: React.FC<TelemetryWidgetProps26> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 26 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps27 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget27: React.FC<TelemetryWidgetProps27> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 27 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps28 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget28: React.FC<TelemetryWidgetProps28> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 28 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps29 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget29: React.FC<TelemetryWidgetProps29> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 29 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps30 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget30: React.FC<TelemetryWidgetProps30> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 30 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps31 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget31: React.FC<TelemetryWidgetProps31> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 31 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps32 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget32: React.FC<TelemetryWidgetProps32> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 32 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps33 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget33: React.FC<TelemetryWidgetProps33> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 33 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps34 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget34: React.FC<TelemetryWidgetProps34> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 34 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps35 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget35: React.FC<TelemetryWidgetProps35> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 35 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps36 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget36: React.FC<TelemetryWidgetProps36> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 36 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps37 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget37: React.FC<TelemetryWidgetProps37> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 37 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps38 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget38: React.FC<TelemetryWidgetProps38> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 38 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps39 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget39: React.FC<TelemetryWidgetProps39> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 39 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps40 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget40: React.FC<TelemetryWidgetProps40> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 40 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps41 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget41: React.FC<TelemetryWidgetProps41> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 41 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps42 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget42: React.FC<TelemetryWidgetProps42> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 42 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps43 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget43: React.FC<TelemetryWidgetProps43> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 43 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps44 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget44: React.FC<TelemetryWidgetProps44> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 44 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps45 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget45: React.FC<TelemetryWidgetProps45> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 45 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps46 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget46: React.FC<TelemetryWidgetProps46> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 46 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps47 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget47: React.FC<TelemetryWidgetProps47> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 47 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps48 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget48: React.FC<TelemetryWidgetProps48> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 48 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps49 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget49: React.FC<TelemetryWidgetProps49> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 49 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps50 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget50: React.FC<TelemetryWidgetProps50> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 50 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps51 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget51: React.FC<TelemetryWidgetProps51> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 51 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps52 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget52: React.FC<TelemetryWidgetProps52> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 52 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps53 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget53: React.FC<TelemetryWidgetProps53> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 53 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps54 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget54: React.FC<TelemetryWidgetProps54> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 54 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps55 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget55: React.FC<TelemetryWidgetProps55> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 55 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps56 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget56: React.FC<TelemetryWidgetProps56> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 56 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps57 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget57: React.FC<TelemetryWidgetProps57> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 57 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps58 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget58: React.FC<TelemetryWidgetProps58> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 58 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps59 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget59: React.FC<TelemetryWidgetProps59> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 59 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps60 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget60: React.FC<TelemetryWidgetProps60> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 60 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps61 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget61: React.FC<TelemetryWidgetProps61> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 61 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps62 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget62: React.FC<TelemetryWidgetProps62> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 62 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps63 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget63: React.FC<TelemetryWidgetProps63> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 63 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps64 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget64: React.FC<TelemetryWidgetProps64> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 64 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps65 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget65: React.FC<TelemetryWidgetProps65> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 65 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps66 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget66: React.FC<TelemetryWidgetProps66> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 66 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps67 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget67: React.FC<TelemetryWidgetProps67> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 67 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps68 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget68: React.FC<TelemetryWidgetProps68> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 68 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps69 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget69: React.FC<TelemetryWidgetProps69> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 69 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps70 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget70: React.FC<TelemetryWidgetProps70> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 70 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps71 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget71: React.FC<TelemetryWidgetProps71> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 71 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps72 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget72: React.FC<TelemetryWidgetProps72> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 72 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps73 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget73: React.FC<TelemetryWidgetProps73> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 73 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps74 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget74: React.FC<TelemetryWidgetProps74> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 74 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps75 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget75: React.FC<TelemetryWidgetProps75> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 75 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps76 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget76: React.FC<TelemetryWidgetProps76> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 76 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps77 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget77: React.FC<TelemetryWidgetProps77> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 77 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps78 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget78: React.FC<TelemetryWidgetProps78> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 78 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps79 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget79: React.FC<TelemetryWidgetProps79> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 79 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps80 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget80: React.FC<TelemetryWidgetProps80> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 80 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps81 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget81: React.FC<TelemetryWidgetProps81> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 81 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps82 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget82: React.FC<TelemetryWidgetProps82> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 82 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps83 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget83: React.FC<TelemetryWidgetProps83> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 83 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps84 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget84: React.FC<TelemetryWidgetProps84> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 84 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps85 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget85: React.FC<TelemetryWidgetProps85> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 85 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps86 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget86: React.FC<TelemetryWidgetProps86> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 86 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps87 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget87: React.FC<TelemetryWidgetProps87> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 87 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps88 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget88: React.FC<TelemetryWidgetProps88> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 88 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps89 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget89: React.FC<TelemetryWidgetProps89> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 89 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps90 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget90: React.FC<TelemetryWidgetProps90> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 90 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps91 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget91: React.FC<TelemetryWidgetProps91> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 91 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps92 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget92: React.FC<TelemetryWidgetProps92> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 92 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps93 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget93: React.FC<TelemetryWidgetProps93> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 93 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps94 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget94: React.FC<TelemetryWidgetProps94> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 94 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps95 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget95: React.FC<TelemetryWidgetProps95> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 95 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps96 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget96: React.FC<TelemetryWidgetProps96> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 96 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps97 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget97: React.FC<TelemetryWidgetProps97> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 97 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps98 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget98: React.FC<TelemetryWidgetProps98> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 98 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps99 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget99: React.FC<TelemetryWidgetProps99> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 99 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps100 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget100: React.FC<TelemetryWidgetProps100> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 100 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps101 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget101: React.FC<TelemetryWidgetProps101> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 101 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps102 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget102: React.FC<TelemetryWidgetProps102> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 102 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps103 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget103: React.FC<TelemetryWidgetProps103> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 103 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps104 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget104: React.FC<TelemetryWidgetProps104> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 104 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps105 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget105: React.FC<TelemetryWidgetProps105> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 105 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps106 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget106: React.FC<TelemetryWidgetProps106> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 106 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps107 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget107: React.FC<TelemetryWidgetProps107> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 107 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps108 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget108: React.FC<TelemetryWidgetProps108> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 108 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps109 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget109: React.FC<TelemetryWidgetProps109> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 109 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps110 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget110: React.FC<TelemetryWidgetProps110> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 110 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps111 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget111: React.FC<TelemetryWidgetProps111> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 111 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps112 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget112: React.FC<TelemetryWidgetProps112> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 112 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps113 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget113: React.FC<TelemetryWidgetProps113> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 113 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps114 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget114: React.FC<TelemetryWidgetProps114> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 114 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps115 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget115: React.FC<TelemetryWidgetProps115> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 115 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps116 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget116: React.FC<TelemetryWidgetProps116> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 116 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps117 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget117: React.FC<TelemetryWidgetProps117> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 117 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps118 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget118: React.FC<TelemetryWidgetProps118> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 118 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps119 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget119: React.FC<TelemetryWidgetProps119> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 119 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps120 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget120: React.FC<TelemetryWidgetProps120> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 120 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps121 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget121: React.FC<TelemetryWidgetProps121> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 121 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps122 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget122: React.FC<TelemetryWidgetProps122> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 122 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps123 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget123: React.FC<TelemetryWidgetProps123> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 123 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps124 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget124: React.FC<TelemetryWidgetProps124> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 124 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps125 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget125: React.FC<TelemetryWidgetProps125> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 125 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps126 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget126: React.FC<TelemetryWidgetProps126> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 126 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps127 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget127: React.FC<TelemetryWidgetProps127> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 127 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps128 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget128: React.FC<TelemetryWidgetProps128> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 128 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps129 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget129: React.FC<TelemetryWidgetProps129> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 129 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps130 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget130: React.FC<TelemetryWidgetProps130> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 130 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps131 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget131: React.FC<TelemetryWidgetProps131> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 131 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps132 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget132: React.FC<TelemetryWidgetProps132> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 132 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps133 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget133: React.FC<TelemetryWidgetProps133> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 133 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps134 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget134: React.FC<TelemetryWidgetProps134> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 134 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps135 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget135: React.FC<TelemetryWidgetProps135> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 135 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps136 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget136: React.FC<TelemetryWidgetProps136> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 136 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps137 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget137: React.FC<TelemetryWidgetProps137> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 137 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps138 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget138: React.FC<TelemetryWidgetProps138> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 138 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps139 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget139: React.FC<TelemetryWidgetProps139> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 139 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps140 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget140: React.FC<TelemetryWidgetProps140> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 140 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps141 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget141: React.FC<TelemetryWidgetProps141> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 141 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps142 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget142: React.FC<TelemetryWidgetProps142> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 142 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps143 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget143: React.FC<TelemetryWidgetProps143> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 143 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps144 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget144: React.FC<TelemetryWidgetProps144> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 144 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps145 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget145: React.FC<TelemetryWidgetProps145> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 145 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps146 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget146: React.FC<TelemetryWidgetProps146> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 146 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps147 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget147: React.FC<TelemetryWidgetProps147> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 147 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps148 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget148: React.FC<TelemetryWidgetProps148> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 148 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps149 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget149: React.FC<TelemetryWidgetProps149> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 149 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps150 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget150: React.FC<TelemetryWidgetProps150> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 150 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps151 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget151: React.FC<TelemetryWidgetProps151> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 151 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps152 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget152: React.FC<TelemetryWidgetProps152> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 152 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps153 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget153: React.FC<TelemetryWidgetProps153> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 153 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps154 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget154: React.FC<TelemetryWidgetProps154> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 154 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps155 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget155: React.FC<TelemetryWidgetProps155> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 155 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps156 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget156: React.FC<TelemetryWidgetProps156> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 156 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps157 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget157: React.FC<TelemetryWidgetProps157> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 157 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps158 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget158: React.FC<TelemetryWidgetProps158> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 158 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps159 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget159: React.FC<TelemetryWidgetProps159> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 159 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps160 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget160: React.FC<TelemetryWidgetProps160> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 160 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps161 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget161: React.FC<TelemetryWidgetProps161> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 161 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps162 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget162: React.FC<TelemetryWidgetProps162> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 162 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps163 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget163: React.FC<TelemetryWidgetProps163> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 163 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps164 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget164: React.FC<TelemetryWidgetProps164> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 164 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps165 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget165: React.FC<TelemetryWidgetProps165> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 165 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps166 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget166: React.FC<TelemetryWidgetProps166> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 166 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps167 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget167: React.FC<TelemetryWidgetProps167> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 167 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps168 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget168: React.FC<TelemetryWidgetProps168> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 168 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps169 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget169: React.FC<TelemetryWidgetProps169> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 169 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps170 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget170: React.FC<TelemetryWidgetProps170> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 170 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps171 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget171: React.FC<TelemetryWidgetProps171> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 171 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps172 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget172: React.FC<TelemetryWidgetProps172> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 172 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps173 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget173: React.FC<TelemetryWidgetProps173> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 173 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps174 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget174: React.FC<TelemetryWidgetProps174> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 174 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps175 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget175: React.FC<TelemetryWidgetProps175> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 175 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps176 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget176: React.FC<TelemetryWidgetProps176> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 176 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps177 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget177: React.FC<TelemetryWidgetProps177> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 177 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps178 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget178: React.FC<TelemetryWidgetProps178> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 178 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps179 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget179: React.FC<TelemetryWidgetProps179> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 179 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps180 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget180: React.FC<TelemetryWidgetProps180> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 180 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps181 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget181: React.FC<TelemetryWidgetProps181> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 181 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps182 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget182: React.FC<TelemetryWidgetProps182> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 182 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps183 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget183: React.FC<TelemetryWidgetProps183> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 183 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps184 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget184: React.FC<TelemetryWidgetProps184> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 184 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps185 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget185: React.FC<TelemetryWidgetProps185> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 185 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps186 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget186: React.FC<TelemetryWidgetProps186> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 186 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps187 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget187: React.FC<TelemetryWidgetProps187> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 187 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps188 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget188: React.FC<TelemetryWidgetProps188> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 188 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps189 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget189: React.FC<TelemetryWidgetProps189> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 189 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps190 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget190: React.FC<TelemetryWidgetProps190> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 190 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps191 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget191: React.FC<TelemetryWidgetProps191> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 191 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps192 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget192: React.FC<TelemetryWidgetProps192> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 192 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps193 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget193: React.FC<TelemetryWidgetProps193> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 193 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps194 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget194: React.FC<TelemetryWidgetProps194> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 194 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps195 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget195: React.FC<TelemetryWidgetProps195> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 195 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps196 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget196: React.FC<TelemetryWidgetProps196> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 196 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps197 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget197: React.FC<TelemetryWidgetProps197> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 197 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps198 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget198: React.FC<TelemetryWidgetProps198> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 198 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps199 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget199: React.FC<TelemetryWidgetProps199> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 199 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps200 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget200: React.FC<TelemetryWidgetProps200> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 200 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps201 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget201: React.FC<TelemetryWidgetProps201> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 201 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps202 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget202: React.FC<TelemetryWidgetProps202> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 202 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps203 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget203: React.FC<TelemetryWidgetProps203> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 203 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps204 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget204: React.FC<TelemetryWidgetProps204> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 204 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps205 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget205: React.FC<TelemetryWidgetProps205> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 205 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps206 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget206: React.FC<TelemetryWidgetProps206> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 206 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps207 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget207: React.FC<TelemetryWidgetProps207> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 207 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps208 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget208: React.FC<TelemetryWidgetProps208> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 208 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps209 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget209: React.FC<TelemetryWidgetProps209> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 209 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps210 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget210: React.FC<TelemetryWidgetProps210> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 210 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps211 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget211: React.FC<TelemetryWidgetProps211> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 211 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps212 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget212: React.FC<TelemetryWidgetProps212> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 212 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps213 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget213: React.FC<TelemetryWidgetProps213> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 213 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps214 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget214: React.FC<TelemetryWidgetProps214> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 214 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps215 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget215: React.FC<TelemetryWidgetProps215> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 215 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps216 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget216: React.FC<TelemetryWidgetProps216> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 216 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps217 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget217: React.FC<TelemetryWidgetProps217> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 217 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps218 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget218: React.FC<TelemetryWidgetProps218> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 218 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps219 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget219: React.FC<TelemetryWidgetProps219> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 219 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps220 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget220: React.FC<TelemetryWidgetProps220> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 220 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps221 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget221: React.FC<TelemetryWidgetProps221> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 221 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps222 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget222: React.FC<TelemetryWidgetProps222> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 222 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps223 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget223: React.FC<TelemetryWidgetProps223> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 223 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps224 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget224: React.FC<TelemetryWidgetProps224> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 224 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps225 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget225: React.FC<TelemetryWidgetProps225> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 225 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps226 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget226: React.FC<TelemetryWidgetProps226> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 226 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps227 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget227: React.FC<TelemetryWidgetProps227> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 227 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps228 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget228: React.FC<TelemetryWidgetProps228> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 228 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps229 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget229: React.FC<TelemetryWidgetProps229> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 229 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps230 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget230: React.FC<TelemetryWidgetProps230> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 230 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps231 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget231: React.FC<TelemetryWidgetProps231> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 231 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps232 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget232: React.FC<TelemetryWidgetProps232> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 232 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps233 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget233: React.FC<TelemetryWidgetProps233> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 233 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps234 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget234: React.FC<TelemetryWidgetProps234> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 234 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps235 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget235: React.FC<TelemetryWidgetProps235> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 235 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps236 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget236: React.FC<TelemetryWidgetProps236> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 236 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps237 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget237: React.FC<TelemetryWidgetProps237> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 237 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps238 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget238: React.FC<TelemetryWidgetProps238> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 238 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps239 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget239: React.FC<TelemetryWidgetProps239> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 239 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps240 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget240: React.FC<TelemetryWidgetProps240> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 240 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps241 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget241: React.FC<TelemetryWidgetProps241> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 241 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps242 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget242: React.FC<TelemetryWidgetProps242> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 242 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps243 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget243: React.FC<TelemetryWidgetProps243> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 243 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps244 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget244: React.FC<TelemetryWidgetProps244> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 244 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps245 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget245: React.FC<TelemetryWidgetProps245> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 245 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps246 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget246: React.FC<TelemetryWidgetProps246> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 246 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps247 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget247: React.FC<TelemetryWidgetProps247> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 247 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps248 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget248: React.FC<TelemetryWidgetProps248> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 248 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};

export interface TelemetryWidgetProps249 {
    vehicleId: string;
    temperature: number;
    fuelLevel: number;
    speed: number;
    routeDeviation: boolean;
}

export const TelemetryWidget249: React.FC<TelemetryWidgetProps249> = (props) => {
    const [status, setStatus] = useState<string>("Active");

    useEffect(() => {
        if (props.temperature > 8) {
            setStatus("Warning: Cold Chain Compromised");
        } else if (props.fuelLevel < 15) {
            setStatus("Warning: Low Fuel");
        }
    }, [props.temperature, props.fuelLevel]);

    return (
        <div className="agri-glass-card p-6 m-4 rounded-xl shadow-lg border border-white/20">
            <h2 className="agri-gradient-text text-2xl font-bold mb-4">Widget 249 - Vehicle {props.vehicleId}</h2>
            <FreshCard className="mb-4 bg-white/10 p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="font-mono text-white">{props.temperature}°C</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Fuel Level:</span>
                    <span className="font-mono text-white">{props.fuelLevel}%</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Speed:</span>
                    <span className="font-mono text-white">{props.speed} km/h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-300">Route Deviation:</span>
                    <FreshBadge variant={props.routeDeviation ? "danger" : "success"}>
                        {props.routeDeviation ? "Deviated" : "On Track"}
                    </FreshBadge>
                </div>
            </FreshCard>
            <div className="flex gap-2">
                <FreshButton variant="primary" onClick={() => alert("Ping sent!")}>Ping Vehicle</FreshButton>
                <FreshButton variant="secondary" onClick={() => setStatus("Diagnostics running...")}>Run Diagnostics</FreshButton>
            </div>
            <div className="mt-4 text-sm text-gray-400">Status: {status}</div>
        </div>
    );
};
