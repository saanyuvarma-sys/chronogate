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
      title: '3D Silicon PCB & Die View',
      desc: 'Inspect extruded QFP packages, metallic leads, crystal oscillators, and live racing data packets.',
      icon: <Layers className="h-4 w-4 text-purple-600" />,
      action: () => onEnterStudio({ mode: 'student' }),
      cta: 'Open 3D PCB',
    },
    {
      title: '4-Ch MSO Oscilloscope',
      desc: 'Sweep live square waves with ΔT slack cursors, 2× zoom, setup/hold apertures, and metastable alerts.',
      icon: <Activity className="h-4 w-4 text-pink-500" />,
      action: () => onEnterStudio({ mode: 'senior' }),
      cta: 'Open MSO Scope',
    },
    {
      title: 'Optical Camera Probe',
      desc: 'Use your webcam, upload a circuit image, or load Demo PCB to stream live signals to the scope.',
      icon: <Camera className="h-4 w-4 text-emerald-600" />,
      action: () => onEnterStudio({ openProbe: true }),
      cta: 'Launch Camera Probe',
    },
    {
      title: 'Timing Blitz & .SDC Signoff',
      desc: 'Clear 4 live silicon defense waves with guided hints or export Synopsys .sdc constraints.',
      icon: <FileCode2 className="h-4 w-4 text-violet-600" />,
      action: () => onEnterStudio({ startGame: true }),
      cta: 'Play Timing Blitz',
    },
  ];

  return (
    <div className="silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-[#2d1f47] flex flex-col">
      <AnimatedBackdrop />

      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-4 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-5">
          {/* Clean Header */}
          <header className="obsidian-glass rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                  <path
                    d="M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z"
                    stroke="#f0abfc"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    fill="rgba(240, 171, 252, 0.18)"
                  />
                  <path
                    d="M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36"
                    stroke="#c084fc"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="font-extrabold tracking-tight text-[#2d1f47] text-base sm:text-lg block leading-tight">
                  ChronoGate
                </span>
                <span className="font-mono text-[10px] text-[#725b96] uppercase tracking-wider">
                  Interactive STA &amp; CDC Studio
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onEnterStudio({ mode: 'student' })}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <span>Enter Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </header>

          {/* Full-Bleed Animated 3D Blush-Lavender Hero Section */}
          <section className="obsidian-glass relative rounded-2xl overflow-hidden min-h-[460px] lg:min-h-[500px] flex items-center">
            <div className="absolute inset-0 z-0">
              <Hero3DScene
                fullBackground
                faultInjected={heroFault}
                onToggleFault={() => setHeroFault((f) => !f)}
              />
            </div>

            <div
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(253,234,245,0.88) 0%, rgba(243,216,247,0.5) 44%, rgba(217,184,252,0.0) 76%)',
              }}
            />

            <div className="relative z-10 w-full p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pointer-events-none">
              <div className="lg:col-span-6 space-y-4 pointer-events-auto">
                <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#2d1f47] leading-[1.08]">
                  Precision Silicon Timing.{' '}
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    Zero Metastability.
                  </span>
                </h1>

                <p className="text-xs sm:text-sm text-[#5c497a] leading-relaxed max-w-xl">
                  Designed for <strong>beginners</strong> learning Setup &amp; Hold with guided
                  visuals and <strong>senior RTL engineers</strong> signing off OCV, Jitter,
                  Multi-Cycle Paths, 2-FF CDC MTBF, and Synopsys <code>.sdc</code> constraints.
                </p>

                <AnimeMascot
                  mood={heroFault ? 'alert' : 'happy'}
                  size="sm"
                  caption={
                    heroFault
                      ? 'Timing violation detected on the 3D board. Click fix or open Studio.'
                      : 'Drag the 3D board behind me or choose a mode below to begin.'
                  }
                />

                <div className="grid grid-cols-2 gap-2.5 pt-1 max-w-md">
                  <button
                    type="button"
                    onClick={() => onEnterStudio({ mode: 'student' })}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                  >
                    <GraduationCap className="h-4 w-4 shrink-0" />
                    <span>Beginner</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterStudio({ mode: 'senior' })}
                    className="hw-key inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-[#2d1f47] uppercase tracking-wider"
                  >
                    <Cpu className="h-4 w-4 text-purple-600 shrink-0" />
                    <span>Pro Signoff</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterStudio({ startGame: true })}
                    className="hw-key inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-pink-600 uppercase tracking-wider"
                  >
                    <Gamepad2 className="h-4 w-4 shrink-0" />
                    <span>Timing Blitz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterStudio({ openProbe: true })}
                    className="hw-key inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider"
                  >
                    <Camera className="h-4 w-4 shrink-0" />
                    <span>Camera Probe</span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 hidden lg:block" />
            </div>
          </section>

          {/* 4 Core Instrument Modules — Aligned Equal-Height Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {modules.map((m) => (
              <div
                key={m.title}
                className="obsidian-glass rounded-2xl p-6 flex flex-col justify-between gap-4 h-full hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#2d1f47]">{m.title}</h2>
                    {m.icon}
                  </div>
                  <p className="text-xs text-[#5c497a] leading-relaxed">{m.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={m.action}
                  className="hw-key w-full rounded-full py-2.5 px-4 font-mono text-[11px] font-bold text-[#2d1f47] uppercase flex items-center justify-between"
                >
                  <span>{m.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-purple-500" />
                </button>
              </div>
            ))}
          </section>

          {/* Beginner vs Professional Comparison — Aligned 2-Column Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="obsidian-glass rounded-2xl p-6 space-y-3 h-full">
              <div className="flex items-center justify-between border-b border-purple-200/80 pb-2.5">
                <span className="font-mono text-xs font-bold text-purple-700 uppercase tracking-wider">
                  Beginner Guided Mode
                </span>
                <GraduationCap className="h-4 w-4 text-purple-500" />
              </div>
              <ul className="space-y-2.5 text-xs text-[#5c497a]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Chrono-chan guided tips and plain-English Setup/Hold diagnostics.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>4-Wave Timing Blitz game with live actionable slider hints.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Optical Camera &amp; Demo PCB Probe to scan real circuits onto the scope.</span>
                </li>
              </ul>
            </div>

            <div className="obsidian-glass rounded-2xl p-6 space-y-3 h-full">
              <div className="flex items-center justify-between border-b border-pink-200/80 pb-2.5">
                <span className="font-mono text-xs font-bold text-pink-700 uppercase tracking-wider">
                  Professional Signoff Mode
                </span>
                <Cpu className="h-4 w-4 text-pink-500" />
              </div>
              <ul className="space-y-2.5 text-xs text-[#5c497a]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-pink-500 shrink-0 mt-0.5" />
                  <span>OCV late/early derating (0–15%), Clock Jitter bands, and Multi-Cycle Paths.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-pink-500 shrink-0 mt-0.5" />
                  <span>2-FF &amp; Toggle-Pulse CDC MTBF calculator with tunable flop Tau (20–150 ps).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-pink-500 shrink-0 mt-0.5" />
                  <span>One-click Copy &amp; Download of PrimeTime-ready Synopsys <code>.sdc</code> files.</span>
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Dedicated Structured Footer */}
        <footer className="obsidian-glass rounded-2xl p-6 mt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="space-y-2">
              <div className="font-extrabold text-base text-[#2d1f47]">ChronoGate</div>
              <p className="text-xs text-[#5c497a] leading-relaxed">
                Interactive Static Timing Analysis, Clock Domain Crossing, and Optical Circuit
                Probe studio for VLSI learners and RTL engineers.
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-purple-700 uppercase tracking-wider">
                Quick Launch
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-medium text-[#5c497a]">
                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'student' })}
                  className="text-left hover:text-purple-600 transition-colors"
                >
                  Beginner Studio
                </button>
                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'senior' })}
                  className="text-left hover:text-purple-600 transition-colors"
                >
                  Pro Signoff RTL
                </button>
                <button
                  type="button"
                  onClick={() => onEnterStudio({ startGame: true })}
                  className="text-left hover:text-purple-600 transition-colors"
                >
                  Timing Blitz
                </button>
                <button
                  type="button"
                  onClick={() => onEnterStudio({ openProbe: true })}
                  className="text-left hover:text-purple-600 transition-colors"
                >
                  Camera Probe
                </button>
              </div>
            </div>

            <div className="space-y-2 md:text-right">
              <div className="font-mono text-xs font-bold text-purple-700 uppercase tracking-wider">
                Repository &amp; Credits
              </div>
              <p className="text-xs text-[#5c497a]">Built by Saanyu Varma</p>
              <a
                href="https://github.com/saanyuvarma-sys/chronogate"
                target="_blank"
                rel="noreferrer"
                className="inline-block font-mono text-xs font-semibold text-pink-600 hover:underline"
              >
                github.com/saanyuvarma-sys/chronogate
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
