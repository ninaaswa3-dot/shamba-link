/* MIT License - Copyright (c) 2024 @dorianbaffier */
import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface TextShimmerWaveProps {
    children: string;
    className?: string;
    duration?: number;
    delay?: number;
}

export default function TextShimmerWave({
    children,
    className,
    duration = 1,
    delay = 0,
}: TextShimmerWaveProps) {
    const words = children.split(" ");

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.03,
                delayChildren: delay,
            },
        },
    };

    const childVariants = {
        hidden: {
            opacity: 0,
            y: 12,
            filter: "blur(8px)",
        },
        visible: {
            opacity: 1,
            y: [12, -4, 0],
            filter: ["blur(8px)", "blur(0px)"],
            transition: {
                duration: duration,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    return (
        <motion.span
            className={cn(
                "inline-flex flex-wrap justify-center relative z-10",
                "bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600",
                "bg-[length:200%_auto]",
                className
            )}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={containerVariants}
            animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
                backgroundPosition: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                },
            }}
        >
            {words.map((word, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                    {word.split("").map((char, cIdx) => (
                        <motion.span
                            key={cIdx}
                            variants={childVariants}
                            className="inline-block"
                        >
                            {char}
                        </motion.span>
                    ))}
                </span>
            ))}
        </motion.span>
    );
}
