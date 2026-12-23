import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  FileCode2,
  Gamepad2,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { StudioMode } from '../types/timing';
import { Hero3DScene } from './Hero3DScene';
import { AnimeMascot } from './AnimeMascot';
import { AnimatedBackdrop } from './AnimatedBackdrop';

interface LandingPageProps {
  onEnterStudio: (options?: {
    mode?: StudioMode;
    startGame?: boolean;
    openProbe?: boolean;
  }) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterStudio }) => {
  const [heroFault, setHeroFault] = useState(false);

  const modules = [
    {
      num: '01',
      title: '3D Silicon PCB & Die View',
      desc: 'Inspect extruded QFP IC packages, metallic pins, crystal oscillators, and live racing data packets.',
      icon: <Layers className="h-4 w-4 text-violet-500" />,
      action: () => onEnterStudio({ mode: 'student' }),
      cta: 'Open 3D PCB',
    },
    {
      num: '02',
      title: '4-Ch MSO Oscilloscope',
      desc: 'Sweep live square waves with ΔT slack cursors, 2× zoom, setup/hold apertures, and metastable X alerts.',
      icon: <Activity className="h-4 w-4 text-rose-500" />,
      action: () => onEnterStudio({ mode: 'senior' }),
      cta: 'Open MSO Scope',
    },
    {
      num: '03',
      title: 'Optical Camera Circuit Probe',
      desc: 'Turn on your webcam, upload a circuit image, or load Demo PCB to stream live signals to the scope.',
      icon: <Camera className="h-4 w-4 text-emerald-600" />,
      action: () => onEnterStudio({ openProbe: true }),
      cta: 'Launch Camera Probe',
    },
    {
      num: '04',
      title: 'Timing Blitz & .SDC Signoff',
      desc: 'Race 4 live silicon defense waves with step-by-step hints or export Synopsys .sdc constraints.',
      icon: <FileCode2 className="h-4 w-4 text-amber-600" />,
      action: () => onEnterStudio({ startGame: true }),
      cta: 'Play Timing Blitz',
    },
  ];

  return (
    <div className="silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-slate-800">
      <AnimatedBackdrop />
      <div className="relative z-10 w-full px-3 sm:px-6 py-4 space-y-4">
        {/* Cute Pastel Header */}
        <header className="obsidian-glass rounded-2xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                <path
                  d="M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z"
                  stroke="#c4b5fd"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  fill="rgba(196, 181, 253, 0.16)"
                />
                <path
                  d="M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36"
                  stroke="#fda4af"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-slate-900 text-base sm:text-lg">
                  ChronoGate
                </span>
                <span className="rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono text-[9.5px] font-bold text-rose-600 uppercase">
                  PEACH EDITION
                </span>
              </div>
              <p className="font-mono text-[9.5px] sm:text-[10px] text-slate-500 uppercase tracking-wider truncate">
                STA • CDC • Optical Circuit Studio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <div className="hidden md:flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-mono text-[10.5px] font-bold text-emerald-700 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>3D STUDIO READY</span>
            </div>
            <button
              type="button"
              onClick={() => onEnterStudio({ mode: 'student' })}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-orange-400 hover:from-rose-500 hover:to-orange-500 text-white px-4 sm:px-5 py-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <span>Enter Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Full-Bleed Animated 3D Peach Hero Section */}
        <section className="obsidian-glass relative rounded-2xl overflow-hidden min-h-[460px] lg:min-h-[500px] flex items-center">
          {/* 3D WebGL Animation as the Full Hero Background */}
          <div className="absolute inset-0 z-0">
            <Hero3DScene
              fullBackground
              faultInjected={heroFault}
              onToggleFault={() => setHeroFault((f) => !f)}
            />
          </div>

          {/* Light Left-Only Readability Scrim so 3D Background Remains Crisp & Vivid */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,245,238,0.78) 0%, rgba(255,235,224,0.42) 42%, rgba(255,220,202,0.0) 75%)',
            }}
          />

          <div className="relative z-10 w-full p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pointer-events-none">
            <div className="lg:col-span-6 space-y-4 pointer-events-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/85 px-3 py-1 font-mono text-[10px] font-bold text-orange-700 uppercase tracking-wider shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <span>Peach Anime 3D Timing Bench</span>
              </div>

              <h1 className="text-2xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#2e1a12] leading-[1.08]">
                Precision Silicon Timing.{' '}
                <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                  Zero Metastability.
                </span>
              </h1>

              <p className="text-xs sm:text-sm text-[#5c3d2e] leading-relaxed max-w-xl">
                Designed for both <strong>beginners</strong> learning Setup &amp; Hold with cute
                guided visuals and <strong>senior RTL engineers</strong> signing off OCV, Jitter,
                Multi-Cycle Paths, 2-FF CDC MTBF, and Synopsys <code>.sdc</code> files.
              </p>

              {/* Cute Anime Mascot Companion */}
              <AnimeMascot
                mood={heroFault ? 'alert' : 'happy'}
                size="sm"
                caption={
                  heroFault
                    ? 'Eep! Timing violation on the 3D board! Click fix or enter Studio!'
                    : 'Hi! I’m Chrono-chan ✨ Drag the 3D board behind me or enter Studio!'
                }
              />

              <div className="grid grid-cols-2 gap-2.5 pt-1 max-w-md">
                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'student' })}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white px-3 sm:px-4 py-2.5 font-mono text-[10.5px] sm:text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                >
                  <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>Beginner</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 hidden sm:inline" />
                </button>

                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'senior' })}
                  className="hw-key inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-2.5 font-mono text-[10.5px] sm:text-xs font-bold text-[#3b2318] uppercase tracking-wider"
                >
                  <Cpu className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-600 shrink-0" />
                  <span>Pro Signoff</span>
                </button>

                <button
                  type="button"
                  onClick={() => onEnterStudio({ startGame: true })}
                  className="hw-key inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-2.5 font-mono text-[10.5px] sm:text-xs font-bold text-rose-600 uppercase tracking-wider"
                >
                  <Gamepad2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>Timing Blitz</span>
                </button>

                <button
                  type="button"
                  onClick={() => onEnterStudio({ openProbe: true })}
                  className="hw-key inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-2.5 font-mono text-[10.5px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider"
                >
                  <Camera className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>Camera Probe</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 hidden lg:block" />
          </div>
        </section>

        {/* 4 Core Hardware Modules — Uniform UI/UX Card Alignment */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {modules.map((m) => (
            <div
              key={m.num}
              className="obsidian-glass rounded-2xl p-6 flex flex-col justify-between gap-4 h-full"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-orange-500">{m.num} //</span>
                  {m.icon}
                </div>
                <h2 className="text-base font-extrabold text-[#2e1a12]">{m.title}</h2>
                <p className="text-xs text-[#5c3d2e] leading-relaxed">{m.desc}</p>
              </div>

              <button
                type="button"
                onClick={m.action}
                className="hw-key w-full rounded-full py-2.5 px-4 font-mono text-[11px] font-bold text-[#3b2318] uppercase flex items-center justify-between"
              >
                <span>{m.cta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-orange-500" />
              </button>
            </div>
          ))}
        </section>

        {/* Scrollable Beginner vs Professional Comparison — Aligned 2-Column Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="obsidian-glass rounded-2xl p-6 space-y-3 h-full">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-2.5">
              <span className="font-mono text-xs font-bold text-orange-700 uppercase tracking-wider">
                BEGINNER MODE // GUIDED &amp; KAWAII COACH
              </span>
              <GraduationCap className="h-4 w-4 text-orange-500" />
            </div>
            <ul className="space-y-2.5 text-xs text-[#5c3d2e]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Friendly Chrono-chan mascot tips &amp; plain-English Setup/Hold explanations.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>4-Wave Timing Blitz game with live actionable slider hints and streak scoring.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Optical Camera &amp; Demo PCB Probe to scan real circuits onto the oscilloscope.</span>
              </li>
            </ul>
          </div>

          <div className="obsidian-glass rounded-2xl p-6 space-y-3 h-full">
            <div className="flex items-center justify-between border-b border-rose-200/80 pb-2.5">
              <span className="font-mono text-xs font-bold text-rose-700 uppercase tracking-wider">
                PROFESSIONAL MODE // SIGNOFF &amp; SENIOR RTL
              </span>
              <Cpu className="h-4 w-4 text-rose-500" />
            </div>
            <ul className="space-y-2.5 text-xs text-[#5c3d2e]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <span>OCV late/early derating (0–15%), Clock Jitter bands, and Multi-Cycle Paths (MCP 1–4).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <span>2-FF &amp; Toggle-Pulse CDC MTBF reliability calculator with tunable flop Tau (20–150 ps).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <span>One-click Copy &amp; Download of PrimeTime-ready Synopsys <code>.sdc</code> constraint files.</span>
              </li>
            </ul>
          </div>
        </section>

        <footer className="obsidian-subpanel rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-slate-600 uppercase">
          <span>CHRONOGATE // PEACH ANIME STA &amp; CDC STUDIO</span>
          <span>WEBGL 3D • 4-CH MSO • OPTICAL CAMERA PROBE • SYNOPSYS .SDC</span>
        </footer>
      </div>
    </div>
  );
};
