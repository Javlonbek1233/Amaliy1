import React from 'react';
import { Shield, Sparkles, Navigation, Laptop, Cpu, Settings, Thermometer, BatteryCharging, CloudLightning, RefreshCw, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface ShowcaseFrameProps {
  children: React.ReactNode;
  presetId: string;
  progress: number;
  onReset: () => void;
  frameType: 'tesla-dashboard' | 'apple-screen' | 'minimal';
}

export default function ShowcaseFrame({ children, presetId, progress, onReset, frameType }: ShowcaseFrameProps) {
  const isLoaded = progress >= 100;

  // Render content of mock app once loaded successfully
  const renderMockDashboard = () => {
    switch (presetId) {
      case 'tesla':
        return (
          <div className="w-full h-full flex flex-col justify-between bg-zinc-950 p-6 text-white relative font-sans select-none overflow-hidden h-full">
            {/* Top Bar telemetry */}
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3 text-xs text-zinc-500 font-mono">
              <div className="flex items-center gap-3">
                <span className="text-zinc-200 font-semibold flex items-center gap-1">
                  <BatteryCharging className="w-4 h-4 text-emerald-400 animate-pulse" /> 88%
                </span>
                <span>Supercharger Connected</span>
              </div>
              <div className="flex items-center gap-3">
                <span>P R N D</span>
                <span className="text-emerald-400 font-bold">&#9679; AUTOPILOT ACTIVE</span>
              </div>
            </div>

            {/* Core Autopilot Lane Mimic */}
            <div className="flex-1 flex gap-4 my-4 overflow-hidden relative">
              {/* Autopilot Lane visualization */}
              <div className="flex-1 bg-zinc-900/60 rounded-xl p-3 border border-zinc-800/80 relative flex flex-col justify-between">
                <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-zinc-400" /> Vector Spatial Camera
                </div>
                
                {/* Simulated lanes pathing */}
                <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-40">
                  <div className="relative w-48 h-full bg-gradient-to-t from-zinc-950 to-zinc-900" style={{ transform: 'perspective(60px) rotateX(15deg)' }}>
                    {/* Pulsing Grid lines */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-slate-500 border-dashed border-r border-slate-400" />
                    <div className="absolute left-4 w-0.5 h-full bg-emerald-500" />
                    <div className="absolute right-4 w-0.5 h-full bg-emerald-500" />
                  </div>
                </div>

                <div className="z-10 flex flex-col text-center justify-center items-center h-full">
                  <span className="text-3xl font-extrabold tracking-tight text-white mb-1">0</span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">MPH CRUISE</span>
                </div>
              </div>

              {/* Climate Widget & Battery Status */}
              <div className="w-44 flex flex-col gap-3">
                <div className="flex-1 bg-zinc-900/60 rounded-xl p-3 border border-zinc-800/80 flex flex-col justify-between">
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5" /> Thermal Core
                  </div>
                  <div className="text-center py-2 h-full flex flex-col justify-center">
                    <span className="text-2xl font-bold font-mono">72°F</span>
                    <span className="text-[9px] text-zinc-500">Cabin Temp Normal</span>
                  </div>
                </div>
                <div className="flex-1 bg-zinc-900/60 rounded-xl p-3 border border-zinc-800/80 flex flex-col justify-between">
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-1">
                    <CloudLightning className="w-3.5 h-3.5" /> Drive Motor
                  </div>
                  <div className="text-center py-2 h-full flex flex-col justify-center">
                    <span className="text-xl font-bold text-emerald-400">98.4%</span>
                    <span className="text-[9px] text-zinc-500">Inverter Synergized</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar Controls */}
            <div className="flex justify-between items-center text-xs p-1">
              <button
                onClick={onReset}
                className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-rose-300 border border-rose-500/30 rounded-lg font-medium text-xs flex items-center gap-2 cursor-pointer transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Calibration
              </button>
              <span className="text-zinc-600 font-mono text-[10px]">TESLA HUD V3.9</span>
            </div>
          </div>
        );
      
      case 'apple':
        return (
          <div className="w-full h-full flex flex-col justify-between bg-slate-950 p-6 text-slate-100 relative font-sans select-none overflow-hidden h-full">
            {/* Minimalist Top Menubar */}
            <div className="flex justify-between items-center text-xs font-medium text-slate-400">
              <div className="flex items-center gap-4">
                <span className="text-white font-bold tracking-tight"> Creative OS</span>
                <span>Workspace</span>
                <span>Renderer</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px]">
                <span>100% Core Load</span>
                <span>Active</span>
              </div>
            </div>

            {/* Main Workspace grid view */}
            <div className="flex-1 flex gap-4 my-4">
              <div className="flex-1 bg-gradient-to-br from-violet-950/20 to-purple-950/10 rounded-2xl border border-purple-500/10 p-5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.15),transparent_45%)]" />
                
                <div className="flex justify-between items-start z-10">
                  <div>
                    <h4 className="text-md font-bold tracking-tight text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-purple-400" /> Creative Engine Ready
                    </h4>
                    <p className="text-slate-400 text-xs mt-1">Gooey mesh shaders compiled successfully.</p>
                  </div>
                  <span className="bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[9px] px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                    Metal Core 2.0
                  </span>
                </div>

                <div className="my-auto text-center z-10">
                  <div className="inline-flex bg-slate-900/60 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex-col items-center gap-1 shadow-lg max-w-[200px] mx-auto">
                    <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">System Integrity</span>
                    <span className="text-xl font-extrabold text-emerald-400">100% HEALTH</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-slate-900 pt-3 text-[11px] text-slate-500 z-10 font-mono">
                  <span>Frame: #0081</span>
                  <span>Render Thread: SECURE</span>
                </div>
              </div>
            </div>

            {/* Dock bar */}
            <div className="flex justify-between items-center text-xs">
              <button
                onClick={onReset}
                className="px-4 py-1.5 bg-purple-600/15 hover:bg-purple-600/25 text-purple-300 border border-purple-500/20 rounded-xl font-medium text-xs flex items-center gap-2 cursor-pointer transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-execute Build
              </button>
              <div className="flex gap-2 self-center p-1 bg-slate-900/80 border border-slate-800 rounded-full shadow-lg">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-[10px]">🎨</div>
                <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-[10px]">✨</div>
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-[10px]">💻</div>
              </div>
            </div>
          </div>
        );

      case 'aurora':
        return (
          <div className="w-full h-full flex flex-col justify-between bg-slate-950 p-6 text-emerald-100 relative font-sans select-none overflow-hidden h-full">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3 text-xs text-slate-500 font-mono">
              <span>COSMIC TELEMETRY</span>
              <span className="text-emerald-400">● POLARIS HUB</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center my-4">
              <div className="max-w-xs text-center border border-emerald-500/10 bg-emerald-500/[0.02] p-5 rounded-2xl relative overflow-hidden backdrop-blur">
                <h4 className="text-md font-bold tracking-tight text-white flex justify-center items-center gap-1.5">
                  <Shield className="w-4 h-4 text-emerald-400" /> Aurora Grid Balanced
                </h4>
                <p className="text-slate-400 text-xs mt-2">Bioluminescent particles initialized. Solar wave frequency is stabilized.</p>
                <button
                  onClick={onReset}
                  className="mt-4 w-full px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                >
                  Relaunch Solar Trap
                </button>
              </div>
            </div>

            <div className="text-center text-slate-600 text-[10px] font-mono">
              AURORA WAVE DECAY CALIBRATION COMPLETED
            </div>
          </div>
        );

      case 'quantum':
      default:
        return (
          <div className="w-full h-full flex flex-col justify-between bg-stone-950 p-6 text-amber-100 relative font-sans select-none overflow-hidden h-full">
            <div className="flex justify-between items-center border-b border-stone-900 pb-3 text-xs text-stone-500 font-mono">
              <span>NUCLIDE ENERGETICS</span>
              <span className="text-amber-400">● PLASMA ISOTOPE SYNERGY</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center my-4">
              <div className="max-w-xs text-center border border-amber-500/10 bg-amber-500/[0.02] p-5 rounded-2xl relative overflow-hidden backdrop-blur">
                <button
                  onClick={onReset}
                  className="mt-4 px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 mx-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Re-ignite Nucleus
                </button>
              </div>
            </div>

            <div className="text-center text-stone-600 text-[10px] font-mono">
              QUANTUM PLASMA FIELDS EQUILIBRATED
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full relative">
      {/* 1. Tesla Inspired Touch Display Frame */}
      {frameType === 'tesla-dashboard' && (
        <div id="tesla-hud-screen" className="relative w-full max-w-2xl mx-auto bg-[#030303] p-4 rounded-3xl border-8 border-neutral-900 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden transition-all duration-300">
          {/* Dashboard bezel camera */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-8 h-2 rounded-full bg-neutral-950 z-50 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-900" />
          </div>

          <div className="w-full h-112 relative rounded-2xl bg-[#030303] overflow-hidden border border-white/10 flex flex-col">
            {isLoaded ? renderMockDashboard() : children}
            
            {/* Corner Bracket Details */}
            <div className="absolute bottom-0 left-0 p-3 pointer-events-none z-35">
              <div className="w-6 h-6 border-b border-l border-white/15"></div>
            </div>
            <div className="absolute top-0 right-0 p-3 pointer-events-none z-35">
              <div className="w-6 h-6 border-t border-r border-white/15"></div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Apple Studio Display Frame */}
      {frameType === 'apple-screen' && (
        <div id="apple-hud-screen" className="relative w-full max-w-2xl mx-auto">
          {/* Outer metal look bezel */}
          <div className="bg-neutral-950 rounded-2xl p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border border-white/10 overflow-hidden">
            {/* Camera dot */}
            <div className="w-full flex justify-center pb-2.5">
              <div className="w-2 h-2 rounded-full bg-black border border-white/10 flex items-center justify-center">
                <div className="w-0.5 h-0.5 bg-indigo-500 rounded-full" />
              </div>
            </div>
            
            {/* Screen itself */}
            <div className="w-full h-112 relative rounded-xl bg-[#030303] overflow-hidden border border-black flex flex-col">
              {isLoaded ? renderMockDashboard() : children}

              {/* Corner Bracket Details */}
              <div className="absolute bottom-0 left-0 p-3 pointer-events-none z-35">
                <div className="w-6 h-6 border-b border-l border-white/15"></div>
              </div>
              <div className="absolute top-0 right-0 p-3 pointer-events-none z-35">
                <div className="w-6 h-6 border-t border-r border-white/15"></div>
              </div>
            </div>
          </div>
          {/* Desktop base stand */}
          <div className="w-32 h-16 bg-gradient-to-b from-neutral-800 to-neutral-950 rounded-b-xl mx-auto shadow-2xl relative -mt-0.5 border-t border-white/10">
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-40 h-2 bg-black/60 blur-sm rounded-full" />
          </div>
        </div>
      )}

      {/* 3. Minimal Screen Frame */}
      {frameType === 'minimal' && (
        <div id="minimal-hud-screen" className="relative w-full max-w-2xl mx-auto rounded-3xl bg-[#030303]/90 backdrop-blur-md border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden">
          <div className="w-full h-112 relative flex flex-col">
            {isLoaded ? renderMockDashboard() : children}

            {/* Corner Bracket Details */}
            <div className="absolute bottom-0 left-0 p-4 pointer-events-none z-35">
              <div className="w-8 h-8 border-b border-l border-white/20"></div>
            </div>
            <div className="absolute top-0 right-0 p-4 pointer-events-none z-35">
              <div className="w-8 h-8 border-t border-r border-white/20"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
