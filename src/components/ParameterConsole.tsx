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
    <div className="obsidian-subpanel rounded-xl overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left hover:bg-white/40 transition-colors border-b border-purple-200/60"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#2d1f47] uppercase">
            {title}
          </span>
          {badge && (
            <span className="rounded-full border border-violet-300 bg-violet-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-violet-700">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#725b96] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="px-3.5 pb-3.5 pt-3 space-y-3">{children}</div>}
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
  accent = '#a855f7',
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
          <span className="text-[11.5px] font-bold text-[#2d1f47] truncate">{label}</span>
          <span className="font-mono text-[10px] text-[#725b96]">{symbol}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {extraBadge && (
            <span className="oled-well rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-300 tabular-nums">
              {extraBadge}
            </span>
          )}
          <span className="oled-well rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-fuchsia-200 tabular-nums min-w-[66px] text-right">
            {sign}
            {formatted} {unit}
          </span>
        </div>
      </div>

      {/* Smooth Lavender Fader Track */}
      <div className="relative pt-1 pb-1.5">
        {centerZero && (
          <div className="pointer-events-none absolute left-1/2 top-0.5 h-3 w-0.5 -translate-x-1/2 rounded-full bg-purple-500/80 z-10" />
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
              className={`w-px rounded-full ${
                tick % 4 === 0 ? 'h-1.5 bg-purple-400/70' : 'h-1 bg-purple-300/50'
              }`}
            />
          ))}
        </div>
      </div>

      {hint && <p className="text-[10.5px] leading-snug text-[#5c497a]">{hint}</p>}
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
    { id: 'toggle_pulse_sync', label: 'Toggle' },
  ];

  return (
    <aside className="obsidian-glass rounded-2xl p-4 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between pb-2.5 border-b border-purple-200/70">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-purple-500" />
          <h2 className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#2d1f47] uppercase">
            Signal Controls
          </h2>
        </div>
        <span className="oled-well rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-teal-300 tabular-nums">
          {analysis.freqMhz.toFixed(1)} MHz
        </span>
      </div>

      {/* Capture Stage Selector */}
      <div className="obsidian-subpanel rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-[#2d1f47] uppercase tracking-[0.1em] flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-pink-500" />
            Capture Stage
          </span>
          <label className="inline-flex items-center gap-1.5 cursor-pointer font-mono text-[10px] font-bold text-[#5c497a] hover:text-[#2d1f47] uppercase">
            <input
              type="checkbox"
              checked={params.isAsyncDomain}
              onChange={(e) => onChange({ isAsyncDomain: e.target.checked })}
              className="h-3.5 w-3.5 rounded accent-purple-500"
            />
            <span>Async</span>
          </label>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {topologies.map((t) => {
            const active = params.topology === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChange({ topology: t.id })}
                className={`flex items-center justify-center rounded-full py-1.5 px-1 font-mono text-[10.5px] font-bold transition-all ${
                  active ? 'hw-key-active' : 'hw-key text-[#2d1f47]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clock & Skew */}
      <CollapsibleSection
        title="Clock & Skew"
        icon={<Clock className="h-3.5 w-3.5 text-purple-500" />}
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
          accent="#a855f7"
          extraBadge={`${analysis.freqMhz.toFixed(0)} MHz`}
          hint={
            mode === 'student'
              ? 'Time between rising clock edges (1 / Frequency).'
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
          accent="#ec4899"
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
        icon={<Cpu className="h-3.5 w-3.5 text-emerald-600" />}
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
          accent="#10b981"
          hint={
            mode === 'student'
              ? 'Delay through logic gates between Flip-Flops.'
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
          accent="#fb7185"
          onChange={(tC2q) => onChange({ tC2q })}
        />
      </CollapsibleSection>

      {/* Flip-Flop Library */}
      <CollapsibleSection
        title="FF Cell Timing"
        icon={<Layers className="h-3.5 w-3.5 text-amber-600" />}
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
          accent="#f59e0b"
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
          accent="#f59e0b"
          onChange={(tHold) => onChange({ tHold })}
        />
      </CollapsibleSection>

      {/* Signoff & CDC (Senior RTL Mode) */}
      {mode === 'senior' && (
        <CollapsibleSection
          title="Signoff & CDC"
          icon={<ShieldAlert className="h-3.5 w-3.5 text-violet-600" />}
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
            accent="#8b5cf6"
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
            accent="#8b5cf6"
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
            accent="#8b5cf6"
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
            accent="#f43f5e"
            onChange={(tauPs) => onChange({ tauPs })}
          />
        </CollapsibleSection>
      )}
    </aside>
  );
};
