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
    <header className="obsidian-glass relative z-20 rounded-xl px-4 sm:px-5 py-3 mb-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Clickable Brand Logo -> Returns to Main Page */}
        <button
          type="button"
          onClick={onGoHome}
          title="Return to ChronoGate Main Page"
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
        >
          <div className="oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded-lg group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z"
                stroke="#93c5fd"
                strokeWidth="2.2"
                strokeLinejoin="round"
                fill="rgba(147, 197, 253, 0.14)"
              />
              <path
                d="M9 24 L13.5 27 L9 30"
                stroke="#93c5fd"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36"
                stroke="#fbbf24"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24.5" cy="17" r="1.6" fill="#fef3c7" />
            </svg>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-[#231f1a] group-hover:text-[#2b5b84] transition-colors leading-tight">
                ChronoGate
              </h1>
            </div>
            <p className="font-mono text-[10px] tracking-wider text-[#6b6257] truncate uppercase">
              Papercraft STA &amp; CDC Studio
            </p>
          </div>
        </button>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onGoHome}
            className="hw-key flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[10.5px] font-bold text-[#231f1a] uppercase"
            title="Back to Main Page"
          >
            <Home className="h-3.5 w-3.5 text-[#2b5b84]" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              isPlaying ? 'hw-key-active' : 'hw-key text-[#231f1a]'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 text-[#2e6f56]" />}
            <span>{isPlaying ? 'Live' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleGame}
            className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              gameActive
                ? 'bg-[#c84b31] text-white border border-[#92321e] shadow-sm'
                : 'hw-key text-[#c84b31]'
            }`}
          >
            {gameActive ? <Trophy className="h-3.5 w-3.5" /> : <Gamepad2 className="h-3.5 w-3.5" />}
            <span>{gameActive ? `Stamps: ${gameScore}` : 'Stamp Blitz'}</span>
          </button>

          <div className="obsidian-subpanel inline-flex rounded-md p-0.5 gap-0.5">
            <button
              type="button"
              onClick={() => onModeChange('student')}
              className={`flex items-center gap-1.5 rounded-sm px-3 py-1 text-[11px] font-bold uppercase transition-all ${
                mode === 'student' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Beginner</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('senior')}
              className={`flex items-center gap-1.5 rounded-sm px-3 py-1 text-[11px] font-bold uppercase transition-all ${
                mode === 'senior' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>Signoff</span>
            </button>
          </div>

          <div className="oled-well flex items-center gap-2 rounded-md px-3.5 py-1.5 font-mono text-[11px] font-bold tabular-nums tracking-wider">
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
                  analysis.timingMet ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  analysis.timingMet ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              />
            </span>
            <span className={analysis.timingMet ? 'text-emerald-300' : 'text-rose-300'}>
              {analysis.timingMet ? 'TIMING MET' : 'VIOLATION'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick-Load Preset Strip */}
      <div className="mt-3 pt-2.5 border-t border-[#d5cab8] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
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
              className={`flex items-center justify-between gap-2 rounded-md px-3 py-1.5 text-left text-[11px] font-bold transition-all ${
                isActive ? 'hw-key-active' : 'hw-key text-[#231f1a]'
              }`}
            >
              <span className="truncate">{preset.label}</span>
              <span
                className={`shrink-0 rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : isFailPreset
                      ? 'bg-[#fae6e2] text-[#a93821]'
                      : 'bg-[#e3efe8] text-[#235742]'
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
