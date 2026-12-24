import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  Camera,
  Cpu,
  Flame,
  Heart,
  HelpCircle,
  Layers,
  RotateCcw,
  Stamp,
  Timer,
  Trophy,
  X,
} from 'lucide-react';
import { HeaderBar } from './components/HeaderBar';
import { ParameterConsole } from './components/ParameterConsole';
import { RtlSchematic } from './components/RtlSchematic';
import { SvgOscilloscope } from './components/SvgOscilloscope';
import { InspectorPanel } from './components/InspectorPanel';
import { CircuitVision } from './components/CircuitVision';
import { LandingPage } from './components/LandingPage';
import { AnimatedBackdrop } from './components/AnimatedBackdrop';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { analyzeTiming, SCENARIO_PRESETS } from './engine/timingEngine';
import { ScenarioId, StudioMode, TimingParams } from './types/timing';

interface StampCard {
  id: string;
  stampNo: string;
  title: string;
  scenarioId: ScenarioId;
  brief: string;
  foldHint: string;
  timeBudget: number;
  check: (p: TimingParams, met: boolean, mtbfSafe: boolean) => boolean;
}

const STAMP_DECK: StampCard[] = [
  {
    id: 'overclock',
    stampNo: 'CARD 01',
    title: 'Overclock Dispatch',
    scenarioId: 'setup_fail',
    brief: 'Signal misses the capture deadline. Lower T_comb or raise T_clk until TIMING MET.',
    foldHint: 'Setup path too slow — pull Comb. Logic LEFT or stretch Clock Period RIGHT.',
    timeBudget: 30,
    check: (_p, met) => met,
  },
  {
    id: 'hold_fold',
    stampNo: 'CARD 02',
    title: 'Hold Race Fold',
    scenarioId: 'hold_fail',
    brief: 'Data arrives too early and overwrites the FF. Raise T_comb or trim positive T_skew.',
    foldHint: 'Hold violation — slide Comb. Logic RIGHT or pull Clock Skew LEFT.',
    timeBudget: 30,
    check: (_p, met) => met,
  },
  {
    id: 'cdc_bridge',
    stampNo: 'CARD 03',
    title: 'CDC Bridge Crossing',
    scenarioId: 'async_cdc',
    brief: 'Cross two async clock domains safely. Use 2-FF CDC (or Toggle) with MTBF ≥ 100 yrs.',
    foldHint: 'Click 2-FF CDC under Capture Stage to resolve metastability across domains.',
    timeBudget: 35,
    check: (p, met, mtbfSafe) => p.topology !== 'single_ff' && met && mtbfSafe,
  },
  {
    id: 'press_mcp',
    stampNo: 'CARD 04',
    title: 'Fast-Clock Press',
    scenarioId: 'setup_fail',
    brief: 'Close timing while holding Clock Period ≤ 5.0 ns (≥ 200 MHz target)!',
    foldHint: 'Keep T_clk ≤ 5.0 ns and reduce T_comb (or switch to Signoff mode for MCP=2).',
    timeBudget: 35,
    check: (p, met) => p.tClk <= 5.0 && met,
  },
];

export function App() {
  const [pageView, setPageView] = useState<'landing' | 'studio'>('landing');
  useSmoothScroll(pageView);
  const [mode, setMode] = useState<StudioMode>('student');
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>('nominal');
  const [params, setParams] = useState<TimingParams>(SCENARIO_PRESETS[0].params);
  const [centerBayTab, setCenterBayTab] = useState<'pcb' | 'probe'>('pcb');

  // Live animation loop
  const [isPlaying, setIsPlaying] = useState(true);
  const [simPhase, setSimPhase] = useState(0);

  // Clockmaker's Origami — Signal Stamp Blitz state
  const [gameActive, setGameActive] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(true);
  const [showFoldHint, setShowFoldHint] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [waveIdx, setWaveIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);
  const [integrity, setIntegrity] = useState(3);
  const [sealsEarned, setSealsEarned] = useState<number[]>([]);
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
    if (idx >= STAMP_DECK.length) {
      setGameWon(true);
      return;
    }
    const card = STAMP_DECK[idx];
    const preset = SCENARIO_PRESETS.find((p) => p.id === card.scenarioId)!;
    setWaveIdx(idx);
    setActiveScenario(card.scenarioId);
    setParams({ ...preset.params });
    setTimeLeft(card.timeBudget);
    setLockProgress(0);
    setShowFoldHint(false);
  };

  const restartGame = () => {
    setGameWon(false);
    setScore(0);
    setStreak(1);
    setIntegrity(3);
    setSealsEarned([]);
    setWaveBanner(null);
    loadWave(0);
  };

  const handleToggleGame = () => {
    if (gameActive) {
      setGameActive(false);
      setWaveBanner(null);
      setGameWon(false);
    } else {
      setGameActive(true);
      setShowHowToPlay(true);
      setIsPlaying(true);
      setCenterBayTab('pcb');
      restartGame();
    }
  };

  // Countdown + Stamp-Seal Lock progression
  useEffect(() => {
    if (!gameActive || showHowToPlay || gameWon) return;
    const currentCard = STAMP_DECK[waveIdx];
    const passedNow = currentCard.check(params, analysis.timingMet, analysis.mtbfSafe);

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 0.1) {
          setStreak(1);
          setIntegrity((hp) => Math.max(0, hp - 1));
          setWaveBanner('FUSE BURNED — RETRYING CARD');
          setTimeout(() => setWaveBanner(null), 1800);
          loadWave(waveIdx);
          return currentCard.timeBudget;
        }
        return Number((t - 0.1).toFixed(1));
      });

      setLockProgress((lp) => {
        if (passedNow) {
          const next = lp + 10;
          if (next >= 100) {
            const seals = timeLeft >= 18 ? 3 : timeLeft >= 9 ? 2 : 1;
            const bonus = seals * 100;
            const pts = (250 + bonus) * streak;
            setScore((s) => s + pts);
            setSealsEarned((arr) => [...arr, seals]);
            setStreak((st) => st + 1);
            setWaveBanner(`STAMPED ${seals}/3 SEALS • +${pts} PTS`);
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
  }, [gameActive, showHowToPlay, gameWon, waveIdx, params, analysis.timingMet, analysis.mtbfSafe, streak, timeLeft]);

  const handleSelectScenario = (id: ScenarioId) => {
    const preset = SCENARIO_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setActiveScenario(id);
    setParams({ ...preset.params });
  };

  const handleParamChange = useCallback((patch: Partial<TimingParams>) => {
    setActiveScenario(null);
    setParams((prev) => ({ ...prev, ...patch }));
  }, []);

  const currentCard = STAMP_DECK[waveIdx];
  const totalSeals = sealsEarned.reduce((a, b) => a + b, 0);
  const rankTitle =
    totalSeals >= 11
      ? 'Master Clockmaker'
      : totalSeals >= 8
        ? 'Lead Timing Architect'
        : 'Apprentice Folder';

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
      setShowHowToPlay(true);
      setIsPlaying(true);
      restartGame();
    } else {
      setGameActive(false);
    }
    setPageView('studio');
  };

  if (pageView === 'landing') {
    return <LandingPage onEnterStudio={handleEnterStudio} />;
  }

  return (
    <div className="silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-[#231f1a]">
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

        {/* Unique Game: Clockmaker's Origami — Signal Stamp Blitz */}
        {gameActive && (
          <div className="obsidian-glass rounded-xl px-4 sm:px-5 py-4 mb-4 space-y-3 border-2 border-[#c84b31]/40">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#c84b31] px-2.5 py-1 font-mono text-[10px] font-bold text-white uppercase shrink-0">
                  <Stamp className="h-3.5 w-3.5" />
                  {gameWon ? 'Signoff Complete' : `${currentCard.stampNo} / 04`}
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold text-[#231f1a] truncate">
                    {waveBanner ? (
                      <span className="text-[#2e6f56]">{waveBanner}</span>
                    ) : gameWon ? (
                      <span>Certificate Ready — Rank: {rankTitle}</span>
                    ) : (
                      currentCard.title
                    )}
                  </div>
                  {!gameWon && (
                    <div className="font-mono text-[10px] text-[#5a5247] truncate">
                      {currentCard.brief}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums shrink-0">
                {/* Paper Integrity Hearts */}
                <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#f2ece1] border border-[#d5cab8]" title="Paper Fuse Integrity">
                  {[0, 1, 2].map((i) => (
                    <Heart
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < integrity ? 'fill-[#c84b31] text-[#c84b31]' : 'text-[#c9beac]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowFoldHint((h) => !h)}
                  className="hw-key inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[10px] font-bold text-[#2b5b84] uppercase"
                >
                  <HelpCircle className="h-3 w-3" />
                  <span>{showFoldHint ? 'Hide Hint' : 'Fold Hint'}</span>
                </button>

                <button
                  type="button"
                  onClick={restartGame}
                  className="hw-key inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[10px] font-bold text-[#231f1a] uppercase"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>

                <div className="oled-well rounded-md px-2.5 py-1 flex items-center gap-2.5 text-[10.5px]">
                  <span className="flex items-center gap-1 text-[#fbbf24]">
                    <Trophy className="h-3 w-3" />
                    {score}
                  </span>
                  <span className="flex items-center gap-1 text-[#fca5a5]">
                    <Flame className="h-3 w-3" />×{streak}
                  </span>
                  <span className="flex items-center gap-1 text-[#93c5fd]">
                    <Timer className="h-3 w-3" />
                    {timeLeft.toFixed(0)}s
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleToggleGame}
                  className="text-[#6b6257] hover:text-[#231f1a]"
                  title="Exit Stamp Blitz"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Stamp Deck Progress Track */}
            <div className="grid grid-cols-4 gap-2">
              {STAMP_DECK.map((card, i) => {
                const earned = sealsEarned[i];
                const isCurrent = !gameWon && i === waveIdx;
                return (
                  <div
                    key={card.id}
                    className={`rounded-md px-2.5 py-1.5 border font-mono text-[9.5px] flex items-center justify-between ${
                      earned
                        ? 'bg-[#e8f1ec] border-[#2e6f56]/60 text-[#235742]'
                        : isCurrent
                          ? 'bg-[#fffdf9] border-[#c84b31] text-[#231f1a]'
                          : 'bg-[#f2ece1] border-[#d5cab8] text-[#6b6257]'
                    }`}
                  >
                    <span className="truncate font-bold">{card.stampNo}</span>
                    <span>
                      {earned ? `${'★'.repeat(earned)}${'☆'.repeat(3 - earned)}` : isCurrent ? `${lockProgress}%` : '---'}
                    </span>
                  </div>
                );
              })}
            </div>

            {showHowToPlay && (
              <div className="paper-stamp rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#231f1a]">
                <div className="space-y-1 font-mono text-[11px]">
                  <div className="text-[#c84b31] font-bold uppercase">
                    How to Play Signal Stamp Blitz
                  </div>
                  <div>1. Each inspection card injects a real STA or CDC failure.</div>
                  <div>
                    2. Tune the <strong>Signal Controls</strong> on the left until the top-right
                    badge flips to <strong className="text-[#2e6f56]">TIMING MET</strong>.
                  </div>
                  <div>
                    3. Hold clean timing for 1 second to stamp the card and earn up to{' '}
                    <strong className="text-[#b7791f]">3 Wax Seals (★★★)</strong>.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHowToPlay(false)}
                  className="hw-key-active rounded-md px-5 py-2 font-mono text-xs font-bold uppercase"
                >
                  Deal First Card
                </button>
              </div>
            )}

            {!showHowToPlay && showFoldHint && !gameWon && (
              <div className="paper-stamp rounded-md px-3 py-2 font-mono text-[10.5px] text-[#2b5b84]">
                <strong>Fold Hint:</strong> {currentCard.foldHint}
              </div>
            )}

            {/* Printable Papercraft Signoff Certificate */}
            {gameWon && (
              <div className="paper-stamp rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#c84b31] uppercase">
                    <Award className="h-4 w-4" />
                    Official ChronoGate Signoff Certificate
                  </div>
                  <div className="text-lg font-extrabold text-[#231f1a]">
                    Rank: {rankTitle}
                  </div>
                  <div className="font-mono text-xs text-[#5a5247]">
                    Final Score: <strong>{score} pts</strong> • Wax Seals:{' '}
                    <strong>{totalSeals} / 12</strong> • Integrity Remaining:{' '}
                    <strong>{integrity}/3</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={restartGame}
                  className="hw-key-active rounded-md px-5 py-2.5 font-mono text-xs font-bold uppercase"
                >
                  Play Again
                </button>
              </div>
            )}
          </div>
        )}

        {/* Three-Column Responsive Studio Layout */}
        <main className="grid grid-cols-1 gap-4 xl:grid-cols-[310px_minmax(0,1fr)_360px] items-stretch">
          <ParameterConsole
            params={params}
            analysis={analysis}
            mode={mode}
            onChange={handleParamChange}
          />

          <section className="flex flex-col gap-4 min-w-0 h-full">
            <div className="obsidian-glass rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-[#d5cab8]">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#2b5b84]" />
                  <h2 className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#231f1a] uppercase">
                    Hardware Stage &amp; Circuit Scanner
                  </h2>
                </div>

                <div className="obsidian-subpanel inline-flex rounded-md p-0.5 gap-0.5">
                  <button
                    type="button"
                    onClick={() => setCenterBayTab('pcb')}
                    className={`flex items-center gap-1.5 rounded-sm px-3 py-1 font-mono text-[10px] font-bold uppercase transition-all ${
                      centerBayTab === 'pcb' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    <span>3D Silicon PCB</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCenterBayTab('probe')}
                    className={`flex items-center gap-1.5 rounded-sm px-3 py-1 font-mono text-[10px] font-bold uppercase transition-all ${
                      centerBayTab === 'probe' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
                    }`}
                  >
                    <Camera className="h-3 w-3" />
                    <span>Camera / Scan</span>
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

        {/* Compact Studio Footer */}
        <footer className="obsidian-glass rounded-xl px-5 py-3 mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[#5a5247]">
          <span>ChronoGate — Papercraft STA &amp; CDC Studio by Saanyu Varma</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPageView('landing')}
              className="hover:text-[#2b5b84] transition-colors uppercase font-semibold"
            >
              Main Page
            </button>
            <a
              href="https://github.com/saanyuvarma-sys/chronogate"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#c84b31] transition-colors uppercase font-semibold"
            >
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
