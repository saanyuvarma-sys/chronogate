import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  Gauge,
  HelpCircle,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { CHALLENGES, generateSdcScript } from '../engine/timingEngine';
import { ScenarioId, StudioMode, TimingAnalysis, TimingParams } from '../types/timing';
import { AnimeMascot } from './AnimeMascot';

interface InspectorPanelProps {
  params: TimingParams;
  analysis: TimingAnalysis;
  mode: StudioMode;
  onSelectScenario: (id: ScenarioId) => void;
}

type InspectorTab = 'timing' | 'sdc' | 'challenges';

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  params,
  analysis,
  mode,
  onSelectScenario,
}) => {
  const [tab, setTab] = useState<InspectorTab>('timing');
  const [copied, setCopied] = useState(false);
  const [openHintId, setOpenHintId] = useState<string | null>(null);

  const sdcText = useMemo(
    () => generateSdcScript(params, analysis, mode),
    [params, analysis, mode]
  );

  const handleCopySdc = async () => {
    try {
      await navigator.clipboard.writeText(sdcText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownloadSdc = () => {
    const blob = new Blob([sdcText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chronogate_signoff.sdc';
    a.click();
    URL.revokeObjectURL(url);
  };

  const solvedCount = CHALLENGES.filter((c) => c.checkPassed(params, analysis)).length;

  return (
    <aside className="obsidian-glass rounded-xl p-4 flex flex-col gap-3 h-full justify-between">
      <div className="space-y-3">
        {/* Letterpress Tab Bar */}
        <div className="obsidian-subpanel grid grid-cols-3 gap-1 rounded-md p-1">
          <button
            type="button"
            onClick={() => setTab('timing')}
            className={`flex items-center justify-center gap-1.5 rounded-sm py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              tab === 'timing' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>STA</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('sdc')}
            className={`flex items-center justify-center gap-1.5 rounded-sm py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              tab === 'sdc' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>.SDC</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('challenges')}
            className={`flex items-center justify-center gap-1.5 rounded-sm py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              tab === 'challenges' ? 'hw-key-active' : 'text-[#5a5247] hover:text-[#231f1a]'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>Lab {solvedCount}/3</span>
          </button>
        </div>

        {/* TAB 1: Timing & MTBF Breakdown */}
        {tab === 'timing' && (
          <div className="space-y-3">
            {/* Setup Slack Card */}
            <div className="obsidian-subpanel rounded-xl p-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#231f1a] uppercase">
                  Setup Slack (Max)
                </span>
                <span
                  className={`oled-well rounded-sm px-3 py-0.5 font-mono text-xs font-bold tabular-nums ${
                    analysis.setupMet ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {analysis.setupSlackNs >= 0 ? '+' : ''}
                  {analysis.setupSlackNs.toFixed(2)} ns
                </span>
              </div>

              {mode === 'student' ? (
                <p className="text-[11.5px] text-[#5a5247] leading-relaxed">
                  {analysis.setupMet
                    ? 'Data arrives cleanly before the capture clock edge minus setup time.'
                    : 'Data arrives too late. Lower T_comb, increase T_clk, or use Multi-Cycle Path.'}
                </p>
              ) : (
                <div className="oled-well rounded-md p-2.5 font-mono text-[10.5px] tabular-nums space-y-1 text-slate-200">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">REQ (N·Tclk+Tsk-Tsu-Jit)</span>
                    <span className="text-amber-300">{analysis.requiredSetupNs.toFixed(2)} ns</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">ARR ((Tc2q+Tcomb)·OCV+)</span>
                    <span className="text-teal-300">{analysis.maxArrivalNs.toFixed(2)} ns</span>
                  </div>
                </div>
              )}
            </div>

            {/* Hold Slack Card */}
            <div className="obsidian-subpanel rounded-lg p-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#231f1a] uppercase">
                  Hold Slack (Min)
                </span>
                <span
                  className={`oled-well rounded-sm px-3 py-0.5 font-mono text-xs font-bold tabular-nums ${
                    analysis.holdMet ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {analysis.holdSlackNs >= 0 ? '+' : ''}
                  {analysis.holdSlackNs.toFixed(2)} ns
                </span>
              </div>

              {mode === 'student' ? (
                <p className="text-[11.5px] text-[#5a5247] leading-relaxed">
                  {analysis.holdMet
                    ? 'New data holds steady long enough after the clock edge.'
                    : 'Hold race condition. New data overwrites FF too fast. Increase T_comb or reduce +T_skew.'}
                </p>
              ) : (
                <div className="oled-well rounded-md p-2.5 font-mono text-[10.5px] tabular-nums space-y-1 text-slate-200">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">ARR ((Tc2q+Tcomb)·OCV-)</span>
                    <span className="text-teal-300">{analysis.minArrivalNs.toFixed(2)} ns</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">REQ (Tskew+Thold+Jit)</span>
                    <span className="text-amber-300">{analysis.requiredHoldNs.toFixed(2)} ns</span>
                  </div>
                </div>
              )}
            </div>

            {/* CDC & MTBF Meter */}
            <div className="obsidian-subpanel rounded-lg p-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#231f1a] uppercase">
                  CDC MTBF Meter
                </span>
                <span
                  className={`oled-well rounded-full px-3 py-0.5 font-mono text-xs font-bold tabular-nums ${
                    analysis.mtbfSafe ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {analysis.mtbfFormatted}
                </span>
              </div>

              <div className="oled-well rounded-xl p-2.5 font-mono text-[10.5px] tabular-nums space-y-1 text-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-400">Resolution Tr</span>
                  <span className="text-violet-300">{analysis.resolutionTimeNs.toFixed(2)} ns</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Flop Tau (τ)</span>
                  <span>{params.tauPs} ps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">CDC Signoff</span>
                  <span className={analysis.mtbfSafe ? 'text-emerald-300' : 'text-rose-300'}>
                    {params.isAsyncDomain && params.topology === 'single_ff'
                      ? 'UNSYNCHRONIZED FAIL'
                      : analysis.mtbfSafe
                        ? 'PASS (≥100 YRS)'
                        : 'LOW MTBF RISK'}
                  </span>
                </div>
              </div>
            </div>

            {mode === 'student' && (
              <div className="obsidian-subpanel rounded-xl p-2.5">
                <AnimeMascot
                  mood={analysis.timingMet ? 'happy' : 'alert'}
                  size="sm"
                  caption={
                    analysis.timingMet
                      ? 'Timing is clean. Switch to Signoff for OCV, Jitter & .SDC export.'
                      : 'Check Setup/Hold above and adjust the faders on the left.'
                  }
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Live .SDC Constraints */}
        {tab === 'sdc' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold text-[#231f1a] uppercase tracking-[0.08em]">
                Synopsys .SDC Output
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopySdc}
                  className="hw-key inline-flex items-center gap-1 rounded-md px-3 py-1 font-mono text-[10px] font-bold text-[#231f1a]"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-[#2e6f56]" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSdc}
                  className="hw-key inline-flex items-center gap-1 rounded-md px-3 py-1 font-mono text-[10px] font-bold text-[#2b5b84]"
                >
                  <Download className="h-3 w-3" />
                  <span>Save .SDC</span>
                </button>
              </div>
            </div>

            <pre
              data-lenis-prevent
              className="oled-well rounded-xl p-3.5 font-mono text-[10.5px] leading-relaxed text-emerald-300 overflow-x-auto whitespace-pre"
            >
              {sdcText}
            </pre>
          </div>
        )}

        {/* TAB 3: Interactive Challenge Lab */}
        {tab === 'challenges' && (
          <div className="space-y-2.5">
            {CHALLENGES.map((ch) => {
              const passed = ch.checkPassed(params, analysis);
              const showHint = openHintId === ch.id;
              return (
                <div
                  key={ch.id}
                  className={`obsidian-subpanel rounded-lg p-3 space-y-2 border ${
                    passed ? 'border-[#2e6f56]/60 bg-[#e8f1ec]' : 'border-[#d5cab8]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        {passed ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2e6f56] shrink-0" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5 text-[#b7791f] shrink-0" />
                        )}
                        <h3 className="text-xs font-bold text-[#231f1a]">{ch.title}</h3>
                      </div>
                      <span className="inline-block mt-1 font-mono text-[9.5px] text-[#6b6257] uppercase">
                        {ch.difficulty}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectScenario(ch.scenarioId)}
                      className="hw-key inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold text-[#c84b31] uppercase"
                    >
                      <Play className="h-3 w-3" />
                      <span>Load</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-[#5a5247] leading-relaxed">{ch.objective}</p>
                  <div className="font-mono text-[10px] text-[#6b6257] flex items-center gap-1.5">
                    <ShieldCheck className="h-3 w-3 text-[#2e6f56] shrink-0" />
                    <span>{ch.criteriaText}</span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenHintId(showHint ? null : ch.id)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#2b5b84] hover:underline uppercase"
                    >
                      <HelpCircle className="h-3 w-3" />
                      <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                    </button>
                    {showHint && (
                      <p className="oled-well mt-1.5 rounded-xl p-2.5 text-[11px] text-amber-200 leading-relaxed">
                        {ch.hint}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Status Strip */}
      <div className="oled-well rounded-md px-3.5 py-1.5 flex items-center justify-between font-mono text-[10px] text-slate-300 tabular-nums uppercase">
        <span>Mode: {mode === 'senior' ? 'Signoff RTL' : 'Beginner'}</span>
        <span className="text-teal-300 font-semibold">
          F_MAX:{' '}
          {(
            1000 /
            Math.max(
              0.5,
              analysis.maxArrivalNs + params.tSetup + analysis.effectiveJitter - params.tSkew
            )
          ).toFixed(0)}{' '}
          MHz
        </span>
      </div>
    </aside>
  );
};
