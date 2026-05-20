import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { LoaderSettings } from '../types';

interface LiquidLoaderProps {
  settings: LoaderSettings;
  presetId: string;
  progress: number;
}

export default function LiquidLoader({ settings, presetId, progress }: LiquidLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const rippleIdCounter = useRef(0);

  // Hex to RGB Helper
  const getRgbColor = (hex: string) => {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16) || 168;
    const g = parseInt(cleanHex.substring(2, 4), 16) || 85;
    const b = parseInt(cleanHex.substring(4, 6), 16) || 247;
    return `${r}, ${g}, ${b}`;
  };

  const primaryRgb = getRgbColor(settings.primaryColor);

  // Handle click on parent container to spawn new liquid drops!
  const handleInteraction = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const id = rippleIdCounter.current++;
    const newRipple = {
      id,
      x,
      y,
      size: Math.random() * 40 + 35
    };

    setRipples((prev) => [...prev, newRipple]);

    // Cleanup ripple
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 2500);
  };

  // Dynamic animation scale based on speed
  const speedSec = (baseSeconds: number) => {
    return `${baseSeconds / settings.speed}s`;
  };

  // Determine shadow style based on glow setting
  const getGlowStyle = () => {
    if (settings.glowIntensity === 'none') return {};
    const shadowSize = settings.glowIntensity === 'low' ? '20px' : '45px';
    const opacity = settings.glowIntensity === 'low' ? '0.4' : '0.86';
    return {
      filter: `drop-shadow(0 0 ${shadowSize} rgba(${getRgbColor(settings.glowColor)}, ${opacity}))`
    };
  };

  return (
    <div
      id="liquid-loader-sandbox"
      ref={containerRef}
      onClick={handleInteraction}
      className="relative flex flex-col items-center justify-center w-full h-96 select-none cursor-pointer overflow-hidden"
    >
      {/* SVG Liquid Filter Definition */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="cyber-liquid-filter" x="-50%" y="-50%" width="200%" height="200%">
            {/* Creates standard Gaussian Blur */}
            <feGaussianBlur in="SourceGraphic" stdDeviation={settings.blurAmount} result="blur" />
            {/* Color Matrix adjusts alpha contrast to merge blurred elements (goo effect) */}
            <feColorMatrix
              in="blur"
              mode="matrix"
              values={`1 0 0 0 0
                       0 1 0 0 0
                       0 0 1 0 0
                       0 0 0 ${settings.gooeyIntensity} -9`}
              result="goo"
            />
            {/* Blend SourceGraphic on top for clean inner resolution */}
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* Decorative prompt */}
      <span className="absolute top-4 text-[10px] uppercase tracking-widest text-slate-500 pointer-events-none font-mono">
        Tap screen to inject liquid matter
      </span>

      {/* Main Filtered Gooey Container */}
      <div
        id="gooey-blend-container"
        style={{
          filter: 'url(#cyber-liquid-filter)',
          ...getGlowStyle()
        }}
        className="relative flex items-center justify-center w-80 h-80 z-10 transition-all duration-300"
      >
        {/* Core Central blob */}
        <motion.div
          id="liquid-nucleus"
          style={{
            width: settings.liquidScale,
            height: settings.liquidScale,
            backgroundColor: settings.primaryColor,
            borderRadius: '45%'
          }}
          className="absolute z-20 shadow-inner"
          animate={{
            rotate: 360,
            borderRadius: ['42% 48% 45% 45%', '46% 40% 48% 41%', '43% 45% 40% 49%', '42% 48% 45% 45%']
          }}
          transition={{
            rotate: { duration: 12 / settings.speed, repeat: Infinity, ease: "linear" },
            borderRadius: { duration: 5 / settings.speed, repeat: Infinity, ease: "easeInOut" }
          }}
        />

        {/* Orbit Block 1 */}
        <motion.div
          id="orbit-blob-alpha"
          style={{
            width: settings.liquidScale * 0.45,
            height: settings.liquidScale * 0.45,
            backgroundColor: settings.primaryColor,
            borderRadius: '38% 46% 40% 44%'
          }}
          className="absolute"
          animate={{
            x: [0, 85, 0, -85, 0],
            y: [85, 0, -85, 0, 85],
            scale: [1, 1.25, 0.8, 1.3, 1]
          }}
          transition={{
            duration: 6 / settings.speed,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Orbit Block 2 */}
        <motion.div
          id="orbit-blob-beta"
          style={{
            width: settings.liquidScale * 0.4,
            height: settings.liquidScale * 0.4,
            background: `radial-gradient(circle, ${settings.primaryColor} 0%, rgba(${primaryRgb}, 0.8) 100%)`,
            borderRadius: '45% 40% 48% 43%'
          }}
          className="absolute"
          animate={{
            x: [0, -95, 0, 95, 0],
            y: [-95, 0, 95, 0, -95],
            scale: [1.1, 0.75, 1.2, 0.85, 1.1]
          }}
          transition={{
            duration: 8 / settings.speed,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Orbit Block 3 (Aurora / Quantum preset specific helper for richer complexity) */}
        {(presetId === 'aurora' || presetId === 'quantum' || presetId === 'apple') && (
          <motion.div
            id="orbit-blob-gamma"
            style={{
              width: settings.liquidScale * 0.35,
              height: settings.liquidScale * 0.35,
              backgroundColor: settings.primaryColor,
              opacity: 0.9,
              borderRadius: '40% 45% 42% 48%'
            }}
            className="absolute"
            animate={{
              x: [60, -60, 60],
              y: [-60, 60, -60],
              scale: [0.9, 1.3, 0.9]
            }}
            transition={{
              duration: 5 / settings.speed,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        {/* Drifting interactive ripples injected by tapping */}
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            style={{
              position: 'absolute',
              left: ripple.x - 160, // offset from center of container (320x320 px)
              top: ripple.y - 160,
              width: ripple.size,
              height: ripple.size,
              borderRadius: '50%',
              backgroundColor: settings.primaryColor,
              opacity: 0.95
            }}
            className="pointer-events-none"
            animate={{
              // Liquid magnetism pulls it toward absolute center
              left: [ripple.x - 160, 0],
              top: [ripple.y - 160, 0],
              scale: [1, 1.4, 0.1]
            }}
            transition={{
              duration: 2.2 / settings.speed,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Overlay Digital Glass Hud displaying percentage inside */}
      <div
        id="hud-percentage-overlay"
        className="absolute z-30 flex flex-col items-center justify-center pointer-events-none transition-transform select-none"
      >
        <span
          style={{
            textShadow: settings.glowIntensity === 'high' ? `0 0 16px ${settings.primaryColor}` : 'none'
          }}
          className="text-7xl sm:text-8xl font-thin tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 select-none transition-all mr-1.5"
        >
          {progress.toFixed(0)}<span className="text-2xl font-light text-white/50 relative -top-6">%</span>
        </span>
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[9px] uppercase tracking-[0.4em] text-indigo-200/80 font-sans mt-2.5 font-medium"
        >
          {progress < 100 ? 'Synchronizing Data Structures' : 'Systems Synchronized'}
        </motion.span>
      </div>

      {/* Decorative Tesla-style charging circle around content */}
      {presetId === 'tesla' && (
        <svg className="absolute w-72 h-72 pointer-events-none opacity-40 animate-spin" style={{ animationDuration: speedSec(15) }}>
          <circle
            cx="144"
            cy="144"
            r="128"
            stroke={settings.primaryColor}
            strokeWidth="1"
            fill="none"
            strokeDasharray="14 12 60 12 180 8 30"
          />
        </svg>
      )}

      {/* Decorative Quantum energy outer spin */}
      {presetId === 'quantum' && (
        <div className="absolute w-76 h-76 pointer-events-none flex items-center justify-center">
          <motion.div
            style={{ border: `1px dashed ${settings.primaryColor}`, opacity: 0.25 }}
            className="absolute rounded-full w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 10 / settings.speed, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            style={{ border: `1.5px solid ${settings.primaryColor}`, opacity: 0.15, borderRadius: '48%' }}
            className="absolute w-[90%] h-[90%]"
            animate={{ rotate: -360 }}
            transition={{ duration: 15 / settings.speed, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      )}
    </div>
  );
}
