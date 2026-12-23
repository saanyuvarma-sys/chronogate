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
  Lightbulb,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { CHALLENGES, generateSdcScript } from '../engine/timingEngine';
import { ScenarioId, StudioMode, TimingAnalysis, TimingParams } from '../types/timing';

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
    <aside className="obsidian-glass rounded-md p-3 flex flex-col gap-3 h-full justify-between">
      <div className="space-y-3">
        {/* Hardware Softkey Tab Bar */}
        <div className="obsidian-subpanel grid grid-cols-3 gap-1 rounded p-1">
          <button
            type="button"
            onClick={() => setTab('timing')}
            className={`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              tab === 'timing'
                ? 'hw-key-active text-teal-300'
                : 'hw-key text-zinc-700 hover:text-black'
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>STA</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('sdc')}
            className={`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              tab === 'sdc'
                ? 'hw-key-active text-purple-300'
                : 'hw-key text-zinc-700 hover:text-black'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>.SDC</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('challenges')}
            className={`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
              tab === 'challenges'
                ? 'hw-key-active text-amber-300'
                : 'hw-key text-zinc-700 hover:text-black'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>LAB {solvedCount}/3</span>
          </button>
        </div>

        {/* TAB 1: Timing & MTBF Breakdown */}
        {tab === 'timing' && (
          <div className="space-y-2.5">
            {/* Setup Slack OLED Meter */}
            <div className="obsidian-subpanel rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase">
                  Setup Slack (Max)
                </span>
                <span
                  className={`oled-well rounded px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${
                    analysis.setupMet ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {analysis.setupSlackNs >= 0 ? '+' : ''}
                  {analysis.setupSlackNs.toFixed(2)} ns
                </span>
              </div>

              {mode === 'student' ? (
                <p className="text-[11.5px] text-zinc-700 leading-relaxed">
                  {analysis.setupMet
                    ? 'Data arrives cleanly before the capture clock edge minus setup time.'
                    : 'Data arrives too late. Lower T_comb, increase T_clk, or use Multi-Cycle Path.'}
                </p>
              ) : (
                <div className="oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">REQ (N·Tclk+Tsk-Tsu-Jit)</span>
                    <span className="text-amber-300">{analysis.requiredSetupNs.toFixed(2)} ns</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">ARR ((Tc2q+Tcomb)·OCV+)</span>
                    <span className="text-teal-300">{analysis.maxArrivalNs.toFixed(2)} ns</span>
                  </div>
                </div>
              )}
            </div>

            {/* Hold Slack OLED Meter */}
            <div className="obsidian-subpanel rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase">
                  Hold Slack (Min)
                </span>
                <span
                  className={`oled-well rounded px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${
                    analysis.holdMet ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {analysis.holdSlackNs >= 0 ? '+' : ''}
                  {analysis.holdSlackNs.toFixed(2)} ns
                </span>
              </div>

              {mode === 'student' ? (
                <p className="text-[11.5px] text-zinc-700 leading-relaxed">
                  {analysis.holdMet
                    ? 'New data holds steady long enough after the clock edge.'
                    : 'Hold race condition! New data overwrites FF too fast. Increase T_comb or reduce +T_skew.'}
                </p>
              ) : (
                <div className="oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">ARR ((Tc2q+Tcomb)·OCV-)</span>
                    <span className="text-teal-300">{analysis.minArrivalNs.toFixed(2)} ns</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">REQ (Tskew+Thold+Jit)</span>
                    <span className="text-amber-300">{analysis.requiredHoldNs.toFixed(2)} ns</span>
                  </div>
                </div>
              )}
            </div>

            {/* CDC & MTBF OLED Meter */}
            <div className="obsidian-subpanel rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase">
                  CDC MTBF Meter
                </span>
                <span
                  className={`oled-well rounded px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${
                    analysis.mtbfSafe ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {analysis.mtbfFormatted}
                </span>
              </div>

              <div className="oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Resolution Tr</span>
                  <span className="text-purple-300">{analysis.resolutionTimeNs.toFixed(2)} ns</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Flop Tau (τ)</span>
                  <span>{params.tauPs} ps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">CDC Signoff</span>
                  <span className={analysis.mtbfSafe ? 'text-emerald-400' : 'text-rose-400'}>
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
              <div className="obsidian-subpanel rounded p-2.5 flex items-start gap-2 border-l-4 border-l-orange-600">
                <Lightbulb className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-zinc-700 leading-relaxed">
                  Use <strong className="text-zinc-900">CAMERA ON</strong> or{' '}
                  <strong className="text-zinc-900">UPLOAD CIRCUIT</strong> in the Optical Probe to
                  extract live signals from any circuit photo, or switch to{' '}
                  <strong className="text-orange-700">SIGNOFF RTL</strong> for `.sdc` export.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Live .SDC Constraints */}
        {tab === 'sdc' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] font-bold text-zinc-800 uppercase tracking-[0.12em]">
                Synopsys .SDC Output
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopySdc}
                  className="hw-key inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-zinc-800"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSdc}
                  className="hw-key inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-purple-800"
                >
                  <Download className="h-3 w-3" />
                  <span>SAVE .SDC</span>
                </button>
              </div>
            </div>

            <pre className="oled-well rounded p-3 font-mono text-[10.5px] leading-relaxed text-emerald-300/90 overflow-x-auto whitespace-pre">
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
                  className={`obsidian-subpanel rounded p-2.5 space-y-2 border ${
                    passed ? 'border-emerald-600/50 bg-emerald-500/10' : 'border-[#c2beb4]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        {passed ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                        )}
                        <h3 className="text-xs font-bold text-zinc-900">{ch.title}</h3>
                      </div>
                      <span className="inline-block mt-1 font-mono text-[9.5px] text-zinc-600 uppercase">
                        [{ch.difficulty}]
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectScenario(ch.scenarioId)}
                      className="hw-key inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 font-mono text-[10px] font-bold text-teal-800 uppercase"
                    >
                      <Play className="h-3 w-3" />
                      <span>LOAD</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-zinc-700 leading-relaxed">{ch.objective}</p>
                  <div className="font-mono text-[10px] text-zinc-600 flex items-center gap-1.5">
                    <ShieldCheck className="h-3 w-3 text-emerald-700 shrink-0" />
                    <span>{ch.criteriaText}</span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenHintId(showHint ? null : ch.id)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-700 hover:text-orange-900 uppercase"
                    >
                      <HelpCircle className="h-3 w-3" />
                      <span>{showHint ? 'HIDE HINT' : 'SHOW HINT'}</span>
                    </button>
                    {showHint && (
                      <p className="oled-well mt-1.5 rounded p-2 text-[11px] text-amber-200/90 leading-relaxed">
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

      {/* Bottom Instrument Status Strip */}
      <div className="oled-well rounded px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-400 tabular-nums uppercase">
        <span>MODE: {mode === 'senior' ? 'SIGNOFF_RTL' : 'GUIDED'}</span>
        <span className="text-teal-300">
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
