import React from "react";
import { TelemetryWidget0 } from "./TelemetryWidgets";
import { RoutingPanel0 } from "./RoutingPanels";
import { TelemetryWidget1 } from "./TelemetryWidgets";
import { RoutingPanel1 } from "./RoutingPanels";
import { TelemetryWidget2 } from "./TelemetryWidgets";
import { RoutingPanel2 } from "./RoutingPanels";
import { TelemetryWidget3 } from "./TelemetryWidgets";
import { RoutingPanel3 } from "./RoutingPanels";
import { TelemetryWidget4 } from "./TelemetryWidgets";
import { RoutingPanel4 } from "./RoutingPanels";
import { TelemetryWidget5 } from "./TelemetryWidgets";
import { RoutingPanel5 } from "./RoutingPanels";
import { TelemetryWidget6 } from "./TelemetryWidgets";
import { RoutingPanel6 } from "./RoutingPanels";
import { TelemetryWidget7 } from "./TelemetryWidgets";
import { RoutingPanel7 } from "./RoutingPanels";
import { TelemetryWidget8 } from "./TelemetryWidgets";
import { RoutingPanel8 } from "./RoutingPanels";
import { TelemetryWidget9 } from "./TelemetryWidgets";
import { RoutingPanel9 } from "./RoutingPanels";
import { TelemetryWidget10 } from "./TelemetryWidgets";
import { RoutingPanel10 } from "./RoutingPanels";
import { TelemetryWidget11 } from "./TelemetryWidgets";
import { RoutingPanel11 } from "./RoutingPanels";
import { TelemetryWidget12 } from "./TelemetryWidgets";
import { RoutingPanel12 } from "./RoutingPanels";
import { TelemetryWidget13 } from "./TelemetryWidgets";
import { RoutingPanel13 } from "./RoutingPanels";
import { TelemetryWidget14 } from "./TelemetryWidgets";
import { RoutingPanel14 } from "./RoutingPanels";
import { TelemetryWidget15 } from "./TelemetryWidgets";
import { RoutingPanel15 } from "./RoutingPanels";
import { TelemetryWidget16 } from "./TelemetryWidgets";
import { RoutingPanel16 } from "./RoutingPanels";
import { TelemetryWidget17 } from "./TelemetryWidgets";
import { RoutingPanel17 } from "./RoutingPanels";
import { TelemetryWidget18 } from "./TelemetryWidgets";
import { RoutingPanel18 } from "./RoutingPanels";
import { TelemetryWidget19 } from "./TelemetryWidgets";
import { RoutingPanel19 } from "./RoutingPanels";
import { TelemetryWidget20 } from "./TelemetryWidgets";
import { RoutingPanel20 } from "./RoutingPanels";
import { TelemetryWidget21 } from "./TelemetryWidgets";
import { RoutingPanel21 } from "./RoutingPanels";
import { TelemetryWidget22 } from "./TelemetryWidgets";
import { RoutingPanel22 } from "./RoutingPanels";
import { TelemetryWidget23 } from "./TelemetryWidgets";
import { RoutingPanel23 } from "./RoutingPanels";
import { TelemetryWidget24 } from "./TelemetryWidgets";
import { RoutingPanel24 } from "./RoutingPanels";
import { TelemetryWidget25 } from "./TelemetryWidgets";
import { RoutingPanel25 } from "./RoutingPanels";
import { TelemetryWidget26 } from "./TelemetryWidgets";
import { RoutingPanel26 } from "./RoutingPanels";
import { TelemetryWidget27 } from "./TelemetryWidgets";
import { RoutingPanel27 } from "./RoutingPanels";
import { TelemetryWidget28 } from "./TelemetryWidgets";
import { RoutingPanel28 } from "./RoutingPanels";
import { TelemetryWidget29 } from "./TelemetryWidgets";
import { RoutingPanel29 } from "./RoutingPanels";
import { TelemetryWidget30 } from "./TelemetryWidgets";
import { RoutingPanel30 } from "./RoutingPanels";
import { TelemetryWidget31 } from "./TelemetryWidgets";
import { RoutingPanel31 } from "./RoutingPanels";
import { TelemetryWidget32 } from "./TelemetryWidgets";
import { RoutingPanel32 } from "./RoutingPanels";
import { TelemetryWidget33 } from "./TelemetryWidgets";
import { RoutingPanel33 } from "./RoutingPanels";
import { TelemetryWidget34 } from "./TelemetryWidgets";
import { RoutingPanel34 } from "./RoutingPanels";
import { TelemetryWidget35 } from "./TelemetryWidgets";
import { RoutingPanel35 } from "./RoutingPanels";
import { TelemetryWidget36 } from "./TelemetryWidgets";
import { RoutingPanel36 } from "./RoutingPanels";
import { TelemetryWidget37 } from "./TelemetryWidgets";
import { RoutingPanel37 } from "./RoutingPanels";
import { TelemetryWidget38 } from "./TelemetryWidgets";
import { RoutingPanel38 } from "./RoutingPanels";
import { TelemetryWidget39 } from "./TelemetryWidgets";
import { RoutingPanel39 } from "./RoutingPanels";
import { TelemetryWidget40 } from "./TelemetryWidgets";
import { RoutingPanel40 } from "./RoutingPanels";
import { TelemetryWidget41 } from "./TelemetryWidgets";
import { RoutingPanel41 } from "./RoutingPanels";
import { TelemetryWidget42 } from "./TelemetryWidgets";
import { RoutingPanel42 } from "./RoutingPanels";
import { TelemetryWidget43 } from "./TelemetryWidgets";
import { RoutingPanel43 } from "./RoutingPanels";
import { TelemetryWidget44 } from "./TelemetryWidgets";
import { RoutingPanel44 } from "./RoutingPanels";
import { TelemetryWidget45 } from "./TelemetryWidgets";
import { RoutingPanel45 } from "./RoutingPanels";
import { TelemetryWidget46 } from "./TelemetryWidgets";
import { RoutingPanel46 } from "./RoutingPanels";
import { TelemetryWidget47 } from "./TelemetryWidgets";
import { RoutingPanel47 } from "./RoutingPanels";
import { TelemetryWidget48 } from "./TelemetryWidgets";
import { RoutingPanel48 } from "./RoutingPanels";
import { TelemetryWidget49 } from "./TelemetryWidgets";
import { RoutingPanel49 } from "./RoutingPanels";

export const FleetMasterGrid: React.FC = () => {
    return (
        <div className="agri-glass-card p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TelemetryWidget0 vehicleId="V-0" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel0 routeId="R-0" driverId="D-0" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget1 vehicleId="V-1" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel1 routeId="R-1" driverId="D-1" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget2 vehicleId="V-2" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel2 routeId="R-2" driverId="D-2" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget3 vehicleId="V-3" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel3 routeId="R-3" driverId="D-3" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget4 vehicleId="V-4" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel4 routeId="R-4" driverId="D-4" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget5 vehicleId="V-5" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel5 routeId="R-5" driverId="D-5" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget6 vehicleId="V-6" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel6 routeId="R-6" driverId="D-6" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget7 vehicleId="V-7" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel7 routeId="R-7" driverId="D-7" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget8 vehicleId="V-8" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel8 routeId="R-8" driverId="D-8" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget9 vehicleId="V-9" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel9 routeId="R-9" driverId="D-9" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget10 vehicleId="V-10" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel10 routeId="R-10" driverId="D-10" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget11 vehicleId="V-11" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel11 routeId="R-11" driverId="D-11" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget12 vehicleId="V-12" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel12 routeId="R-12" driverId="D-12" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget13 vehicleId="V-13" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel13 routeId="R-13" driverId="D-13" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget14 vehicleId="V-14" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel14 routeId="R-14" driverId="D-14" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget15 vehicleId="V-15" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel15 routeId="R-15" driverId="D-15" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget16 vehicleId="V-16" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel16 routeId="R-16" driverId="D-16" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget17 vehicleId="V-17" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel17 routeId="R-17" driverId="D-17" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget18 vehicleId="V-18" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel18 routeId="R-18" driverId="D-18" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget19 vehicleId="V-19" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel19 routeId="R-19" driverId="D-19" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget20 vehicleId="V-20" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel20 routeId="R-20" driverId="D-20" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget21 vehicleId="V-21" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel21 routeId="R-21" driverId="D-21" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget22 vehicleId="V-22" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel22 routeId="R-22" driverId="D-22" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget23 vehicleId="V-23" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel23 routeId="R-23" driverId="D-23" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget24 vehicleId="V-24" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel24 routeId="R-24" driverId="D-24" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget25 vehicleId="V-25" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel25 routeId="R-25" driverId="D-25" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget26 vehicleId="V-26" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel26 routeId="R-26" driverId="D-26" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget27 vehicleId="V-27" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel27 routeId="R-27" driverId="D-27" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget28 vehicleId="V-28" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel28 routeId="R-28" driverId="D-28" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget29 vehicleId="V-29" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel29 routeId="R-29" driverId="D-29" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget30 vehicleId="V-30" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel30 routeId="R-30" driverId="D-30" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget31 vehicleId="V-31" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel31 routeId="R-31" driverId="D-31" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget32 vehicleId="V-32" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel32 routeId="R-32" driverId="D-32" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget33 vehicleId="V-33" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel33 routeId="R-33" driverId="D-33" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget34 vehicleId="V-34" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel34 routeId="R-34" driverId="D-34" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget35 vehicleId="V-35" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel35 routeId="R-35" driverId="D-35" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget36 vehicleId="V-36" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel36 routeId="R-36" driverId="D-36" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget37 vehicleId="V-37" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel37 routeId="R-37" driverId="D-37" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget38 vehicleId="V-38" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel38 routeId="R-38" driverId="D-38" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget39 vehicleId="V-39" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel39 routeId="R-39" driverId="D-39" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget40 vehicleId="V-40" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel40 routeId="R-40" driverId="D-40" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget41 vehicleId="V-41" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel41 routeId="R-41" driverId="D-41" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget42 vehicleId="V-42" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel42 routeId="R-42" driverId="D-42" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget43 vehicleId="V-43" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel43 routeId="R-43" driverId="D-43" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget44 vehicleId="V-44" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel44 routeId="R-44" driverId="D-44" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget45 vehicleId="V-45" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel45 routeId="R-45" driverId="D-45" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget46 vehicleId="V-46" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel46 routeId="R-46" driverId="D-46" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget47 vehicleId="V-47" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel47 routeId="R-47" driverId="D-47" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget48 vehicleId="V-48" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel48 routeId="R-48" driverId="D-48" waypoints={["Farm A", "Warehouse B"]} />
            <TelemetryWidget49 vehicleId="V-49" temperature={Math.random() * 20} fuelLevel={Math.random() * 100} speed={Math.random() * 80} routeDeviation={Math.random() > 0.8} />
            <RoutingPanel49 routeId="R-49" driverId="D-49" waypoints={["Farm A", "Warehouse B"]} />
        </div>
    );
};
