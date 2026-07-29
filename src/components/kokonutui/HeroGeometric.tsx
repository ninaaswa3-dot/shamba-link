// @kokonutui/hero-geometric
// MIT License Copyright (c) 2024 Dorian Baffier
import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export interface HeroGeometricProps {
    children?: React.ReactNode;
    className?: string;
}

export default function HeroGeometric({ children, className }: HeroGeometricProps) {
    return (
        <div className={cn("relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#F4F8F5]", className)}>
            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/50 via-transparent to-transparent pointer-events-none" />

            {/* Floating Geometric Shapes */}
            <motion.div
                animate={{ y: [0, -30, 0], rotate: [0, 10, -5, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-3xl mix-blend-multiply pointer-events-none"
            />
            
            <motion.div
                animate={{ y: [0, 40, 0], rotate: [0, -10, 5, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-40 -right-20 w-[600px] h-[600px] bg-teal-300/20 rounded-full blur-3xl mix-blend-multiply pointer-events-none"
            />

            <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-40 left-1/4 w-[400px] h-[400px] bg-amber-200/20 rounded-full blur-3xl mix-blend-multiply pointer-events-none"
            />

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col items-center justify-center">
                {children}
            </div>
        </div>
    );
}
