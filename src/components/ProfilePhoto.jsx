import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * ProfilePhoto Component
 * Displays Kamesh J's photo in two distinct, tailored styles:
 * 1. 'hero': Transparent cutout seamlessly blended into the black page with:
 *    - Fully transparent containers (no backgrounds, borders, outlines, box-shadows, or clipping)
 *    - Dual-layer radial golden glow (ellipse + circular halo) fading completely to alpha 0 inside an extended -40% glow wrapper
 *    - Glow layer has a radial mask (radial-gradient(ellipse at center, black 0%, black 35%, transparent 70%)) ensuring zero edge clipping
 *    - Softened glow intensity (center opacity 0.38, halo 0.24, 15% size reduction)
 *    - Gentle breathing animation (opacity 0.8-1, scale 0.97-1.03, 7s loop)
 *    - Gold rim drop-shadow (filter: drop-shadow(0 0 20px rgba(212,175,55,0.25)))
 *    - Bottom fade mask (25%) + left/right edge fade mask (12% sides) with mask-composite: intersect
 *    - Desktop subtle parallax (disabled on touch & prefers-reduced-motion)
 * 2. 'about': A circular portrait framed with:
 *    - Perfect circle (120-140px, border-radius: 50%, overflow: hidden, shrink-0)
 *    - Dark-to-gold radial background inside circle (center rgba(212,175,55,0.45) fading to #0A0A0A)
 *    - Thin 1.5px gold ring border
 *    - Soft outer gold glow (box-shadow: 0 0 28px rgba(212,175,55,0.35))
 *    - object-fit: cover, object-position: top center
 */
export default function ProfilePhoto({
  variant = 'hero', // 'hero' | 'about'
  className = '',
}) {
  const [hasError, setHasError] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [canParallax, setCanParallax] = useState(false);

  const isHero = variant === 'hero';

  // Desktop-only subtle parallax for hero photo (disabled on touch & prefers-reduced-motion)
  useEffect(() => {
    if (!isHero) return;
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isFinePointer || prefersReducedMotion) return;

    setCanParallax(true);

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = ((e.clientX / innerWidth) - 0.5) * 14; // subtle +/- 7px
      const y = ((e.clientY / innerHeight) - 0.5) * 14; // subtle +/- 7px
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHero]);

  // FIX 1: About Section Variant — Perfect Circle Portrait with Gold Ring & Radial Gradient
  if (!isHero) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`relative shrink-0 flex-shrink-0 w-32 h-32 sm:w-[136px] sm:h-[136px] rounded-full overflow-hidden border-[1.5px] border-[#D4AF37]/80 select-none ${className}`}
        style={{
          boxShadow: '0 0 28px rgba(212, 175, 55, 0.35)',
          background:
            'radial-gradient(circle at 50% 40%, rgba(212, 175, 55, 0.45) 0%, rgba(212, 175, 55, 0.15) 45%, #0A0A0A 75%)',
        }}
      >
        {!hasError ? (
          <picture className="w-full h-full block">
            <source srcSet="/profile.webp" type="image/webp" />
            <img
              src="/profile.png"
              alt="Kamesh J"
              width="900"
              height="1004"
              loading="lazy"
              onError={() => setHasError(true)}
              style={{
                objectPosition: 'top center',
              }}
              className="w-full h-full object-cover select-none block pointer-events-none"
            />
          </picture>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1E1C15] to-[#080808]">
            <span className="font-serif font-bold text-3xl text-gold-metallic">K</span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-gold-400/80 mt-1">
              Kamesh J
            </span>
          </div>
        )}
      </motion.div>
    );
  }

  // FIX 1 & FIX 2: Hero Section Variant — Seamless Borderless Cutout & Softer Golden Glow
  // Combined mask style: 25% smooth bottom fade + 12% left/right edge fade to eliminate vertical cropped shoulder edges
  const heroMaskStyle = {
    maskImage:
      'linear-gradient(to top, transparent 0%, black 25%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
    WebkitMaskImage:
      'linear-gradient(to top, transparent 0%, black 25%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
    maskComposite: 'intersect',
    WebkitMaskComposite: 'source-in',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      className={`relative select-none bg-transparent overflow-visible border-none outline-none shadow-none ${className}`}
      style={
        canParallax
          ? {
              transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
              transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
            }
          : {
              background: 'transparent',
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
            }
      }
    >
      {/* Golden glow behind the cutout (z-index below photo)
          - Extends -40% in all directions with NO overflow clipping
          - Masked with radial-gradient(ellipse at center, black 0%, black 35%, transparent 70%) on the wrapper itself
            so the glow can NEVER show any outer rectangular boundary
          - Reduced amplitude breathing animation: scale 0.97 - 1.03, opacity 0.8 - 1, 7s loop */}
      <motion.div
        animate={{
          scale: [0.97, 1.03, 0.97],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 7, // 7s loop
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          inset: '-40%',
          maskImage:
            'radial-gradient(ellipse at center, black 0%, black 35%, transparent 70%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 0%, black 35%, transparent 70%)',
          background: 'transparent',
          border: 'none',
          outline: 'none',
          boxShadow: 'none',
        }}
        className="absolute pointer-events-none z-0 overflow-visible flex items-center justify-center border-none outline-none bg-transparent shadow-none"
        aria-hidden="true"
      >
        {/* Glow sub-container: sized about 15% smaller for a tighter, softer halo */}
        <div className="absolute inset-[7.5%] pointer-events-none border-none outline-none bg-transparent shadow-none">
          {/* Layer 1: Main radial golden glow centered behind head and shoulders
              Lowered center opacity to 0.38 (30% softer) and fades to transparent at 60% */}
          <div
            className="absolute inset-0 pointer-events-none border-none outline-none bg-transparent shadow-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(212, 175, 55, 0.38) 0%, rgba(212, 175, 55, 0.12) 35%, rgba(212, 175, 55, 0) 60%)',
              WebkitMaskImage:
                'radial-gradient(ellipse at 50% 45%, black 25%, transparent 60%)',
              maskImage:
                'radial-gradient(ellipse at 50% 45%, black 25%, transparent 60%)',
            }}
          />

          {/* Layer 2: Second, lighter halo layer directly behind the head
              Lowered opacity to 0.24 (~30% softer) fading to transparent at 48% */}
          <div
            className="absolute inset-0 pointer-events-none border-none outline-none bg-transparent shadow-none"
            style={{
              background:
                'radial-gradient(circle at 50% 36%, rgba(245, 215, 122, 0.24) 0%, rgba(245, 215, 122, 0.08) 22%, transparent 48%)',
              WebkitMaskImage:
                'radial-gradient(circle at 50% 36%, black 20%, transparent 48%)',
              maskImage:
                'radial-gradient(circle at 50% 36%, black 20%, transparent 48%)',
            }}
          />
        </div>
      </motion.div>

      {/* Photo Cutout Container (Fully transparent, no border, no outline, no box-shadow, no rectangle) */}
      <div
        style={{
          background: 'transparent',
          border: 'none',
          outline: 'none',
          boxShadow: 'none',
        }}
        className="relative z-10 flex items-end justify-center bg-transparent overflow-visible border-none outline-none shadow-none w-[240px] sm:w-[290px] md:w-[330px] lg:w-[400px] xl:w-[460px]"
      >
        {!hasError ? (
          <picture
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
            }}
            className="w-full h-auto flex items-end justify-center bg-transparent overflow-visible border-none outline-none shadow-none"
          >
            {/* WebP source with PNG fallback */}
            <source srcSet="/profile.webp" type="image/webp" />
            <img
              src="/profile.png"
              alt="Kamesh J"
              width="900"
              height="1004"
              loading="eager"
              onError={() => setHasError(true)}
              style={{
                ...heroMaskStyle,
                filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.25))',
                objectPosition: 'bottom center',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                boxShadow: 'none',
              }}
              className="w-full h-auto object-contain select-none block pointer-events-none bg-transparent border-none outline-none shadow-none max-h-[380px] sm:max-h-[440px] md:max-h-[490px] lg:max-h-[550px] xl:max-h-[600px]"
            />
          </picture>
        ) : (
          /* Graceful Fallback: Dark rectangle with gold "K" monogram if files missing */
          <div
            style={heroMaskStyle}
            className="w-full aspect-[900/1004] rounded-[6px] bg-gradient-to-br from-[#1E1C15] via-[#12110D] to-[#080808] flex flex-col items-center justify-center select-none max-h-[480px] py-16"
          >
            <span className="font-serif font-bold text-gold-metallic select-none text-5xl sm:text-6xl">
              K
            </span>
            <span className="font-mono tracking-widest uppercase text-gold-400/80 mt-2 text-[11px]">
              Kamesh J
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
