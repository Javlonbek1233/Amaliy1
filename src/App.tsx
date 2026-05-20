import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { LoaderSettings, PresetType, PRESETS } from './types';
import ParticleCanvas from './components/ParticleCanvas';
import LiquidLoader from './components/LiquidLoader';
import ShowcaseFrame from './components/ShowcaseFrame';
import ControlPanel from './components/ControlPanel';
import PythonCodeBuilder from './components/PythonCodeBuilder';
import { Play, Pause, RotateCcw, Cpu, Layers, Sparkles, Code2, HeartHandshake, Info } from 'lucide-react';

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState<PresetType>('tesla');
  const [settings, setSettings] = useState<LoaderSettings>({ ...PRESETS.tesla.settings });
  const [frameType, setFrameType] = useState<'tesla-dashboard' | 'apple-screen' | 'minimal'>('tesla-dashboard');

  // Loading progress simulation state variables
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Progressive speed simulator using current speed setting
  useEffect(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    if (!isPlaying) return;

    const tick = () => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Keep at 100 or loop loop
          return 100;
        }

        // Simulating highly organic loading speeds (decelerates when close to 100%)
        let increment = 1.25 * settings.speed;
        if (prev > 85) {
          increment *= 0.15; // standard slowdown for final details
        } else if (prev > 60) {
          increment *= 0.45;
        } else if (prev > 25) {
          increment *= 1.25; // mid-load acceleration burst
        }

        const nextProgress = prev + increment;
        return nextProgress >= 100 ? 100 : nextProgress;
      });
    };

    // Calculate ticks based on speed factor
    const intervalMs = Math.max(30, 80 / settings.speed);
    progressIntervalRef.current = setInterval(tick, intervalMs);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, settings.speed]);

  const handleReset = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white flex flex-col justify-between font-sans overflow-x-hidden select-none relative">
      
      {/* Sleek Interface Ambient Glowing Background Dots */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-blue-400/8 rounded-full blur-[110px] pointer-events-none z-0" />

      {/* Main Top Header Navigation styled with Sleek micro-tracking */}
      <header className="relative w-full border-b border-white/10 bg-black/40 backdrop-blur-md z-40 px-6 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-xl border border-white/10 backdrop-blur">
            <Cpu className="w-5 h-5 text-indigo-400 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-semibold mb-0.5">AEON PLATFORM v4.2</div>
            <h1 className="text-sm font-bold tracking-widest font-display text-white uppercase">Loading Screen Studio</h1>
          </div>
        </div>

        <div className="flex items-center gap-8 font-sans">
          <div className="flex flex-col items-end gap-1">
            <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 font-semibold">Connection Integrity</span>
            <span className="text-xs font-semibold text-emerald-400 font-mono">ENCRYPTED LINK 10GB/S</span>
          </div>
        </div>
      </header>

      {/* Hero Layout Body Workspace */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        
        {/* Left Side: Interstellar Display Arena (7 Cols) */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          
          <div className="w-full bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 flex justify-between items-center">
            {/* Quick controls bar */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-2 rounded-xl transition-all border cursor-pointer ${
                  isPlaying 
                    ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20' 
                    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'
                }`}
                title={isPlaying ? 'Pause Calibration' : 'Resume Playback'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              
              <button
                onClick={handleReset}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white cursor-pointer hover:bg-white/10 transition-all"
                title="Reset Loading Sequence"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-zinc-400">
                Wavelength: <span className="text-white font-bold">{progress.toFixed(0)}%</span>
              </span>
              <div className="w-24 bg-black/60 rounded-full h-1.5 border border-white/10 overflow-hidden">
                <div 
                  style={{ width: `${progress}%`, backgroundColor: settings.primaryColor }} 
                  className="h-full transition-all duration-150"
                />
              </div>
            </div>
          </div>

          {/* Showroom HUD Frame */}
          <div className="relative flex items-center justify-center min-h-[460px]">
            <ShowcaseFrame
              presetId={selectedPreset}
              progress={progress}
              onReset={handleReset}
              frameType={frameType}
            >
              {/* Floating Ambient Canvas Particles backdrop */}
              {settings.hasParticles && (
                <ParticleCanvas
                  count={settings.particleCount}
                  speedMultiplier={settings.speed}
                  primaryColor={settings.primaryColor}
                />
              )}

              {/* Grid backdrop */}
              {settings.noiseBackground && (
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              )}

              {/* Primary Interactive Liquid Animation Core */}
              <LiquidLoader
                settings={settings}
                presetId={selectedPreset}
                progress={progress}
              />
            </ShowcaseFrame>
          </div>

          {/* SVG Goo Filters Science Explanation Banner */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-2xl flex gap-3">
            <Info className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-zinc-300">
              <strong className="text-white block mb-1 font-medium">Fluid Physics Mechanics Explained</strong>
              The loading screen achieves an ultra-smooth organic <span className="text-indigo-300 font-semibold">gooey liquid animation</span> by utilizing an SVG filter that blends a <code className="text-zinc-200 bg-white/5 px-1 py-0.5 rounded">feGaussianBlur</code> and a contrast-enhancing <code className="text-zinc-200 bg-white/5 px-1 py-0.5 rounded font-bold text-[11px]">feColorMatrix</code>. This isolates overlapping alpha borders, mathematically simulating surface tension and magnetic attraction like real fluid drops!
            </div>
          </div>
        </section>
        
        {/* Right Side: Design Control Desk (5 Cols) */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <ControlPanel
            settings={settings}
            onChangeSettings={setSettings}
            selectedPreset={selectedPreset}
            onChangePreset={setSelectedPreset}
            frameType={frameType}
            onChangeFrame={setFrameType}
          />
        </aside>

      </main>

      {/* Code Export Stage Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 w-full z-10">
        <div className="flex items-center gap-2 mb-4">
          <Code2 className="w-5 h-5 text-indigo-400" />
          <h2 className="text-md font-bold tracking-tight font-display text-white">Pristine Code Export</h2>
        </div>
        
        <PythonCodeBuilder
          settings={settings}
          presetId={selectedPreset}
        />
      </section>

      {/* Simple Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500 max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between px-6 gap-3 bg-transparent">
        <span>© 2026 Loading Screen Studio • Created with premium UI precision guidelines</span>
        <span className="flex items-center gap-1.5 justify-center sm:justify-end">
          <HeartHandshake className="w-3.5 h-3.5 text-indigo-400" />
          Apple & Tesla Inspired Dynamics Architecture
        </span>
      </footer>
    </div>
  );
}
