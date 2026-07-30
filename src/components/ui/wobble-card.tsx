import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const WobbleCard = ({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) / 20;
    const y = (e.clientY - (top + height / 2)) / 20;
    setMousePosition({ x, y });
  };

  return (
    <motion.section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      animate={{
        transform: isHovered
          ? `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`
          : `translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)`,
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={cn(
        "relative rounded-3xl border border-emerald-500/25 bg-white/90 p-8 backdrop-blur-2xl overflow-hidden shadow-2xl dark:bg-slate-900/85",
        containerClassName
      )}
    >
      <div className={cn("relative z-10", className)}>{children}</div>
    </motion.section>
  );
};
