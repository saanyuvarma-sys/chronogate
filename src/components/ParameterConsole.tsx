import React, { useState } from 'react';
import {
  ChevronDown,
  Clock,
  Cpu,
  Layers,
  ShieldAlert,
  Sliders,
} from 'lucide-react';
import { StudioMode, TimingAnalysis, TimingParams, TopologyType } from '../types/timing';

interface ParameterConsoleProps {
  params: TimingParams;
  analysis: TimingAnalysis;
  mode: StudioMode;
  onChange: (patch: Partial<TimingParams>) => void;
}

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  badge?: string;
  children: React.ReactNode;
}

const CollapsibleSection: React.FC<SectionProps> = ({
  title,
  icon,
  defaultOpen = true,
  badge,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="obsidian-subpanel rounded overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-3 py-2 text-left hover:bg-black/[0.03] transition-colors border-b border-[#c5c1b7]"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase">
            {title}
          </span>
          {badge && (
            <span className="rounded border border-purple-700/30 bg-purple-600/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-purple-800">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-600 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="px-3 pb-3 pt-2.5 space-y-3">{children}</div>}
    </div>
  );
};

interface SliderRowProps {
  label: string;
  symbol: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  accent?: string;
  extraBadge?: string;
  hint?: string;
  centerZero?: boolean;
  onChange: (val: number) => void;
}

const SliderRow: React.FC<SliderRowProps> = ({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit,
  accent = '#0f766e',
  extraBadge,
  hint,
  centerZero,
  onChange,
}) => {
  const formatted =
    step >= 1
      ? `${value.toFixed(0)}`
      : step >= 0.1
        ? `${value.toFixed(1)}`
        : `${value.toFixed(2)}`;

  const sign = centerZero && value > 0 ? '+' : '';
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[11px] font-bold tracking-wide text-zinc-800 truncate">
            {label}
          </span>
          <span className="font-mono text-[10px] text-zinc-500">{symbol}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {extraBadge && (
            <span className="oled-well rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300 tabular-nums">
              {extraBadge}
            </span>
          )}
          <span className="oled-well rounded px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300 tabular-nums min-w-[66px] text-right">
            {sign}
            {formatted} {unit}
          </span>
        </div>
      </div>

      {/* Milled Fader Track + Calibration Tick Marks */}
      <div className="relative pt-1 pb-2">
        {centerZero && (
          <div className="pointer-events-none absolute left-1/2 top-0.5 h-3 w-0.5 -translate-x-1/2 bg-orange-600 z-10" />
        )}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="chrono-slider relative z-20"
          style={
            {
              '--slider-accent': accent,
              '--slider-pct': `${pct}%`,
            } as React.CSSProperties
          }
        />
        <div className="mt-1 flex justify-between px-0.5 pointer-events-none">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
            <span
              key={tick}
              className={`w-px ${
                tick % 4 === 0 ? 'h-1.5 bg-zinc-600' : 'h-1 bg-zinc-400'
              }`}
            />
          ))}
        </div>
      </div>

      {hint && <p className="text-[10.5px] leading-snug text-zinc-600">{hint}</p>}
    </div>
  );
};

export const ParameterConsole: React.FC<ParameterConsoleProps> = ({
  params,
  analysis,
  mode,
  onChange,
}) => {
  const topologies: { id: TopologyType; label: string }[] = [
    { id: 'single_ff', label: '1-FF' },
    { id: 'two_ff_sync', label: '2-FF CDC' },
    { id: 'toggle_pulse_sync', label: 'TOGGLE' },
  ];

  return (
    <aside className="obsidian-glass rounded-md p-3 flex flex-col gap-2.5 h-full">
      <div className="flex items-center justify-between px-1 pb-2 border-b border-[#c5c1b7]">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-orange-600" />
          <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase">
            Signal Controls
          </h2>
        </div>
        <span className="oled-well rounded px-2 py-0.5 font-mono text-[10.5px] font-bold text-teal-300 tabular-nums">
          {analysis.freqMhz.toFixed(1)} MHz
        </span>
      </div>

      {/* Physical Topology Selector Switch Bank */}
      <div className="obsidian-subpanel rounded p-2.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-zinc-800 uppercase tracking-[0.12em] flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-teal-700" />
            Capture Stage
          </span>
          <label className="inline-flex items-center gap-1.5 cursor-pointer font-mono text-[10px] font-bold text-zinc-700 hover:text-zinc-950 uppercase">
            <input
              type="checkbox"
              checked={params.isAsyncDomain}
              onChange={(e) => onChange({ isAsyncDomain: e.target.checked })}
              className="h-3.5 w-3.5 rounded-sm border-zinc-500 accent-orange-600"
            />
            <span>Async</span>
          </label>
        </div>

        <div className="grid grid-cols-3 gap-1">
          {topologies.map((t) => {
            const active = params.topology === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChange({ topology: t.id })}
                className={`flex items-center justify-center gap-1.5 rounded py-1.5 px-1 font-mono text-[10.5px] font-bold transition-all ${
                  active ? 'hw-key-active text-teal-300' : 'hw-key text-zinc-700 hover:text-black'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? 'bg-teal-400' : 'bg-zinc-400'
                  }`}
                />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clock & Skew */}
      <CollapsibleSection
        title="Clock & Skew"
        icon={<Clock className="h-3.5 w-3.5 text-teal-700" />}
        defaultOpen={true}
      >
        <SliderRow
          label="Clock Period"
          symbol="T_clk"
          value={params.tClk}
          min={2.0}
          max={20.0}
          step={0.1}
          unit="ns"
          accent="#0f766e"
          extraBadge={`${analysis.freqMhz.toFixed(0)} MHz`}
          hint={
            mode === 'student'
              ? 'Time between consecutive rising clock edges (1 / Frequency).'
              : undefined
          }
          onChange={(tClk) => onChange({ tClk })}
        />
        <SliderRow
          label="Clock Skew"
          symbol="T_skew"
          value={params.tSkew}
          min={-3.0}
          max={3.0}
          step={0.05}
          unit="ns"
          centerZero
          accent="#d97706"
          hint={
            mode === 'student'
              ? 'Positive skew delays capture clock (helps Setup, hurts Hold).'
              : undefined
          }
          onChange={(tSkew) => onChange({ tSkew })}
        />
      </CollapsibleSection>

      {/* Datapath Delays */}
      <CollapsibleSection
        title="Datapath Delays"
        icon={<Cpu className="h-3.5 w-3.5 text-emerald-700" />}
        defaultOpen={true}
      >
        <SliderRow
          label="Comb. Logic"
          symbol="T_comb"
          value={params.tComb}
          min={0.1}
          max={25.0}
          step={0.1}
          unit="ns"
          accent="#15803d"
          hint={
            mode === 'student'
              ? 'Propagation delay through logic gates between Flip-Flops.'
              : undefined
          }
          onChange={(tComb) => onChange({ tComb })}
        />
        <SliderRow
          label="Clock-to-Q"
          symbol="T_c2q"
          value={params.tC2q}
          min={0.2}
          max={2.5}
          step={0.05}
          unit="ns"
          accent="#0f766e"
          onChange={(tC2q) => onChange({ tC2q })}
        />
      </CollapsibleSection>

      {/* Flip-Flop Library */}
      <CollapsibleSection
        title="FF Cell Timing"
        icon={<Layers className="h-3.5 w-3.5 text-amber-700" />}
        defaultOpen={true}
      >
        <SliderRow
          label="Setup Time"
          symbol="T_setup"
          value={params.tSetup}
          min={0.2}
          max={2.5}
          step={0.05}
          unit="ns"
          accent="#d97706"
          onChange={(tSetup) => onChange({ tSetup })}
        />
        <SliderRow
          label="Hold Time"
          symbol="T_hold"
          value={params.tHold}
          min={0.2}
          max={2.5}
          step={0.05}
          unit="ns"
          accent="#d97706"
          onChange={(tHold) => onChange({ tHold })}
        />
      </CollapsibleSection>

      {/* Signoff & CDC (Senior RTL Mode) */}
      {mode === 'senior' && (
        <CollapsibleSection
          title="Signoff & CDC"
          icon={<ShieldAlert className="h-3.5 w-3.5 text-purple-700" />}
          badge="RTL"
          defaultOpen={true}
        >
          <SliderRow
            label="Clock Jitter"
            symbol="T_jit"
            value={params.tJitter}
            min={0.0}
            max={1.0}
            step={0.02}
            unit="ns"
            accent="#7e22ce"
            onChange={(tJitter) => onChange({ tJitter })}
          />
          <SliderRow
            label="OCV Derate"
            symbol="OCV"
            value={params.ocvDeratePct}
            min={0}
            max={15}
            step={1}
            unit="%"
            accent="#7e22ce"
            onChange={(ocvDeratePct) => onChange({ ocvDeratePct })}
          />
          <SliderRow
            label="Multi-Cycle"
            symbol="MCP"
            value={params.mcp}
            min={1}
            max={4}
            step={1}
            unit="cyc"
            accent="#7e22ce"
            onChange={(mcp) => onChange({ mcp })}
          />
          <SliderRow
            label="CDC Tau"
            symbol="τ"
            value={params.tauPs}
            min={20}
            max={150}
            step={5}
            unit="ps"
            accent="#be123c"
            onChange={(tauPs) => onChange({ tauPs })}
          />
        </CollapsibleSection>
      )}
    </aside>
  );
};
