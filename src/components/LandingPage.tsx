import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  onEnterStudio: (options?: {
    mode?: StudioMode;
    startGame?: boolean;
    openProbe?: boolean;
  }) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterStudio }) => {
  const [heroFault, setHeroFault] = useState(false);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cg-reveal-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.cg-modules-grid',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.cg-compare-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.cg-compare-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const modules = [
    {
      title: '3D Paperboard PCB View',
      desc: 'Inspect extruded QFP packages, brass pins, crystal oscillators, and live signal packets.',
      icon: <Layers className="h-4 w-4 text-[#2b5b84]" />,
      action: () => onEnterStudio({ mode: 'student' }),
      cta: 'Open 3D PCB',
    },
    {
      title: '4-Ch MSO Oscilloscope',
      desc: 'Sweep live square waves with ΔT slack cursors, 2× zoom, setup/hold apertures, and metastable alerts.',
      icon: <Activity className="h-4 w-4 text-[#c84b31]" />,
      action: () => onEnterStudio({ mode: 'senior' }),
      cta: 'Open MSO Scope',
    },
    {
      title: 'Circuit Photo Scanner',
      desc: 'Scan a circuit via webcam, photo upload, or Demo PCB to identify clock signals and draw the diagram.',
      icon: <Camera className="h-4 w-4 text-[#2e6f56]" />,
      action: () => onEnterStudio({ openProbe: true }),
      cta: 'Launch Scanner',
    },
    {
      title: 'Signal Stamp Blitz',
      desc: 'Play 4 handcrafted timing puzzle cards with wax-seal ratings, integrity meter, and a signoff certificate.',
      icon: <FileCode2 className="h-4 w-4 text-[#b7791f]" />,
      action: () => onEnterStudio({ startGame: true }),
      cta: 'Play Stamp Blitz',
    },
  ];

  return (
    <div
      ref={pageRef}
      className="silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-[#231f1a] flex flex-col"
    >
      <AnimatedBackdrop />

      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-4 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-5">
          {/* Architectural Paper Header */}
          <header className="obsidian-glass rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                  <path
                    d="M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z"
                    stroke="#93c5fd"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    fill="rgba(147, 197, 253, 0.14)"
                  />
                  <path
                    d="M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36"
                    stroke="#fbbf24"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="font-extrabold tracking-tight text-[#231f1a] text-base sm:text-lg block leading-tight">
                  ChronoGate
                </span>
                <span className="font-mono text-[10px] text-[#6b6257] uppercase tracking-wider">
                  Papercraft STA &amp; CDC Studio
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onEnterStudio({ mode: 'student' })}
              className="hw-key-active inline-flex items-center gap-2 rounded-md px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all"
            >
              <span>Enter Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </header>

          {/* Full-Bleed Architectural Papercraft 3D Hero */}
          <section className="obsidian-glass relative rounded-xl overflow-hidden min-h-[460px] lg:min-h-[500px] flex items-center">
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
                  'linear-gradient(90deg, rgba(251,248,242,0.92) 0%, rgba(244,239,230,0.68) 44%, rgba(244,239,230,0.0) 76%)',
              }}
            />

            <div className="relative z-10 w-full p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pointer-events-none">
              <div className="lg:col-span-6 space-y-4 pointer-events-auto">
                <div className="paper-stamp inline-flex items-center gap-2 rounded-md px-3 py-1 font-mono text-[10px] font-bold text-[#2b5b84] uppercase tracking-wider">
                  <span>Drafting Edition • STA • CDC • Optical Scan</span>
                </div>

                <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#231f1a] leading-[1.08]">
                  Precision Silicon Timing.{' '}
                  <span className="text-[#2b5b84]">Zero Metastability.</span>
                </h1>

                <p className="text-xs sm:text-sm text-[#5a5247] leading-relaxed max-w-xl">
                  Built for <strong>beginners</strong> mastering Setup &amp; Hold with tactile
                  paperboard visuals and <strong>senior RTL engineers</strong> signing off OCV,
                  Jitter, Multi-Cycle Paths, 2-FF CDC MTBF, and Synopsys <code>.sdc</code> files.
                </p>

                <AnimeMascot
                  mood={heroFault ? 'alert' : 'happy'}
                  size="sm"
                  caption={
                    heroFault
                      ? 'Timing fault stamped on the board. Fix it or enter Studio.'
                      : 'Drag the 3D paperboard behind me or pick a mode to start.'
                  }
                />

                <div className="grid grid-cols-2 gap-2.5 pt-1 max-w-md">
                  <button
                    type="button"
                    onClick={() => onEnterStudio({ mode: 'student' })}
                    className="hw-key-active inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider"
                  >
                    <GraduationCap className="h-4 w-4 shrink-0" />
                    <span>Beginner</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterStudio({ mode: 'senior' })}
                    className="hw-key inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-[#231f1a] uppercase tracking-wider"
                  >
                    <Cpu className="h-4 w-4 text-[#2b5b84] shrink-0" />
                    <span>Pro Signoff</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterStudio({ startGame: true })}
                    className="hw-key inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-[#c84b31] uppercase tracking-wider"
                  >
                    <Gamepad2 className="h-4 w-4 shrink-0" />
                    <span>Stamp Blitz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterStudio({ openProbe: true })}
                    className="hw-key inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-[#2e6f56] uppercase tracking-wider"
                  >
                    <Camera className="h-4 w-4 shrink-0" />
                    <span>Scan Circuit</span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 hidden lg:block" />
            </div>
          </section>

          {/* 4 Core Instrument Modules */}
          <section className="cg-modules-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {modules.map((m) => (
              <div
                key={m.title}
                className="cg-reveal-card obsidian-glass rounded-xl p-6 flex flex-col justify-between gap-4 h-full hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#231f1a]">{m.title}</h2>
                    {m.icon}
                  </div>
                  <p className="text-xs text-[#5a5247] leading-relaxed">{m.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={m.action}
                  className="hw-key w-full rounded-md py-2.5 px-4 font-mono text-[11px] font-bold text-[#231f1a] uppercase flex items-center justify-between"
                >
                  <span>{m.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#2b5b84]" />
                </button>
              </div>
            ))}
          </section>

          {/* Beginner vs Professional Comparison */}
          <section className="cg-compare-grid grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="cg-compare-card obsidian-glass rounded-xl p-6 space-y-3 h-full">
              <div className="flex items-center justify-between border-b border-[#d5cab8] pb-2.5">
                <span className="font-mono text-xs font-bold text-[#2b5b84] uppercase tracking-wider">
                  Beginner Guided Mode
                </span>
                <GraduationCap className="h-4 w-4 text-[#2b5b84]" />
              </div>
              <ul className="space-y-2.5 text-xs text-[#5a5247]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2e6f56] shrink-0 mt-0.5" />
                  <span>Chrono-chan drafting hints and plain-English Setup/Hold explanations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2e6f56] shrink-0 mt-0.5" />
                  <span>Signal Stamp Blitz card game with wax-seal ratings and signoff certificate.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2e6f56] shrink-0 mt-0.5" />
                  <span>Circuit Photo Scanner to identify clock signals and auto-draw the schematic.</span>
                </li>
              </ul>
            </div>

            <div className="cg-compare-card obsidian-glass rounded-xl p-6 space-y-3 h-full">
              <div className="flex items-center justify-between border-b border-[#d5cab8] pb-2.5">
                <span className="font-mono text-xs font-bold text-[#c84b31] uppercase tracking-wider">
                  Professional Signoff Mode
                </span>
                <Cpu className="h-4 w-4 text-[#c84b31]" />
              </div>
              <ul className="space-y-2.5 text-xs text-[#5a5247]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#c84b31] shrink-0 mt-0.5" />
                  <span>OCV late/early derating (0–15%), Clock Jitter bands, and Multi-Cycle Paths.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#c84b31] shrink-0 mt-0.5" />
                  <span>2-FF &amp; Toggle-Pulse CDC MTBF calculator with tunable flop Tau (20–150 ps).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#c84b31] shrink-0 mt-0.5" />
                  <span>One-click Copy &amp; Download of PrimeTime-ready Synopsys <code>.sdc</code> files.</span>
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Dedicated Footer */}
        <footer className="obsidian-glass rounded-xl p-6 mt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="space-y-2">
              <div className="font-extrabold text-base text-[#231f1a]">ChronoGate</div>
              <p className="text-xs text-[#5a5247] leading-relaxed">
                Architectural papercraft Static Timing Analysis, Clock Domain Crossing, and
                Optical Circuit Scanner studio.
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#2b5b84] uppercase tracking-wider">
                Quick Launch
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-medium text-[#5a5247]">
                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'student' })}
                  className="text-left hover:text-[#2b5b84] transition-colors"
                >
                  Beginner Studio
                </button>
                <button
                  type="button"
                  onClick={() => onEnterStudio({ mode: 'senior' })}
                  className="text-left hover:text-[#2b5b84] transition-colors"
                >
                  Pro Signoff RTL
                </button>
                <button
                  type="button"
                  onClick={() => onEnterStudio({ startGame: true })}
                  className="text-left hover:text-[#c84b31] transition-colors"
                >
                  Stamp Blitz
                </button>
                <button
                  type="button"
                  onClick={() => onEnterStudio({ openProbe: true })}
                  className="text-left hover:text-[#2e6f56] transition-colors"
                >
                  Scan Circuit
                </button>
              </div>
            </div>

            <div className="space-y-2 md:text-right">
              <div className="font-mono text-xs font-bold text-[#2b5b84] uppercase tracking-wider">
                Repository &amp; Credits
              </div>
              <p className="text-xs text-[#5a5247]">Built by Saanyu Varma</p>
              <a
                href="https://github.com/saanyuvarma-sys/chronogate"
                target="_blank"
                rel="noreferrer"
                className="inline-block font-mono text-xs font-semibold text-[#c84b31] hover:underline"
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
