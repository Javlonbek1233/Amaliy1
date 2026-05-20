import React from 'react';
import { LoaderSettings, PresetType, PRESETS } from '../types';
import { Sliders, HelpCircle, Eye, Palette, Gauge, Wind, Minimize, Sun, Percent, HelpCircle as Info } from 'lucide-react';

interface ControlPanelProps {
  settings: LoaderSettings;
  onChangeSettings: (settings: LoaderSettings) => void;
  selectedPreset: PresetType;
  onChangePreset: (preset: PresetType) => void;
  frameType: 'tesla-dashboard' | 'apple-screen' | 'minimal';
  onChangeFrame: (frame: 'tesla-dashboard' | 'apple-screen' | 'minimal') => void;
}

export default function ControlPanel({
  settings,
  onChangeSettings,
  selectedPreset,
  onChangePreset,
  frameType,
  onChangeFrame
}: ControlPanelProps) {

  const handlePresetSelect = (presetId: PresetType) => {
    onChangePreset(presetId);
    // Apply selected presets settings directly
    onChangeSettings({ ...PRESETS[presetId].settings });
  };

  const updateSetting = <K extends keyof LoaderSettings>(key: K, value: LoaderSettings[K]) => {
    onChangeSettings({ ...settings, [key]: value });
  };

  return (
    <div className="w-full bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] flex flex-col gap-6">
      
      {/* 1. Preset Selector Hub */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sliders className="w-3.5 h-3.5 text-indigo-400" />
          <h3 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-zinc-400">Aesthetic Presets</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(PRESETS) as PresetType[]).map((pid) => {
            const p = PRESETS[pid];
            return (
              <button
                key={pid}
                onClick={() => handlePresetSelect(pid)}
                className={`flex flex-col text-left p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                  selectedPreset === pid
                    ? 'bg-white/10 border-white/30 shadow-lg'
                    : 'bg-white/2 border-white/5 hover:bg-white/5 hover:border-white/10'
                }`}
              >
                {/* Glow pill matching preset color */}
                {selectedPreset === pid && (
                  <div
                    style={{ backgroundColor: p.settings.primaryColor }}
                    className="absolute top-0 right-0 w-8 h-8 rounded-full blur-xl opacity-60 pointer-events-none"
                  />
                )}
                
                <span className="text-xs font-bold text-white">{p.name}</span>
                <span className="text-[10px] text-zinc-400 mt-1 line-clamp-1 leading-snug">{p.tagline}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Device Environment Frame */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Eye className="w-3.5 h-3.5 text-indigo-400" />
          <h3 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-zinc-400">Showcase Environment</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-2 bg-black/60 p-1 border border-white/10 rounded-xl">
          <button
            onClick={() => onChangeFrame('tesla-dashboard')}
            className={`px-3 py-2 rounded-lg text-xs font-semibold select-none cursor-pointer text-center transition-all ${
              frameType === 'tesla-dashboard'
                ? 'bg-white/10 text-white shadow font-bold'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            Tesla Screen
          </button>
          <button
            onClick={() => onChangeFrame('apple-screen')}
            className={`px-3 py-2 rounded-lg text-xs font-semibold select-none cursor-pointer text-center transition-all ${
              frameType === 'apple-screen'
                ? 'bg-white/10 text-white shadow font-bold'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            Apple Display
          </button>
          <button
            onClick={() => onChangeFrame('minimal')}
            className={`px-3 py-2 rounded-lg text-xs font-semibold select-none cursor-pointer text-center transition-all ${
              frameType === 'minimal'
                ? 'bg-white/10 text-white shadow font-bold'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            Minimal HUD
          </button>
        </div>
      </div>

      {/* Separator line */}
      <hr className="border-white/10" />

      {/* 3. Parameter Fine-Tuning */}
      <div className="flex flex-col gap-4">
        
        {/* Color Palette */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-zinc-400" />
              Dynamic Liquid Color
            </span>
            <span className="text-[10px] font-mono text-zinc-500">{settings.primaryColor}</span>
          </div>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={settings.primaryColor}
              onChange={(e) => {
                updateSetting('primaryColor', e.target.value);
                // auto update glow color to match
                updateSetting('glowColor', e.target.value);
              }}
              className="w-8 h-8 rounded border border-white/20 bg-transparent cursor-pointer p-0 overflow-hidden"
            />
            {/* Color Swatch shortcuts */}
            <div className="flex gap-1.5 flex-1 justify-end">
              {['#ff0033', '#a855f7', '#10b981', '#f59e0b', '#3b82f6', '#ec4899'].map((hex) => (
                <button
                  key={hex}
                  onClick={() => {
                    updateSetting('primaryColor', hex);
                    updateSetting('glowColor', hex);
                  }}
                  style={{ backgroundColor: hex }}
                  className={`w-6 h-6 rounded-full border border-black/30 hover:scale-110 active:scale-95 transition-transform cursor-pointer ${
                    settings.primaryColor === hex ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-black' : ''
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Speed Multiplier */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-zinc-400" />
              Wavelength Warp Speed
            </span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold">{settings.speed}x</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="3.0"
            step="0.1"
            value={settings.speed}
            onChange={(e) => updateSetting('speed', parseFloat(e.target.value))}
            className="w-full accent-indigo-500 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Floating Particles Count */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-zinc-400" />
              Stardust Dust Density
            </span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold">{settings.particleCount}</span>
          </div>
          <input
            type="range"
            min="0"
            max="150"
            step="5"
            value={settings.particleCount}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              updateSetting('particleCount', val);
              updateSetting('hasParticles', val > 0);
            }}
            className="w-full accent-indigo-500 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Liquid Scale element */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
              <Minimize className="w-3.5 h-3.5 text-zinc-400" />
              Goo Nucleus Scale
            </span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold">{settings.liquidScale}px</span>
          </div>
          <input
            type="range"
            min="70"
            max="180"
            step="2"
            value={settings.liquidScale}
            onChange={(e) => updateSetting('liquidScale', parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Goo Matrix StdDeviation (Blur amount) */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-zinc-400" />
              Fusion Viscosity
            </span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold">{settings.blurAmount} px</span>
          </div>
          <input
            type="range"
            min="5"
            max="45"
            step="1"
            value={settings.blurAmount}
            onChange={(e) => updateSetting('blurAmount', parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Glow Power */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-zinc-400" />
              Luminescence Glow Level
            </span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">{settings.glowIntensity}</span>
          </div>
          
          <div className="grid grid-cols-3 gap-2 bg-black/60 p-1 border border-white/10 rounded-xl">
            {(['none', 'low', 'high'] as const).map((level) => (
              <button
                key={level}
                onClick={() => updateSetting('glowIntensity', level)}
                className={`py-1.5 rounded-lg text-[10px] uppercase font-bold text-center select-none cursor-pointer transition-all ${
                  settings.glowIntensity === level
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Background Noise & grid toggle */}
        <div className="flex items-center justify-between mt-1 bg-white/2 border border-white/10 rounded-xl p-3">
          <div>
            <span className="text-xs font-medium text-zinc-200 block">Symmetry Energy Grid</span>
            <span className="text-[10px] text-zinc-500 block mt-0.5">Renders cybernetic lines on screen backdrop</span>
          </div>
          <button
            onClick={() => updateSetting('noiseBackground', !settings.noiseBackground)}
            className={`w-11 h-6 rounded-full p-0.5 transition-all outline-none cursor-pointer flex items-center ${
              settings.noiseBackground ? 'bg-indigo-500 justify-end' : 'bg-white/10 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-white shadow-md" />
          </button>
        </div>

      </div>
    </div>
  );
}
