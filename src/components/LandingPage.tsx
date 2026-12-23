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
  ShieldCheck,
} from 'lucide-react';
import { StudioMode } from '../types/timing';
import { Hero3DScene } from './Hero3DScene';

interface LandingPageProps {
  onEnterStudio: (options?: {
    mode?: StudioMode;
    startGame?: boolean;
    openProbe?: boolean;
  }) => void;
}

const ScrewHead: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 ${className}`} fill="none">
    <circle cx="6" cy="6" r="5" fill="#d4d0c7" stroke="#9e998e" strokeWidth="1" />
    <line
      x1="3.5"
      y1="3.5"
      x2="8.5"
      y2="8.5"
      stroke="#78746b"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterStudio }) => {
  const [heroFault, setHeroFault] = useState(false);

  const modules = [
    {
      num: '01',
      title: '3D Silicon PCB & Die View',
      desc: 'Inspect extruded QFP IC packages, gull-wing leads, crystal oscillators, and live racing data packets.',
      icon: <Layers className="h-4 w-4 text-teal-700" />,
      action: () => onEnterStudio({ mode: 'student' }),
      cta: 'Open 3D PCB',
    },
    {
      num: '02',
      title: '4-Ch MSO Oscilloscope',
      desc: 'Sweep live square waves with ΔT slack cursors, 2× zoom, setup/hold apertures, and metastable X alerts.',
      icon: <Activity className="h-4 w-4 text-orange-600" />,
      action: () => onEnterStudio({ mode: 'senior' }),
      cta: 'Open MSO Scope',
    },
    {
      num: '03',
      title: 'Optical Camera Circuit Probe',
      desc: 'Point your webcam or upload any circuit photo to detect active nodes and stream signals to the scope.',
      icon: <Camera className="h-4 w-4 text-emerald-700" />,
      action: () => onEnterStudio({ openProbe: true }),
      cta: 'Launch Camera Probe',
    },
    {
      num: '04',
      title: 'Timing Blitz & .SDC Signoff',
      desc: 'Race 4 live silicon defense waves with step-by-step hints or export Synopsys .sdc constraints.',
      icon: <FileCode2 className="h-4 w-4 text-purple-700" />,
      action: () => onEnterStudio({ startGame: true }),
      cta: 'Play Timing Blitz',
    },
  ];

  return (
    <div className="silicon-wafer-bg min-h-screen w-full overflow-x-hidden text-zinc-900">
      <div className="w-full px-3 sm:px-6 py-4 space-y-4">
        {/* Top Instrument Header */}
        <header className="obsidian-glass relative rounded-md px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <ScrewHead className="absolute top-1.5 left-1.5" />
          <ScrewHead className="absolute top-1.5 right-1.5" />
          <ScrewHead className="absolute bottom-1.5 left-1.5" />
          <ScrewHead className="absolute bottom-1.5 right-1.5" />

          <div className="flex items-center gap-3 px-1">
            <div className="oled-well flex h-9 w-9 shrink-0 items-center justify-center rounded">
              <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                <path
                  d="M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z"
                  stroke="#2dd4bf"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fill="rgba(45, 212, 191, 0.1)"
                />
                <path
                  d="M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36"
                  stroke="#f97316"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-[0.08em] text-zinc-900 uppercase text-sm sm:text-base">
                  ChronoGate
                </span>
                <span className="rounded border border-zinc-400 bg-zinc-200 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-orange-700 uppercase">
                  CG-4000
                </span>
              </div>
              <p className="font-mono text-[9.5px] sm:text-[10px] text-zinc-600 uppercase tracking-wider truncate">
                STA • CDC • Optical Circuit Analyzer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-1 ml-auto">
            <div className="oled-well hidden md:flex items-center gap-2 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold text-emerald-400 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>3D ENGINE READY</span>
            </div>
            <button
              type="button"
              onClick={() => onEnterStudio({ mode: 'student' })}
              className="inline-flex items-center gap-2 rounded bg-orange-600 hover:bg-orange-700 text-white border border-orange-700 px-3.5 sm:px-4 py-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow transition-all"
            >
              <span>Enter Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Full-Width 3D Dynamic Interactive Hero Section */}
        <section className="obsidian-glass relative rounded-md p-4 sm:p-6">
          <ScrewHead className="absolute top-2 left-2" />
          <ScrewHead className="absolute top-2 right-2" />
          <ScrewHead className="absolute bottom-2 left-2" />
          <ScrewHead className="absolute bottom-2 right-2" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded border border-zinc-400 bg-zinc-200/80 px-2.5 py-1 font-mono text-[10px] sm:text-[10.5px] font-bold text-zinc-800 uppercase tracking-widest">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                <span>3D Static Timing &amp; CDC Bench</span>
              </div>

              <h1 className="text-2xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-zinc-900 leading-[1.08]">
                Precision Silicon Timing.{' '}
                <span className="text-orange-600">Zero Metastability.</span>
              </h1>

              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                Explore real-time 3D chip propagation, OCV derating, Clock Jitter, 2-FF CDC MTBF
                physics, live camera circuit probing, and Synopsys <code>.sdc</code> constraints.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'student' })}
                  className="inline-flex items-center justify-center gap-2 rounded bg-orange-600 hover:bg-orange-700 text-white border border-orange-800 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                >
                  <GraduationCap className="h-4 w-4 shrink-0" />
                  <span>Guided Studio</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'senior' })}
                  className="hw-key inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-bold text-zinc-900 uppercase tracking-wider"
                >
                  <Cpu className="h-4 w-4 text-teal-700 shrink-0" />
                  <span>Signoff RTL</span>
                </button>

                <button
                  type="button"
                  onClick={() => onEnterStudio({ startGame: true })}
                  className="hw-key inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-bold text-orange-700 uppercase tracking-wider"
                >
                  <Gamepad2 className="h-4 w-4 shrink-0" />
                  <span>Play Timing Blitz</span>
                </button>

                <button
                  type="button"
                  onClick={() => onEnterStudio({ openProbe: true })}
                  className="hw-key inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-bold text-emerald-800 uppercase tracking-wider"
                >
                  <Camera className="h-4 w-4 shrink-0" />
                  <span>Camera Probe</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Hero3DScene
                faultInjected={heroFault}
                onToggleFault={() => setHeroFault((f) => !f)}
              />
            </div>
          </div>
        </section>

        {/* 4 Core Hardware Modules */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {modules.map((m) => (
            <div
              key={m.num}
              className="obsidian-glass rounded-md p-4 flex flex-col justify-between gap-3 h-full"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-zinc-500">{m.num} //</span>
                  {m.icon}
                </div>
                <h2 className="text-sm font-extrabold text-zinc-900">{m.title}</h2>
                <p className="text-xs text-zinc-700 leading-relaxed">{m.desc}</p>
              </div>

              <button
                type="button"
                onClick={m.action}
                className="hw-key w-full rounded py-2 px-3 font-mono text-[11px] font-bold text-zinc-900 uppercase flex items-center justify-between"
              >
                <span>{m.cta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-orange-600" />
              </button>
            </div>
          ))}
        </section>

        {/* Scrollable Dual-Workflow Comparison & Specs Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          <div className="obsidian-glass rounded-md p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#c5c1b7] pb-2">
              <span className="font-mono text-xs font-bold text-teal-800 uppercase tracking-wider">
                MODE 01 // STUDENT &amp; GUIDED LEARNING
              </span>
              <GraduationCap className="h-4 w-4 text-teal-700" />
            </div>
            <ul className="space-y-2 text-xs text-zinc-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                <span>Visual Setup &amp; Hold aperture windows with plain-English timing diagnostics.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                <span>4-Wave Timing Blitz game with live actionable slider hints and streak scoring.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                <span>Optical Camera &amp; Image Circuit Probe to measure real breadboard/PCB circuits.</span>
              </li>
            </ul>
          </div>

          <div className="obsidian-glass rounded-md p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#c5c1b7] pb-2">
              <span className="font-mono text-xs font-bold text-orange-700 uppercase tracking-wider">
                MODE 02 // SIGNOFF &amp; SENIOR RTL ENGINEER
              </span>
              <Cpu className="h-4 w-4 text-orange-600" />
            </div>
            <ul className="space-y-2 text-xs text-zinc-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <span>OCV late/early derating (0–15%), Clock Jitter uncertainty bands, and Multi-Cycle Paths (MCP 1–4).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <span>2-FF &amp; Toggle-Pulse CDC MTBF reliability calculator with tunable flop Tau (τ = 20–150 ps).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <span>One-click Copy &amp; Download of PrimeTime-ready Synopsys <code>.sdc</code> constraint files.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Instrument Footer */}
        <footer className="obsidian-subpanel rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-zinc-600 uppercase">
          <span>CHRONOGATE CG-4000 // INTERACTIVE STA &amp; CDC STUDIO</span>
          <span>WEBGL 3D • 4-CH MSO • OPTICAL PROBE • SYNOPSYS .SDC</span>
        </footer>
      </div>
    </div>
  );
};
