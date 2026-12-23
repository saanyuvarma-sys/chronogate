import {
  ChallengeItem,
  ScenarioPreset,
  StudioMode,
  TimingAnalysis,
  TimingParams,
} from '../types/timing';

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'nominal',
    label: 'Nominal Latch',
    shortTag: 'PASS',
    description: 'Clean synchronous register-to-register path with healthy setup and hold margins.',
    params: {
      tClk: 10.0,
      tComb: 4.2,
      tC2q: 0.8,
      tSkew: 0.2,
      tSetup: 0.6,
      tHold: 0.4,
      topology: 'single_ff',
      tJitter: 0.15,
      ocvDeratePct: 5,
      mcp: 1,
      tauPs: 45,
      isAsyncDomain: false,
    },
  },
  {
    id: 'setup_fail',
    label: 'Overclock Setup Fail',
    shortTag: 'SETUP',
    description: 'High clock frequency + deep combinational logic causes data to arrive inside the setup window.',
    params: {
      tClk: 4.0,
      tComb: 3.8,
      tC2q: 0.8,
      tSkew: -0.3,
      tSetup: 0.7,
      tHold: 0.4,
      topology: 'single_ff',
      tJitter: 0.2,
      ocvDeratePct: 6,
      mcp: 1,
      tauPs: 45,
      isAsyncDomain: false,
    },
  },
  {
    id: 'hold_fail',
    label: 'Fast-Path Hold Fail',
    shortTag: 'HOLD',
    description: 'Short combinational path with positive capture clock skew violates hold time at t=0.',
    params: {
      tClk: 10.0,
      tComb: 0.2,
      tC2q: 0.4,
      tSkew: 1.4,
      tSetup: 0.6,
      tHold: 0.7,
      topology: 'single_ff',
      tJitter: 0.15,
      ocvDeratePct: 5,
      mcp: 1,
      tauPs: 45,
      isAsyncDomain: false,
    },
  },
  {
    id: 'mcp_2',
    label: 'Multi-Cycle Path (MCP=2)',
    shortTag: 'MCP×2',
    description: 'Slow 12.5 ns datapath intentionally given 2 clock cycles (N=2) to settle cleanly.',
    params: {
      tClk: 8.0,
      tComb: 12.2,
      tC2q: 0.9,
      tSkew: 0.1,
      tSetup: 0.7,
      tHold: 0.4,
      topology: 'single_ff',
      tJitter: 0.2,
      ocvDeratePct: 5,
      mcp: 2,
      tauPs: 45,
      isAsyncDomain: false,
    },
  },
  {
    id: 'async_cdc',
    label: 'Async CDC Metastability',
    shortTag: 'CDC',
    description: 'Unsynchronized single-FF crossing between asynchronous clocks causes catastrophic metastability.',
    params: {
      tClk: 6.0,
      tComb: 1.4,
      tC2q: 0.7,
      tSkew: 2.3,
      tSetup: 0.8,
      tHold: 0.6,
      topology: 'single_ff',
      tJitter: 0.35,
      ocvDeratePct: 8,
      mcp: 1,
      tauPs: 110,
      isAsyncDomain: true,
    },
  },
  {
    id: 'two_ff_mtbf',
    label: '2-FF Sync + MTBF Fix',
    shortTag: 'MTBF',
    description: 'Dual-flop synchronizer provides a full resolution cycle Tr, boosting MTBF to >10^9 years.',
    params: {
      tClk: 8.0,
      tComb: 1.0,
      tC2q: 0.6,
      tSkew: 0.0,
      tSetup: 0.5,
      tHold: 0.4,
      topology: 'two_ff_sync',
      tJitter: 0.2,
      ocvDeratePct: 5,
      mcp: 1,
      tauPs: 45,
      isAsyncDomain: true,
    },
  },
];

export function formatMtbf(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds > 1e24) {
    return '> 10¹⁶ yrs';
  }
  if (seconds < 1e-3) {
    return `${(seconds * 1e6).toFixed(1)} µs`;
  }
  if (seconds < 1) {
    return `${(seconds * 1e3).toFixed(1)} ms`;
  }
  if (seconds < 60) {
    return `${seconds.toFixed(2)} s`;
  }
  if (seconds < 3600) {
    return `${(seconds / 60).toFixed(1)} min`;
  }
  if (seconds < 86400) {
    return `${(seconds / 3600).toFixed(1)} hrs`;
  }
  const years = seconds / (86400 * 365.25);
  if (years < 1000) {
    return `${years.toFixed(1)} yrs`;
  }
  const exp = Math.floor(Math.log10(years));
  const mantissa = years / Math.pow(10, exp);
  return `${mantissa.toFixed(1)} × 10^${exp} yrs`;
}

export function analyzeTiming(params: TimingParams, mode: StudioMode): TimingAnalysis {
  const derateFactor = mode === 'senior' ? params.ocvDeratePct / 100 : 0;
  const effectiveJitter = mode === 'senior' ? params.tJitter : 0;
  const effectiveMcp = mode === 'senior' ? params.mcp : Math.max(1, params.mcp);

  const freqMhz = 1000 / params.tClk;

  // Max-path (Setup)
  const rawLaunchPath = params.tC2q + params.tComb;
  const maxArrivalNs = rawLaunchPath * (1 + derateFactor);
  const captureEdgeSetupNs = effectiveMcp * params.tClk + params.tSkew;
  const requiredSetupNs = captureEdgeSetupNs - params.tSetup - effectiveJitter;
  const setupSlackNs = requiredSetupNs - maxArrivalNs;
  const setupMet = setupSlackNs >= 0;

  // Min-path (Hold) — checked at t = 0 + T_skew
  const minArrivalNs = rawLaunchPath * (1 - derateFactor);
  const captureEdgeHoldNs = params.tSkew;
  const requiredHoldNs = captureEdgeHoldNs + params.tHold + effectiveJitter;
  const holdSlackNs = minArrivalNs - requiredHoldNs;
  const holdMet = holdSlackNs >= 0;

  // CDC & MTBF physics
  const fClkHz = 1 / (params.tClk * 1e-9);
  const fDataHz = fClkHz * 0.25;
  const twSec = Math.max(0.08, (params.tSetup + params.tHold) * 0.18) * 1e-9;
  const tauSec = params.tauPs * 1e-12;

  const isSynchronized = params.topology !== 'single_ff';
  const resolutionTimeNs = isSynchronized
    ? Math.max(0.15, params.tClk - params.tC2q - params.tSetup - effectiveJitter)
    : Math.max(0.05, Math.min(0.45, Math.max(0, setupSlackNs) * 0.25));

  const exponent = Math.min(60, (resolutionTimeNs * 1e-9) / tauSec);
  const mtbfSeconds = Math.exp(exponent) / (fClkHz * fDataHz * twSec);
  const mtbfFormatted = formatMtbf(mtbfSeconds);
  const mtbfSafe = mtbfSeconds >= 86400 * 365.25 * 100; // >= 100 years signoff target

  const cdcViolation = params.isAsyncDomain && !isSynchronized;
  const timingMet = setupMet && holdMet && !cdcViolation;
  const metastableRisk = !timingMet || (params.isAsyncDomain && !mtbfSafe);

  let offendingSegment: TimingAnalysis['offendingSegment'] = 'none';
  if (cdcViolation) {
    offendingSegment = 'cdc_boundary';
  } else if (!setupMet) {
    offendingSegment = 'logic_cloud';
  } else if (!holdMet) {
    offendingSegment = 'clock_skew';
  }

  return {
    freqMhz,
    derateFactor,
    effectiveJitter,
    effectiveMcp,
    maxArrivalNs,
    captureEdgeSetupNs,
    requiredSetupNs,
    setupSlackNs,
    setupMet,
    minArrivalNs,
    captureEdgeHoldNs,
    requiredHoldNs,
    holdSlackNs,
    holdMet,
    timingMet,
    metastableRisk,
    offendingSegment,
    resolutionTimeNs,
    mtbfSeconds,
    mtbfFormatted,
    mtbfSafe,
    apertureStartNs: captureEdgeSetupNs - params.tSetup - effectiveJitter,
    apertureEndNs: captureEdgeSetupNs + params.tHold + effectiveJitter,
    holdApertureStartNs: captureEdgeHoldNs - params.tSetup - effectiveJitter,
    holdApertureEndNs: captureEdgeHoldNs + params.tHold + effectiveJitter,
  };
}

export function generateSdcScript(
  params: TimingParams,
  analysis: TimingAnalysis,
  mode: StudioMode
): string {
  const lines: string[] = [
    '# ============================================================',
    '# ChronoGate Signoff Constraints (.sdc)',
    `# Target Frequency: ${analysis.freqMhz.toFixed(1)} MHz (Period: ${params.tClk.toFixed(2)} ns)`,
    '# ============================================================',
    '',
    `create_clock -name clk_launch -period ${params.tClk.toFixed(3)} [get_ports clk_launch]`,
  ];

  if (params.isAsyncDomain) {
    lines.push(
      `create_clock -name clk_capture -period ${(params.tClk * 1.13).toFixed(3)} [get_ports clk_capture]`
    );
    lines.push('set_clock_groups -asynchronous -group {clk_launch} -group {clk_capture}');
  } else {
    lines.push(
      `create_clock -name clk_capture -period ${params.tClk.toFixed(3)} [get_ports clk_capture]`
    );
  }

  lines.push('');
  if (Math.abs(params.tSkew) > 0.001) {
    lines.push(
      `set_clock_latency -source ${params.tSkew.toFixed(3)} [get_clocks clk_capture]`
    );
  }

  if (mode === 'senior' && params.tJitter > 0) {
    lines.push(
      `set_clock_uncertainty -setup ${params.tJitter.toFixed(3)} [get_clocks clk_capture]`
    );
    lines.push(
      `set_clock_uncertainty -hold ${params.tJitter.toFixed(3)} [get_clocks clk_capture]`
    );
  }

  if (mode === 'senior' && params.ocvDeratePct > 0) {
    const late = (1 + params.ocvDeratePct / 100).toFixed(3);
    const early = (1 - params.ocvDeratePct / 100).toFixed(3);
    lines.push(`set_timing_derate -late ${late} [current_design]`);
    lines.push(`set_timing_derate -early ${early} [current_design]`);
  }

  if (analysis.effectiveMcp > 1) {
    lines.push('');
    lines.push(
      `set_multicycle_path -setup ${analysis.effectiveMcp} -from [get_clocks clk_launch] -to [get_clocks clk_capture]`
    );
    lines.push(
      `set_multicycle_path -hold ${analysis.effectiveMcp - 1} -from [get_clocks clk_launch] -to [get_clocks clk_capture]`
    );
  }

  if (params.topology === 'two_ff_sync') {
    lines.push('');
    lines.push('# 2-FF Synchronizer CDC Constraints');
    lines.push('set_property ASYNC_REG TRUE [get_cells {u_sync_ff1 u_sync_ff2}]');
    lines.push(
      `set_max_delay -datapath_only -from [get_pins u_launch/C] -to [get_pins u_sync_ff1/D] ${(params.tClk * 0.8).toFixed(2)}`
    );
  } else if (params.topology === 'toggle_pulse_sync') {
    lines.push('');
    lines.push('# Toggle-Pulse CDC Synchronizer Constraints');
    lines.push('set_property ASYNC_REG TRUE [get_cells {u_toggle_sync*}]');
    lines.push(
      `set_max_delay -datapath_only -from [get_cells u_launch_toggle] -to [get_cells u_toggle_sync_ff1] ${(params.tClk * 0.75).toFixed(2)}`
    );
  }

  return lines.join('\n');
}

export const CHALLENGES: ChallengeItem[] = [
  {
    id: 'ch_setup',
    title: '1. Close Setup Timing at 200+ MHz',
    difficulty: 'Beginner',
    scenarioId: 'setup_fail',
    objective: 'Eliminate the Setup Violation while keeping Clock Period ≤ 5.0 ns (≥ 200 MHz).',
    hint: 'Reduce Combinational Logic Delay (T_comb) via pipelining, or add useful positive Clock Skew.',
    criteriaText: 'T_clk ≤ 5.0 ns, Setup Slack ≥ 0 ns, Hold Slack ≥ 0 ns',
    checkPassed: (p, a) => p.tClk <= 5.0 && a.setupMet && a.holdMet && !p.isAsyncDomain,
  },
  {
    id: 'ch_hold',
    title: '2. Fix Fast-Path Hold Violation',
    difficulty: 'Intermediate',
    scenarioId: 'hold_fail',
    objective: 'Resolve the Hold Violation without changing the clock period (keep T_clk = 10.0 ns).',
    hint: 'Insert delay buffers to increase T_comb or reduce excessive positive Clock Skew (T_skew).',
    criteriaText: 'T_clk = 10.0 ns, Hold Slack ≥ +0.20 ns, Setup Slack ≥ 0 ns',
    checkPassed: (p, a) =>
      Math.abs(p.tClk - 10.0) < 0.05 && a.holdSlackNs >= 0.2 && a.setupMet,
  },
  {
    id: 'ch_cdc',
    title: '3. Harden Async CDC to > 100 Yr MTBF',
    difficulty: 'Signoff',
    scenarioId: 'async_cdc',
    objective: 'Fix the asynchronous crossing so MTBF exceeds 100 years and both Setup & Hold pass.',
    hint: 'Switch topology to 2-FF CDC Sync (or Toggle Pulse Sync) and give FF1 enough resolution time (T_clk).',
    criteriaText: 'Topology = 2-FF or Toggle Sync, MTBF ≥ 100 yrs, Setup & Hold Met',
    checkPassed: (p, a) =>
      p.topology !== 'single_ff' && a.mtbfSafe && a.setupMet && a.holdMet,
  },
];
