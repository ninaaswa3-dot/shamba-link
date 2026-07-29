import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import HomingBeat from './HomingBeat';

interface TiltedCardProps {
  imageSrc?: string;
  altText?: string;
  captionText?: string;
  title?: string;
  subtitle?: string;
  category?: string;
  badgeText?: string;
  containerHeight?: string;
  containerWidth?: string;
  imageHeight?: string;
  imageWidth?: string;
  scaleOnHover?: number;
  rotateAmplitude?: number;
  showMobileWarning?: boolean;
  showTooltip?: boolean;
  overlayContent?: React.ReactNode;
  spotlightColor?: string;
  className?: string;
}

export const TiltedCard: React.FC<TiltedCardProps> = ({
  imageSrc,
  altText = 'Tilted card image',
  captionText,
  title,
  subtitle,
  category,
  badgeText,
  containerHeight = '360px',
  containerWidth = '100%',
  scaleOnHover = 1.05,
  rotateAmplitude = 14,
  overlayContent,
  spotlightColor = 'rgba(16, 185, 129, 0.35)',
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [rotateAmplitude, -rotateAmplitude]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-rotateAmplitude, rotateAmplitude]), springConfig);
  const scale = useSpring(isHovered ? scaleOnHover : 1, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <HomingBeat active={isHovered} badgeText={badgeText} color="#10b981" size={280} speed={2}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
          height: containerHeight,
          width: containerWidth,
        }}
        className={`group relative overflow-hidden rounded-[2.5rem] border border-emerald-500/25 bg-slate-900 shadow-2xl backdrop-blur-2xl transition-all duration-300 ${className}`}
      >
        {/* Card Image */}
        {imageSrc && (
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={imageSrc}
              alt={altText}
              className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          </div>
        )}

        {/* Dynamic Cursor Spotlight Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px z-10 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(500px circle at ${(x.get() + 0.5) * 100}% ${(y.get() + 0.5) * 100}%, ${spotlightColor}, transparent 50%)`,
          }}
        />

        {/* Specular Edge Highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent z-20" />

        {/* Content Container with 3D Depth Translation */}
        <div
          style={{ transform: 'translateZ(30px)' }}
          className="relative z-20 flex h-full flex-col justify-between p-8 text-white"
        >
          {category && (
            <span className="w-fit rounded-full bg-emerald-500/20 px-3.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-300 border border-emerald-500/40 shadow-sm backdrop-blur-md">
              {category}
            </span>
          )}

          <div className="space-y-2">
            {title && <h3 className="text-2xl font-black tracking-tight text-white drop-shadow-md">{title}</h3>}
            {subtitle && <p className="text-xs font-medium text-emerald-100/80 leading-relaxed">{subtitle}</p>}
            {captionText && <p className="text-[11px] font-mono text-emerald-400 font-bold">{captionText}</p>}
            {overlayContent}
          </div>
        </div>
      </motion.div>
    </HomingBeat>
  );
};

export default TiltedCard;
