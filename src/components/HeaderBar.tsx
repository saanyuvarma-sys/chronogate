import React from 'react';
import { Cpu, Gamepad2, GraduationCap, Home, Pause, Play, Trophy } from 'lucide-react';
import { SCENARIO_PRESETS } from '../engine/timingEngine';
import { ScenarioId, StudioMode, TimingAnalysis } from '../types/timing';

interface HeaderBarProps {
  mode: StudioMode;
  onModeChange: (mode: StudioMode) => void;
  activeScenario: ScenarioId | null;
  onSelectScenario: (id: ScenarioId) => void;
  analysis: TimingAnalysis;
  isPlaying: boolean;
  onTogglePlay: () => void;
  gameActive: boolean;
  onToggleGame: () => void;
  gameScore: number;
  onGoHome: () => void;
}

const ScrewHead: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 ${className}`} fill="none">
    <circle cx="6" cy="6" r="5" fill="#d4d0c7" stroke="#9e998e" strokeWidth="1" />
    <line x1="3.5" y1="3.5" x2="8.5" y2="8.5" stroke="#78746b" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const HeaderBar: React.FC<HeaderBarProps> = ({
  mode,
  onModeChange,
  activeScenario,
  onSelectScenario,
  analysis,
  isPlaying,
  onTogglePlay,
  gameActive,
  onToggleGame,
  gameScore,
  onGoHome,
}) => {
  return (
    <header className="obsidian-glass relative z-20 rounded-2xl px-4 py-3 mb-3.5">
      <ScrewHead className="absolute top-1.5 left-1.5" />
      <ScrewHead className="absolute top-1.5 right-1.5" />
      <ScrewHead className="absolute bottom-1.5 left-1.5" />
      <ScrewHead className="absolute bottom-1.5 right-1.5" />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between px-2">
        {/* Engraved Braun / TE Instrument Nameplate (Clickable -> Home) */}
        <button
          type="button"
          onClick={onGoHome}
          title="Return to ChronoGate Main Page"
          className="flex items-center gap-3.5 text-left group cursor-pointer focus:outline-none"
        >
          <div className="oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded group-hover:border-orange-500 transition-colors">
            <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z"
                stroke="#2dd4bf"
                strokeWidth="2"
                strokeLinejoin="round"
                fill="rgba(45, 212, 191, 0.1)"
              />
              <path
                d="M9 24 L13.5 27 L9 30"
                stroke="#2dd4bf"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36"
                stroke="#f97316"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24.5" cy="17" r="1.6" fill="#fb923c" />
            </svg>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="text-sm sm:text-base font-extrabold tracking-[0.08em] text-zinc-900 group-hover:text-orange-700 transition-colors uppercase">
                ChronoGate
              </h1>
              <span className="hidden sm:inline-flex items-center rounded border border-zinc-400 bg-zinc-200 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">
                CG-4000 STA/CDC
              </span>
            </div>
            <p className="font-mono text-[10.5px] tracking-wide text-zinc-600 truncate uppercase">
              Live Animated STA, Optical Probe &amp; Timing Blitz Studio
            </p>
          </div>
        </button>

        {/* Right Controls: Home + Live Sweep Play/Pause + Blitz Game + Mode + OLED Status */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={onGoHome}
            className="hw-key flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[10.5px] font-bold text-zinc-800 uppercase"
            title="Back to Main Page"
          >
            <Home className="h-3.5 w-3.5" />
            <span>HOME</span>
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            className={`flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              isPlaying ? 'hw-key-active text-emerald-400' : 'hw-key text-zinc-800'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'LIVE RUN' : 'PAUSED'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleGame}
            className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              gameActive
                ? 'bg-orange-600 text-white border border-orange-700 shadow-inner'
                : 'hw-key text-orange-700 hover:text-orange-900'
            }`}
          >
            {gameActive ? <Trophy className="h-3.5 w-3.5" /> : <Gamepad2 className="h-3.5 w-3.5" />}
            <span>{gameActive ? `BLITZ: ${gameScore} PTS` : 'TIMING BLITZ'}</span>
          </button>

          <div className="obsidian-subpanel inline-flex rounded p-1 gap-1">
            <button
              type="button"
              onClick={() => onModeChange('student')}
              className={`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase transition-all ${
                mode === 'student'
                  ? 'hw-key-active text-teal-300'
                  : 'hw-key text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Guided</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('senior')}
              className={`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase transition-all ${
                mode === 'senior'
                  ? 'hw-key-active text-amber-300'
                  : 'hw-key text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>Signoff</span>
            </button>
          </div>

          <div className="oled-well flex items-center gap-2 rounded px-3 py-1.5 font-mono text-xs font-bold tabular-nums tracking-wider">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
                  analysis.timingMet ? 'bg-emerald-400' : 'bg-rose-500'
                }`}
              />
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  analysis.timingMet ? 'bg-emerald-400' : 'bg-rose-500'
                }`}
              />
            </span>
            <span className={analysis.timingMet ? 'text-emerald-400' : 'text-rose-400'}>
              {analysis.timingMet ? 'TIMING MET' : 'VIOLATION'}
            </span>
          </div>
        </div>
      </div>

      {/* Tactile Hardware Preset Bank */}
      <div className="mt-3 pt-2.5 border-t border-[#c5c1b7] px-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {SCENARIO_PRESETS.map((preset) => {
          const isActive = activeScenario === preset.id;
          const isFailPreset =
            preset.id === 'setup_fail' ||
            preset.id === 'hold_fail' ||
            preset.id === 'async_cdc';

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectScenario(preset.id)}
              title={preset.description}
              className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-[11px] font-bold transition-all ${
                isActive ? 'hw-key-active text-white' : 'hw-key text-zinc-800 hover:text-black'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`h-2.5 w-1 shrink-0 rounded-full ${
                    isActive
                      ? isFailPreset
                        ? 'bg-rose-500'
                        : 'bg-teal-400'
                      : 'bg-zinc-400'
                  }`}
                />
                <span className="truncate">{preset.label}</span>
              </div>
              <span
                className={`shrink-0 font-mono text-[9.5px] font-bold tracking-wider ${
                  isFailPreset
                    ? isActive
                      ? 'text-rose-400'
                      : 'text-rose-700'
                    : isActive
                      ? 'text-emerald-400'
                      : 'text-emerald-700'
                }`}
              >
                {preset.shortTag}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
