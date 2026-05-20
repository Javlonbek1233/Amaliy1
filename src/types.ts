export interface LoaderSettings {
  speed: number;             // Animation time multiplier
  particleCount: number;     // Number of floating background particles
  primaryColor: string;      // Tailwind-like or hex primary
  secondaryColor: string;    // Tailwind-like or hex secondary
  glowColor: string;         // Glow shadow color
  blurAmount: number;        // Blur intensity for liquid gooey feel
  gooeyIntensity: number;    // FeColorMatrix contrast multiplier
  liquidScale: number;       // Size of morphing element
  hasParticles: boolean;     // Enable/disable particles
  glowIntensity: 'none' | 'low' | 'high'; // Glow level
  noiseBackground: boolean;  // Mesh grid overlay
  glassOpacity: number;      // Opacity of backing glass UI
}

export type PresetType = 'tesla' | 'apple' | 'aurora' | 'quantum';

export interface Preset {
  id: PresetType;
  name: string;
  tagline: string;
  theme: 'dark' | 'light';
  settings: LoaderSettings;
}

export const PRESETS: Record<PresetType, Preset> = {
  tesla: {
    id: 'tesla',
    name: 'Tesla Cyber-Fluid',
    tagline: 'High-performance, sharp electric crimson and glowing energy grids.',
    theme: 'dark',
    settings: {
      speed: 1.5,
      particleCount: 80,
      primaryColor: '#ff0033',
      secondaryColor: '#1e293b',
      glowColor: '#ff0033',
      blurAmount: 18,
      gooeyIntensity: 25,
      liquidScale: 120,
      hasParticles: true,
      glowIntensity: 'high',
      noiseBackground: true,
      glassOpacity: 20,
    }
  },
  apple: {
    id: 'apple',
    name: 'Apple Air Glass',
    tagline: 'Organic liquid pastel blobs drifting gracefully underneath high-blur glass HUDs.',
    theme: 'dark',
    settings: {
      speed: 0.8,
      particleCount: 40,
      primaryColor: '#a855f7',
      secondaryColor: '#3b82f6',
      glowColor: '#a855f7',
      blurAmount: 25,
      gooeyIntensity: 18,
      liquidScale: 140,
      hasParticles: true,
      glowIntensity: 'low',
      noiseBackground: false,
      glassOpacity: 15,
    }
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora Ethereal',
    tagline: 'Organic cosmic draperies blending in deep emerald and warm ocean waves.',
    theme: 'dark',
    settings: {
      speed: 0.5,
      particleCount: 50,
      primaryColor: '#10b981',
      secondaryColor: '#06b6d4',
      glowColor: '#10b981',
      blurAmount: 35,
      gooeyIntensity: 15,
      liquidScale: 150,
      hasParticles: true,
      glowIntensity: 'high',
      noiseBackground: false,
      glassOpacity: 10,
    }
  },
  quantum: {
    id: 'quantum',
    name: 'Quantum Plasma',
    tagline: 'Bioluminescent amber stardust rotating in magnetic concentric energy traps.',
    theme: 'dark',
    settings: {
      speed: 1.2,
      particleCount: 120,
      primaryColor: '#f59e0b',
      secondaryColor: '#ef4444',
      glowColor: '#f59e0b',
      blurAmount: 14,
      gooeyIntensity: 30,
      liquidScale: 100,
      hasParticles: true,
      glowIntensity: 'high',
      noiseBackground: true,
      glassOpacity: 25,
    }
  }
};
