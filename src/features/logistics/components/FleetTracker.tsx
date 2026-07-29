import React, { useEffect, useState } from 'react';
import { Card } from '../../../core/design-system/atoms/Card';
import { Typography } from '../../../core/design-system/atoms/Typography';
import { Badge } from '../../../core/design-system/atoms/Badge';
import { Truck, Map as MapIcon, Navigation, SignalHigh, SignalLow, SignalMedium } from 'lucide-react';
import { motion } from 'motion/react';
import { FleetMasterGrid } from './FleetMasterGrid';

// Note: Ensure Leaflet is loaded globally in index.html for this to render correctly
// This is an advanced implementation utilizing leaflet inside React without massive wrapper bloat

export interface FleetVehicle {
  id: string;
  driverName: string;
  status: 'en_route' | 'idle' | 'loading' | 'offline';
  capacity: string;
  currentLat: number;
  currentLng: number;
  destinationLat: number;
  destinationLng: number;
  eta: string;
}

export interface FleetTrackerProps {
  vehicles: FleetVehicle[];
  center: [number, number];
}

export const FleetTracker: React.FC<FleetTrackerProps> = ({ vehicles, center }) => {
  const [mapInstance, setMapInstance] = useState<any>(null);

  useEffect(() => {
    // Only initialize if Leaflet is available and map isn't already initialized
    const L = (window as any).L;
    if (L && !mapInstance) {
      const map = L.map('fleet-map', { zoomControl: false }).setView(center, 9);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      // Add custom zoom control
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      setMapInstance(map);
    }

    return () => {
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, []);

  // Update markers when vehicles change
  useEffect(() => {
    const L = (window as any).L;
    if (!mapInstance || !L) return;

    // Clear existing markers
    mapInstance.eachLayer((layer: any) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        mapInstance.removeLayer(layer);
      }
    });

    vehicles.forEach(vehicle => {
      const color = vehicle.status === 'en_route' ? '#10b981' : 
                   vehicle.status === 'idle' ? '#f59e0b' : 
                   vehicle.status === 'loading' ? '#14b8a6' : '#64748b';
      
      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="position: relative; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; inset: 0; border-radius: 50%; background-color: ${color}; opacity: 0.3; animation: live-ping 2s infinite;"></div>
            <div style="width: 16px; height: 16px; background-color: ${color}; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 4px 10px rgba(0,0,0,0.2); z-index: 10;"></div>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      // Add Vehicle Marker
      const marker = L.marker([vehicle.currentLat, vehicle.currentLng], { icon: customIcon }).addTo(mapInstance);
      
      // Add Popup
      const popupContent = `
        <div style="padding: 4px; min-width: 160px; color: #0f172a;">
          <div style="font-weight: 800; font-size: 14px; margin-bottom: 4px; color: #0f172a;">${vehicle.driverName}</div>
          <div style="color: #475569; font-size: 12px; margin-bottom: 8px;">Capacity: ${vehicle.capacity}</div>
          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 8px;">
            <span style="font-size: 11px; font-weight: 700; color: #10b981;">ETA: ${vehicle.eta}</span>
          </div>
        </div>
      `;
      marker.bindPopup(popupContent, { className: 'custom-popup', closeButton: false });

      // Draw route line if en_route
      if (vehicle.status === 'en_route') {
        const route = [
          [vehicle.currentLat, vehicle.currentLng],
          [vehicle.destinationLat, vehicle.destinationLng]
        ];
        L.polyline(route, {
          color: color,
          weight: 4,
          dashArray: '8, 8',
          opacity: 0.8,
          className: 'animate-[dash_10s_linear_infinite]'
        }).addTo(mapInstance);

        // Destination Marker
        L.circleMarker([vehicle.destinationLat, vehicle.destinationLng], {
          radius: 6,
          fillColor: '#ef4444',
          color: '#fff',
          weight: 2,
          fillOpacity: 1
        }).addTo(mapInstance);
      }
    });

  }, [vehicles, mapInstance]);

  return (
    <Card className="w-full flex flex-col h-[700px] agri-glass-card border-emerald-100 overflow-hidden p-0">
      <div className="p-6 bg-white/90 backdrop-blur-xl border-b border-emerald-100 flex items-center justify-between z-10 relative shadow-sm">
        <div>
          <Typography variant="h3" className="flex items-center gap-3 text-slate-900 font-extrabold">
            <MapIcon className="w-6 h-6 text-emerald-600" />
            47-County Logistics Fleet Tracker
          </Typography>
          <Typography variant="muted" className="mt-1 text-slate-500 font-medium">Real-time GPS telemetry & cold-chain transit across Kenya</Typography>
        </div>
        <div className="flex gap-4">
          <Badge variant="glass" size="lg" className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border-emerald-200">
            <SignalHigh className="w-4 h-4 text-emerald-600" /> Active GPS Signal
          </Badge>
          <div className="bg-slate-50 rounded-xl px-4 py-2 flex items-center gap-4 border border-slate-200">
            <div className="text-center">
              <div className="text-xl font-extrabold text-slate-900">{vehicles.filter(v => v.status === 'en_route').length}</div>
              <div className="text-[10px] text-emerald-700 uppercase tracking-wider font-bold">En Route</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <div className="text-xl font-extrabold text-slate-800">{vehicles.length}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Total Fleet</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 relative bg-emerald-50/20">
        {/* Sidebar */}
        <div className="w-80 border-r border-emerald-100 bg-white/90 backdrop-blur-xl overflow-y-auto z-10 custom-scrollbar absolute left-0 top-0 bottom-0 shadow-lg transition-transform">
          <div className="p-4 space-y-4">
            {vehicles.map((vehicle, idx) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 rounded-2xl border border-emerald-100/80 bg-white/90 hover:bg-emerald-50/60 transition-all cursor-pointer group shadow-sm hover:shadow-md"
                onClick={() => {
                  if (mapInstance && (window as any).L) {
                    mapInstance.flyTo([vehicle.currentLat, vehicle.currentLng], 12, { duration: 1.5 });
                  }
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${
                      vehicle.status === 'en_route' ? 'bg-emerald-100 text-emerald-700' :
                      vehicle.status === 'idle' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <Typography variant="small" className="font-extrabold text-slate-900 block">{vehicle.driverName}</Typography>
                      <Typography variant="muted" className="text-[11px] font-semibold text-slate-400">{vehicle.id}</Typography>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-semibold">Status</span>
                    <span className={`font-bold capitalize ${
                      vehicle.status === 'en_route' ? 'text-emerald-700' : 'text-amber-700'
                    }`}>{vehicle.status.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-semibold">Capacity</span>
                    <span className="text-slate-800 font-bold">{vehicle.capacity}</span>
                  </div>
                  {vehicle.status === 'en_route' && (
                    <div className="flex justify-between items-center text-xs pt-2 border-t border-emerald-100 mt-2">
                      <span className="text-slate-500 flex items-center gap-1 font-semibold"><Navigation className="w-3 h-3 text-emerald-600" /> ETA</span>
                      <span className="text-emerald-700 font-extrabold">{vehicle.eta}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Map Container */}
        <div id="fleet-map" className="w-full h-full" style={{ background: '#f4f8f5' }} />
      </div>
      
      <style>{`
        .custom-popup .leaflet-popup-content-wrapper {
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #0f172a;
          border-radius: 16px;
          box-shadow: 0 12px 30px -5px rgba(16, 185, 129, 0.15);
          backdrop-filter: blur(12px);
        }
        .custom-popup .leaflet-popup-tip {
          background: rgba(255, 255, 255, 0.95);
        }
      `}</style>
      <div className="mt-8">
        <FleetMasterGrid />
      </div>
    </Card>
  );
};
