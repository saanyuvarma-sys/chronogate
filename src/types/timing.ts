export type StudioMode = 'student' | 'senior';

export type TopologyType = 'single_ff' | 'two_ff_sync' | 'toggle_pulse_sync';

export type ScenarioId =
  | 'nominal'
  | 'setup_fail'
  | 'hold_fail'
  | 'mcp_2'
  | 'async_cdc'
  | 'two_ff_mtbf';

export interface TimingParams {
  tClk: number; // ns: 2.0 - 20.0
  tComb: number; // ns: 0.1 - 25.0
  tC2q: number; // ns: 0.2 - 2.5
  tSkew: number; // ns: -3.0 - +3.0
  tSetup: number; // ns: 0.2 - 2.5
  tHold: number; // ns: 0.2 - 2.5
  topology: TopologyType;
  // Senior / Signoff parameters
  tJitter: number; // ns: 0.0 - 1.0
  ocvDeratePct: number; // %: 0 - 15
  mcp: number; // cycles: 1 - 4
  tauPs: number; // ps: 20 - 150
  // Async CDC flag for async scenario modeling
  isAsyncDomain: boolean;
}

export interface TimingAnalysis {
  freqMhz: number;
  derateFactor: number;
  effectiveJitter: number;
  effectiveMcp: number;
  // Max path (Setup)
  maxArrivalNs: number;
  captureEdgeSetupNs: number;
  requiredSetupNs: number;
  setupSlackNs: number;
  setupMet: boolean;
  // Min path (Hold)
  minArrivalNs: number;
  captureEdgeHoldNs: number;
  requiredHoldNs: number;
  holdSlackNs: number;
  holdMet: boolean;
  // Overall
  timingMet: boolean;
  metastableRisk: boolean;
  offendingSegment: 'none' | 'logic_cloud' | 'clock_skew' | 'cdc_boundary';
  // CDC / MTBF
  resolutionTimeNs: number;
  mtbfSeconds: number;
  mtbfFormatted: string;
  mtbfSafe: boolean;
  // Aperture window around active setup capture edge
  apertureStartNs: number;
  apertureEndNs: number;
  // Hold aperture around t=0 capture edge
  holdApertureStartNs: number;
  holdApertureEndNs: number;
}

export interface ScenarioPreset {
  id: ScenarioId;
  label: string;
  shortTag: string;
  description: string;
  params: TimingParams;
}

export interface ChallengeItem {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Signoff';
  scenarioId: ScenarioId;
  objective: string;
  hint: string;
  checkPassed: (params: TimingParams, analysis: TimingAnalysis) => boolean;
  criteriaText: string;
}
