// MIT License by @dorianbaffier (KokonutUI)
import React, { memo, useMemo } from "react";
import { motion } from "motion/react";

interface Point {
    x: number;
    y: number;
}

interface PathData {
    id: string;
    d: string;
    opacity: number;
    width: number;
    duration: number;
    delay: number;
}

function generateAestheticPath(index: number, position: number, type: "primary" | "secondary" | "accent"): string {
    const baseAmplitude = type === "primary" ? 150 : type === "secondary" ? 100 : 60;
    const phase = index * 0.2;
    const points: Point[] = [];
    const segments = type === "primary" ? 10 : type === "secondary" ? 8 : 6;
    const startX = 2400; const startY = 800;
    const endX = -2400; const endY = -800 + index * 25;
    
    for (let i = 0; i <= segments; i++) {
        const progress = i / segments;
        const eased = 1 - (1 - progress) ** 2;
        const baseX = startX + (endX - startX) * eased;
        const baseY = startY + (endY - startY) * eased;
        const amplitudeFactor = 1 - eased * 0.3;
        
        const wave1 = Math.sin(progress * Math.PI * 3 + phase) * (baseAmplitude * 0.7 * amplitudeFactor);
        const wave2 = Math.cos(progress * Math.PI * 4 + phase) * (baseAmplitude * 0.3 * amplitudeFactor);
        const wave3 = Math.sin(progress * Math.PI * 2 + phase) * (baseAmplitude * 0.2 * amplitudeFactor);
        
        points.push({ x: baseX * position, y: baseY + wave1 + wave2 + wave3 });
    }
    
    const pathCommands = points.map((point, i) => {
        if (i === 0) return `M ${point.x} ${point.y}`;
        const prev = points[i - 1];
        const tension = 0.4;
        return `C ${prev.x + (point.x - prev.x) * tension} ${prev.y}, ${prev.x + (point.x - prev.x) * (1 - tension)} ${point.y}, ${point.x} ${point.y}`;
    });
    
    return pathCommands.join(" ");
}

const FloatingPaths = memo(({ position }: { position: number }) => {
    const paths = useMemo(() => {
        const newPaths: PathData[] = [];
        for (let i = 0; i < 36; i++) {
            const type = i < 12 ? "primary" : i < 24 ? "secondary" : "accent";
            newPaths.push({
                id: `path-${position}-${i}`,
                d: generateAestheticPath(i, position, type),
                opacity: 0.1 + Math.random() * 0.2, // 0.1 to 0.3
                width: 0.5 + Math.random(), // 0.5 to 1.5
                duration: 20 + Math.random() * 30, // 20 to 50
                delay: Math.random() * 10 // 0 to 10
            });
        }
        return newPaths;
    }, [position]);

    return (
        <g>
            {paths.map((path) => (
                <motion.path
                    key={path.id}
                    d={path.d}
                    stroke="currentColor"
                    strokeWidth={path.width}
                    strokeOpacity={path.opacity}
                    fill="none"
                    strokeDasharray="15 85"
                    animate={{
                        pathLength: [0, 1],
                        pathOffset: [0, 1],
                    }}
                    transition={{
                        duration: path.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: path.delay,
                    }}
                />
            ))}
        </g>
    );
});

FloatingPaths.displayName = "FloatingPaths";

export interface BackgroundPathsProps {
    children?: React.ReactNode;
    className?: string;
    title?: string;
}

export function BackgroundPaths({ children, className = "", title }: BackgroundPathsProps) {
    return (
        <div className={`relative w-full overflow-hidden bg-slate-900 text-white ${className}`}>
            <svg
                className="absolute inset-0 w-full h-full text-emerald-400"
                viewBox="0 0 800 600"
                preserveAspectRatio="xMidYMid slice"
            >
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </svg>
            <div className="relative z-10">
                {title && (
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
                )}
                {children}
            </div>
        </div>
    );
}

export default BackgroundPaths;
