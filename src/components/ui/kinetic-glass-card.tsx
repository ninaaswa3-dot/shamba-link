import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { GLASS_SHADOW, GlassFilter } from './liquid-glass';

export interface KineticGlassCardProps extends React.ComponentPropsWithoutRef<'div'> {
  media?: React.ReactNode;
  headerBadges?: React.ReactNode;
  title: React.ReactNode;
  metaRow?: React.ReactNode;
  description?: React.ReactNode;
  producerChip?: React.ReactNode;
  specsSummary?: React.ReactNode;
  expandedContent?: React.ReactNode;
  actions?: React.ReactNode;
  layout?: 'vertical' | 'horizontal';
  className?: string;
  defaultExpanded?: boolean;
}

export function KineticGlassCard({
  media,
  headerBadges,
  title,
  metaRow,
  description,
  producerChip,
  specsSummary,
  expandedContent,
  actions,
  layout = 'vertical',
  className,
  defaultExpanded = false,
  ...props
}: KineticGlassCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const filterId = React.useId();

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const rotateX = isHovered ? (mousePos.y - 50) * -0.08 : 0;
  const rotateY = isHovered ? (mousePos.x - 50) * 0.08 : 0;

  return (
    <div className="w-full [perspective:1200px] my-2.5">
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setMousePos({ x: 50, y: 50 });
        }}
        onMouseMove={handleMouseMove}
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? 1.012 : 1,
          y: isHovered ? -5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
        className={cn(
          "group relative w-full overflow-hidden rounded-3xl",
        // True liquid glass surface: translucent bg with real backdrop blur
        "bg-gradient-to-br from-white/[0.88] via-white/[0.82] to-white/[0.78]",
        "dark:from-slate-900/[0.88] dark:via-slate-900/[0.82] dark:to-slate-900/[0.78]",
        "backdrop-blur-xl backdrop-saturate-[1.8]",
        // Glass border that shifts on hover
        "border-[1.5px] border-emerald-500/[0.22] hover:border-emerald-500/[0.55]",
        // Multi-layer glass shadow
        "shadow-[0_8px_32px_rgba(16,185,129,0.08),0_2px_8px_rgba(15,23,42,0.04)]",
        "hover:shadow-[0_24px_60px_-8px_rgba(16,185,129,0.22),0_8px_20px_rgba(15,23,42,0.06)]",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        // Double-layer specular highlight top overlay
        "before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-b before:from-white/50 before:via-white/10 before:to-transparent before:pointer-events-none before:z-10",
        // Inset specular shadow rim
        "after:absolute after:inset-px after:rounded-[calc(1.5rem-1px)] after:shadow-[inset_0_2px_2px_rgba(255,255,255,0.9),inset_0_-1.5px_1.5px_rgba(16,185,129,0.12)] after:pointer-events-none after:z-10",
        className
      )}
      {...props}
    >
      {/* SVG Liquid Refraction Filter on Card Body */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] motion-reduce:hidden"
        style={{ backdropFilter: `url("#${filterId}-card")` }}
      />
      <GlassFilter id={`${filterId}-card`} scale={15} frequency="0.03 0.03" />

      {/* Dynamic Cursor-Reactive Specular Spotlight Overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500 opacity-0 group-hover:opacity-100 z-15"
        style={{
          background: `radial-gradient(${layout === 'horizontal' ? '500px' : '350px'} circle at ${mousePos.x}% ${mousePos.y}%, rgba(16, 185, 129, 0.22), transparent 70%)`,
        }}
      />

      {/* Neon Border Glow on Hover */}
      <div className="absolute -inset-[1.5px] rounded-3xl bg-gradient-to-r from-emerald-500/40 via-teal-400/50 to-emerald-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-[2px]" />

      {/* Outer Ambient Glow Mesh on Hover */}
      <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-20" />
      <div className="absolute bottom-0 left-1/6 right-1/6 h-20 bg-emerald-500/12 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-20" />

      {/* Glass Shadow Rim */}
      <div className={cn("pointer-events-none absolute inset-0 rounded-[inherit] z-30", GLASS_SHADOW)} />
      {/* Top specular light edge */}
      <div className="pointer-events-none absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/80 to-transparent z-20" />

      {/* Main Card Body */}
      <div className={cn(
        "flex w-full h-full relative z-10",
        layout === 'horizontal' ? "flex-col md:flex-row items-stretch" : "flex-col"
      )}>
        {/* Media Container (Hero Photo) */}
        {media && (
          <div className={cn(
            "relative overflow-hidden shrink-0 border-b md:border-b-0 border-emerald-500/20",
            layout === 'horizontal' ? "w-full md:w-5/12 lg:w-4/12 min-h-[220px] md:min-h-[260px]" : "w-full h-56"
          )}>
            {media}
          </div>
        )}

        {/* Details & Specs Container — frosted glass pane */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 bg-gradient-to-b from-transparent via-white/30 to-white/40 dark:via-slate-900/20 dark:to-slate-900/30">
          {/* Header Badges */}
          {headerBadges && <div className="flex flex-wrap items-center gap-2">{headerBadges}</div>}

          {/* Title & Meta Row */}
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-3">
              {typeof title === 'string' ? (
                <h3 className="font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl line-clamp-1 group-hover:text-emerald-700 transition-colors">
                  {title}
                </h3>
              ) : (
                title
              )}
            </div>
            {metaRow && <div className="flex items-center gap-2 text-xs">{metaRow}</div>}
          </div>

          {/* Short Description */}
          {description && (
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed line-clamp-2">
              {description}
            </p>
          )}

          {/* Producer Identity & Quick Metrics */}
          {(producerChip || specsSummary) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center pt-2 border-t border-emerald-500/15">
              {producerChip}
              {specsSummary}
            </div>
          )}

          {/* Expandable Specular Specs Tray */}
          {expandedContent && (
            <div className="space-y-2 pt-1">
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-emerald-50/90 dark:bg-slate-800/90 hover:bg-emerald-100 dark:hover:bg-slate-800 border border-emerald-500/20 text-emerald-900 dark:text-emerald-300 text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isExpanded ? "Hide Escrow & Quality Specs" : "View Escrow & Quality Specs"}</span>
                </span>
                <ChevronDown className={cn("w-4 h-4 text-emerald-600 dark:text-emerald-400 transition-transform duration-300", isExpanded && "rotate-180")} />
              </motion.button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden rounded-2xl bg-slate-950/95 text-white p-4 border border-emerald-500/30 space-y-3 relative backdrop-blur-xl shadow-inner"
                  >
                    {/* SVG Liquid Filter for Frosted Tray */}
                    <div
                      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] motion-reduce:hidden"
                      style={{ backdropFilter: `url("#${filterId}")` }}
                    />
                    <GlassFilter id={filterId} scale={20} />

                    {expandedContent}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Footer Action Triggers */}
          {actions && (
            <div className="pt-2 flex items-center gap-3 border-t border-emerald-500/15">
              {actions}
            </div>
          )}
        </div>
      </div>
    </motion.div>
    </div>
  );
}
