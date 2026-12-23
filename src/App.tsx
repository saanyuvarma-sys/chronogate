import { useEffect, useMemo, useState } from 'react';
import { Camera, Cpu, Flame, HelpCircle, Layers, RotateCcw, Timer, Trophy, X } from 'lucide-react';
import { HeaderBar } from './components/HeaderBar';
import { ParameterConsole } from './components/ParameterConsole';
import { RtlSchematic } from './components/RtlSchematic';
import { SvgOscilloscope } from './components/SvgOscilloscope';
import { InspectorPanel } from './components/InspectorPanel';
import { CircuitVision } from './components/CircuitVision';
import { LandingPage } from './components/LandingPage';
import { AnimatedBackdrop } from './components/AnimatedBackdrop';
import { analyzeTiming, SCENARIO_PRESETS } from './engine/timingEngine';
import { ScenarioId, StudioMode, TimingParams } from './types/timing';

const GAME_WAVES: {
  title: string;
  scenarioId: ScenarioId;
  brief: string;
  check: (p: TimingParams, met: boolean, mtbfSafe: boolean) => boolean;
}[] = [
  {
    title: 'WAVE 1: OVERCLOCK SETUP',
    scenarioId: 'setup_fail',
    brief: 'Eliminate the Setup Violation! Lower T_comb or increase T_clk until TIMING MET.',
    check: (_p, met) => met,
  },
  {
    title: 'WAVE 2: HOLD RACE CONDITION',
    scenarioId: 'hold_fail',
    brief: 'Fix the Fast-Path Hold Fail! Increase T_comb or reduce positive T_skew.',
    check: (_p, met) => met,
  },
  {
    title: 'WAVE 3: ASYNC CDC STORM',
    scenarioId: 'async_cdc',
    brief: 'Switch Capture Stage to 2-FF CDC (or TOGGLE) and reach MTBF ≥ 100 yrs!',
    check: (p, met, mtbfSafe) => p.topology !== 'single_ff' && met && mtbfSafe,
  },
  {
    title: 'WAVE 4: SLOW DATAPATH (MCP)',
    scenarioId: 'setup_fail',
    brief: 'Close timing while keeping Clock Period ≤ 5.0 ns!',
    check: (p, met) => p.tClk <= 5.0 && met,
  },
];

export function App() {
  const [pageView, setPageView] = useState<'landing' | 'studio'>('landing');
  const [mode, setMode] = useState<StudioMode>('student');
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>('nominal');
  const [params, setParams] = useState<TimingParams>(SCENARIO_PRESETS[0].params);
  const [centerBayTab, setCenterBayTab] = useState<'pcb' | 'probe'>('pcb');

  // Live animation loop (60fps phase 0..1)
  const [isPlaying, setIsPlaying] = useState(true);
  const [simPhase, setSimPhase] = useState(0);

  // Timing Blitz Game Mode state
  const [gameActive, setGameActive] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(true);
  const [gameWon, setGameWon] = useState(false);
  const [waveIdx, setWaveIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);
  const [timeLeft, setTimeLeft] = useState(30);
  const [lockProgress, setLockProgress] = useState(0);
  const [waveBanner, setWaveBanner] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeTiming(params, mode), [params, mode]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setSimPhase((prev) => (prev + dt * 0.42) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const loadWave = (idx: number) => {
    if (idx >= GAME_WAVES.length) {
      setGameWon(true);
      return;
    }
    const wave = GAME_WAVES[idx];
    const preset = SCENARIO_PRESETS.find((p) => p.id === wave.scenarioId)!;
    setWaveIdx(idx);
    setActiveScenario(wave.scenarioId);
    setParams({ ...preset.params });
    setTimeLeft(30);
    setLockProgress(0);
  };

  const handleToggleGame = () => {
    if (gameActive) {
      setGameActive(false);
      setWaveBanner(null);
      setGameWon(false);
    } else {
      setGameActive(true);
      setShowHowToPlay(true);
      setGameWon(false);
      setScore(0);
      setStreak(1);
      setIsPlaying(true);
      setCenterBayTab('pcb');
      loadWave(0);
    }
  };

  // Game countdown & timing-lock progression (paused while reading How-To-Play or after winning)
  useEffect(() => {
    if (!gameActive || showHowToPlay || gameWon) return;
    const currentWave = GAME_WAVES[waveIdx];
    const passedNow = currentWave.check(params, analysis.timingMet, analysis.mtbfSafe);

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 0.1) {
          setStreak(1);
          setWaveBanner('TIME UP — RETRYING WAVE!');
          setTimeout(() => setWaveBanner(null), 1800);
          loadWave(waveIdx);
          return 30;
        }
        return Number((t - 0.1).toFixed(1));
      });

      setLockProgress((lp) => {
        if (passedNow) {
          const next = lp + 10;
          if (next >= 100) {
            const pts = 250 * streak;
            setScore((s) => s + pts);
            setStreak((st) => st + 1);
            setWaveBanner(`WAVE CLEARED! +${pts} PTS`);
            setTimeout(() => setWaveBanner(null), 1800);
            loadWave(waveIdx + 1);
            return 0;
          }
          return next;
        }
        return Math.max(0, lp - 8);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [gameActive, showHowToPlay, gameWon, waveIdx, params, analysis.timingMet, analysis.mtbfSafe, streak]);

  const handleSelectScenario = (id: ScenarioId) => {
    const preset = SCENARIO_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setActiveScenario(id);
    setParams({ ...preset.params });
  };

  const handleParamChange = (patch: Partial<TimingParams>) => {
    setActiveScenario(null);
    setParams((prev) => ({ ...prev, ...patch }));
  };

  const currentWave = GAME_WAVES[waveIdx];

  const handleEnterStudio = (options?: {
    mode?: StudioMode;
    startGame?: boolean;
    openProbe?: boolean;
  }) => {
    if (options?.mode) setMode(options.mode);
    if (options?.openProbe) setCenterBayTab('probe');
    else setCenterBayTab('pcb');

    if (options?.startGame) {
      setGameActive(true);
      setScore(0);
      setStreak(1);
      setIsPlaying(true);
      loadWave(0);
    } else {
      setGameActive(false);
    }
    setPageView('studio');
  };

  if (pageView === 'landing') {
    return <LandingPage onEnterStudio={handleEnterStudio} />;
  }

  return (
    <div className="silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-slate-800">
      <AnimatedBackdrop />
      <div className="relative z-10 w-full px-3 sm:px-5 py-3.5">
        <HeaderBar
          mode={mode}
          onModeChange={setMode}
          activeScenario={activeScenario}
          onSelectScenario={handleSelectScenario}
          analysis={analysis}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          gameActive={gameActive}
          onToggleGame={handleToggleGame}
          gameScore={score}
          onGoHome={() => setPageView('landing')}
        />

        {/* Timing Blitz Arcade HUD Banner */}
        {gameActive && (
          <div className="oled-well rounded-md px-4 py-3 mb-3.5 space-y-2.5 border-2 border-orange-500/80">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="rounded bg-orange-600 px-2 py-0.5 font-mono text-[10.5px] font-bold text-white uppercase">
                  {gameWon ? 'ALL 4 WAVES CLEARED!' : `${currentWave.title} (${waveIdx + 1}/4)`}
                </span>
                <span className="font-mono text-xs text-zinc-200 truncate">
                  {waveBanner ? (
                    <strong className="text-emerald-400">{waveBanner}</strong>
                  ) : gameWon ? (
                    <strong className="text-amber-300">
                      FINAL SCORE: {score} PTS — SILICON SIGNOFF CHAMPION!
                    </strong>
                  ) : (
                    currentWave.brief
                  )}
                </span>
              </div>

              <div className="flex items-center gap-3 font-mono text-xs tabular-nums shrink-0">
                <button
                  type="button"
                  onClick={() => setShowHowToPlay((h) => !h)}
                  className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-amber-300 hover:text-white"
                >
                  <HelpCircle className="h-3 w-3" />
                  <span>{showHowToPlay ? 'HIDE GUIDE' : 'HOW TO PLAY'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGameWon(false);
                    setScore(0);
                    setStreak(1);
                    loadWave(0);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-teal-300 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>RESTART</span>
                </button>
                <div className="flex items-center gap-1 text-amber-300">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>{score}</span>
                </div>
                <div className="flex items-center gap-1 text-orange-400">
                  <Flame className="h-3.5 w-3.5" />
                  <span>×{streak}</span>
                </div>
                <div className="flex items-center gap-1 text-teal-300">
                  <Timer className="h-3.5 w-3.5" />
                  <span>{timeLeft.toFixed(0)}s</span>
                </div>
                <div className="w-24 h-2.5 rounded bg-zinc-800 overflow-hidden border border-zinc-700" title="Hold TIMING MET to fill Lock Bar">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-100"
                    style={{ width: `${lockProgress}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleToggleGame}
                  className="text-zinc-400 hover:text-white"
                  title="Exit Timing Blitz"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Step-by-Step How-To-Play Card (shown at start or toggled) */}
            {showHowToPlay && (
              <div className="rounded bg-zinc-900/90 border border-zinc-700 p-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-200">
                <div className="space-y-1 font-mono text-[11px]">
                  <div className="text-amber-300 font-bold uppercase">
                    HOW TO PLAY TIMING BLITZ:
                  </div>
                  <div>
                    1. Look at the <strong className="text-rose-400">VIOLATION</strong> badge on the top-right.
                  </div>
                  <div>
                    2. Use the <strong>Left Signal Controls</strong> (slide{' '}
                    <span className="text-emerald-300">Comb. Logic</span>,{' '}
                    <span className="text-teal-300">Clock Period</span>,{' '}
                    <span className="text-amber-300">Clock Skew</span>, or click{' '}
                    <span className="text-teal-300">2-FF CDC</span>) until the status turns{' '}
                    <strong className="text-emerald-400">TIMING MET</strong>.
                  </div>
                  <div>
                    3. Hold <strong className="text-emerald-400">TIMING MET</strong> for 1 second so the green Lock Bar hits 100% to clear the wave!
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHowToPlay(false)}
                  className="rounded bg-orange-600 hover:bg-orange-700 px-4 py-2 font-mono text-xs font-bold text-white uppercase"
                >
                  START WAVE!
                </button>
              </div>
            )}

            {/* Live Actionable Control Hint while playing */}
            {!showHowToPlay && !gameWon && (
              <div className="font-mono text-[10.5px] text-teal-300 flex items-center justify-between border-t border-zinc-800 pt-1.5">
                <span>
                  LIVE HINT:{' '}
                  {currentWave.check(params, analysis.timingMet, analysis.mtbfSafe)
                    ? '✓ LOCKING SIGNAL... HOLD STEADY!'
                    : !analysis.setupMet
                      ? 'Setup Violation → Slide [Comb. Logic T_comb] LEFT or [Clock Period T_clk] RIGHT on the left panel.'
                      : !analysis.holdMet
                        ? 'Hold Violation → Slide [Comb. Logic T_comb] RIGHT or reduce [Clock Skew T_skew] on the left panel.'
                        : params.isAsyncDomain && params.topology === 'single_ff'
                          ? 'Async CDC Hazard → Click [2-FF CDC] button under Capture Stage on the left panel.'
                          : 'Keep Clock Period ≤ 5.0 ns and fix Setup Slack ≥ 0!'}
                </span>
                <span className="text-zinc-400">LOCK: {lockProgress}%</span>
              </div>
            )}
          </div>
        )}

        {/* Three-Column Asymmetric Benchtop Instrument Layout */}
        <main className="grid grid-cols-1 gap-3.5 xl:grid-cols-[310px_minmax(0,1fr)_360px] items-stretch">
          <ParameterConsole
            params={params}
            analysis={analysis}
            mode={mode}
            onChange={handleParamChange}
          />

          <section className="flex flex-col gap-3.5 min-w-0 h-full">
            <div className="obsidian-glass rounded-md p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#c5c1b7]">
                <div className="flex items-center gap-2">
                  <Cpu className="h-3.5 w-3.5 text-teal-700" />
                  <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase">
                    Hardware Stage &amp; Optical Probe
                  </h2>
                </div>

                <div className="obsidian-subpanel inline-flex rounded p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setCenterBayTab('pcb')}
                    className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all ${
                      centerBayTab === 'pcb'
                        ? 'hw-key-active text-teal-300'
                        : 'hw-key text-zinc-700 hover:text-black'
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    <span>3D Silicon PCB</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCenterBayTab('probe')}
                    className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all ${
                      centerBayTab === 'probe'
                        ? 'hw-key-active text-orange-400'
                        : 'hw-key text-zinc-700 hover:text-black'
                    }`}
                  >
                    <Camera className="h-3 w-3" />
                    <span>Camera / Upload Probe</span>
                  </button>
                </div>
              </div>

              {centerBayTab === 'pcb' ? (
                <RtlSchematic
                  params={params}
                  analysis={analysis}
                  mode={mode}
                  simPhase={simPhase}
                  isPlaying={isPlaying}
                />
              ) : (
                <CircuitVision onApplyDetectedSignals={handleParamChange} />
              )}
            </div>

            <SvgOscilloscope
              params={params}
              analysis={analysis}
              mode={mode}
              simPhase={simPhase}
              isPlaying={isPlaying}
            />
          </section>

          <InspectorPanel
            params={params}
            analysis={analysis}
            mode={mode}
            onSelectScenario={handleSelectScenario}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
