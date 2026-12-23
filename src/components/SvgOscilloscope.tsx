import React, { useMemo, useRef, useState } from 'react';
import { Activity, Ruler, ZoomIn } from 'lucide-react';
import { StudioMode, TimingAnalysis, TimingParams } from '../types/timing';

interface SvgOscilloscopeProps {
  params: TimingParams;
  analysis: TimingAnalysis;
  mode: StudioMode;
  simPhase: number;
  isPlaying: boolean;
}

export const SvgOscilloscope: React.FC<SvgOscilloscopeProps> = ({
  params,
  analysis,
  mode,
  simPhase,
  isPlaying,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverTimeNs, setHoverTimeNs] = useState<number | null>(null);
  const [showSlackCursors, setShowSlackCursors] = useState(true);
  const [zoom2x, setZoom2x] = useState(false);

  const width = 820;
  const height = 408;
  const padLeft = 116;
  const padRight = 24;
  const plotWidth = width - padLeft - padRight;

  const maxTimeNs = useMemo(() => {
    const base = Math.max(
      params.tClk * 2.5,
      analysis.captureEdgeSetupNs + params.tClk * 0.85,
      analysis.maxArrivalNs + 3.0
    );
    const full = Math.ceil(base / 2) * 2;
    return zoom2x ? Math.max(6, Math.ceil(full * 0.55)) : full;
  }, [params.tClk, analysis.captureEdgeSetupNs, analysis.maxArrivalNs, zoom2x]);

  const minTimeNs = -1.5;
  const spanNs = maxTimeNs - minTimeNs;

  const tToX = (t: number) => padLeft + ((t - minTimeNs) / spanNs) * plotWidth;
  const xToT = (x: number) => minTimeNs + ((x - padLeft) / plotWidth) * spanNs;

  const buildClockPath = (
    period: number,
    offset: number,
    yLow: number,
    yHigh: number,
    closeArea = false
  ) => {
    const half = period / 2;
    const slew = 1.6;
    let d = '';
    const startCycle = Math.floor((minTimeNs - offset) / period) - 1;
    const endCycle = Math.ceil((maxTimeNs - offset) / period) + 1;

    for (let c = startCycle; c <= endCycle; c++) {
      const tRise = offset + c * period;
      const tFall = tRise + half;
      const tNextRise = tRise + period;

      const xRise = tToX(tRise);
      const xFall = tToX(tFall);
      const xNext = tToX(Math.min(maxTimeNs, tNextRise));

      if (tRise >= minTimeNs && tRise <= maxTimeNs) {
        if (!d) d += `M ${Math.max(padLeft, xRise - slew)} ${yLow}`;
        else d += ` L ${Math.max(padLeft, xRise - slew)} ${yLow}`;
        d += ` L ${Math.min(width - padRight, xRise + slew)} ${yHigh}`;
      } else if (!d) {
        const inHigh = tRise < minTimeNs && tFall > minTimeNs;
        d += `M ${padLeft} ${inHigh ? yHigh : yLow}`;
      }

      if (tFall > minTimeNs && tFall < maxTimeNs) {
        d += ` L ${Math.max(padLeft, xFall - slew)} ${yHigh} L ${Math.min(
          width - padRight,
          xFall + slew
        )} ${yLow}`;
      }
      if (tNextRise > minTimeNs && xNext > Math.max(padLeft, xRise)) {
        const curY = tNextRise <= maxTimeNs ? yLow : tFall > maxTimeNs ? yHigh : yLow;
        d += ` L ${xNext} ${curY}`;
      }
    }
    if (closeArea) {
      d += ` L ${width - padRight} ${yLow} L ${padLeft} ${yLow} Z`;
    }
    return d;
  };

  const trackY = {
    launch: { top: 44, bot: 86 },
    capture: { top: 126, bot: 168 },
    data: { top: 214, bot: 260 },
    output: { top: 304, bot: 348 },
  };

  const capturePeriod = params.isAsyncDomain ? params.tClk * 1.13 : params.tClk;
  const clkLaunchPath = buildClockPath(params.tClk, 0, trackY.launch.bot, trackY.launch.top);
  const clkLaunchArea = buildClockPath(params.tClk, 0, trackY.launch.bot, trackY.launch.top, true);

  const clkCapturePath = buildClockPath(
    capturePeriod,
    params.tSkew,
    trackY.capture.bot,
    trackY.capture.top
  );
  const clkCaptureArea = buildClockPath(
    capturePeriod,
    params.tSkew,
    trackY.capture.bot,
    trackY.capture.top,
    true
  );

  const launchEdges: number[] = [];
  for (let t = 0; t <= maxTimeNs; t += params.tClk) {
    if (t >= minTimeNs) launchEdges.push(t);
  }

  const captureEdges: number[] = [];
  for (let c = -1; c <= 10; c++) {
    const t = params.tSkew + c * capturePeriod;
    if (t >= minTimeNs && t <= maxTimeNs) captureEdges.push(t);
  }

  const dStart = Math.min(maxTimeNs, Math.max(minTimeNs, params.tC2q));
  const dEarlyEnd = Math.min(maxTimeNs, Math.max(dStart + 0.15, analysis.minArrivalNs));
  const dLateEnd = Math.min(maxTimeNs, Math.max(dEarlyEnd + 0.15, analysis.maxArrivalNs));

  const xD0 = tToX(minTimeNs);
  const xDEarly = tToX(dEarlyEnd);
  const xDLate = tToX(dLateEnd);
  const xDEnd = tToX(maxTimeNs);

  const qTriggerT = analysis.captureEdgeSetupNs;
  const isTwoStage = params.topology !== 'single_ff';
  const q2TriggerT = qTriggerT + capturePeriod;

  const buildMetaWave = (startT: number, endT: number, yMid: number, amp: number) => {
    const xA = tToX(Math.max(minTimeNs, startT));
    const xB = tToX(Math.min(maxTimeNs, endT));
    if (xB <= xA) return '';
    let path = `M ${xA} ${yMid}`;
    const steps = 18;
    for (let i = 1; i <= steps; i++) {
      const px = xA + ((xB - xA) * i) / steps;
      const py = yMid + (i % 2 === 0 ? -amp : amp) * (1 - (i / steps) * 0.25);
      path += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return path;
  };

  const tickStep = spanNs <= 10 ? 1 : spanNs <= 20 ? 2 : 4;
  const ticks: number[] = [];
  for (let t = Math.ceil(minTimeNs / tickStep) * tickStep; t <= maxTimeNs; t += tickStep) {
    ticks.push(t);
  }

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = width / rect.width;
    const svgX = (e.clientX - rect.left) * scaleX;
    if (svgX >= padLeft && svgX <= width - padRight) {
      setHoverTimeNs(xToT(svgX));
    } else {
      setHoverTimeNs(null);
    }
  };

  const crosshairInfo = useMemo(() => {
    if (hoverTimeNs === null) return null;
    const t = hoverTimeNs;
    const launchHigh = ((t % params.tClk) + params.tClk) % params.tClk < params.tClk / 2;
    const capPhase = (((t - params.tSkew) % capturePeriod) + capturePeriod) % capturePeriod;
    const captureHigh = capPhase < capturePeriod / 2;
    const dataState =
      t < dEarlyEnd ? '0 (PRE)' : t <= dLateEnd ? 'SLEW / OCV' : '1 (SETTLED)';
    const inAperture =
      (t >= analysis.apertureStartNs && t <= analysis.apertureEndNs) ||
      (t >= analysis.holdApertureStartNs && t <= analysis.holdApertureEndNs);

    return {
      tNs: t,
      tPs: Math.round(t * 1000),
      launchHigh,
      captureHigh,
      dataState,
      inAperture,
    };
  }, [hoverTimeNs, params.tClk, params.tSkew, capturePeriod, dEarlyEnd, dLateEnd, analysis]);

  const channels = [
    { id: 'CH1', name: 'CLK_L', sub: '1.0V/div', y: 65, color: '#2dd4bf' },
    { id: 'CH2', name: 'CLK_C', sub: '1.0V/div', y: 147, color: '#fb923c' },
    { id: 'CH3', name: 'DATA_D', sub: 'BUS', y: 237, color: '#f4f3ef' },
    { id: 'CH4', name: isTwoStage ? 'SYNC_Q' : 'OUT_Q', sub: 'LATCH', y: 326, color: '#4ade80' },
  ];

  const centerY = 194;
  const subDivCount = 40;

  return (
    <div className="obsidian-glass rounded-md p-3 relative flex-1 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#c5c1b7]">
        <div className="flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-orange-600" />
          <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase">
            4-Ch Mixed-Signal Oscilloscope (MSO)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setShowSlackCursors((s) => !s)}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold transition-all ${
              showSlackCursors ? 'hw-key-active text-teal-300' : 'hw-key text-zinc-700'
            }`}
          >
            <Ruler className="h-3 w-3" />
            <span>ΔT CURSORS</span>
          </button>
          <button
            type="button"
            onClick={() => setZoom2x((z) => !z)}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold transition-all ${
              zoom2x ? 'hw-key-active text-amber-300' : 'hw-key text-zinc-700'
            }`}
          >
            <ZoomIn className="h-3 w-3" />
            <span>{zoom2x ? '2× ZOOM' : '1× FULL'}</span>
          </button>
          <span className="text-zinc-600 hidden sm:inline">
            TB: <strong className="text-zinc-900">{tickStep}.0 ns/div</strong>
          </span>
        </div>
      </div>

      {/* Harmonized Charcoal-Slate Scope Display Screen */}
      <div className="rounded border border-[#8e8b82] bg-[#14171a] p-2 relative overflow-hidden flex-1 flex flex-col justify-between shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto cursor-crosshair select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverTimeNs(null)}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="apertureHatch"
              width="6"
              height="6"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(244, 63, 94, 0.45)" strokeWidth="2" />
            </pattern>
            <linearGradient id="apertureGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(249, 115, 22, 0.22)" />
              <stop offset="100%" stopColor="rgba(244, 63, 94, 0.22)" />
            </linearGradient>
            <linearGradient id="tealTraceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(45, 212, 191, 0.16)" />
              <stop offset="100%" stopColor="rgba(45, 212, 191, 0.01)" />
            </linearGradient>
            <linearGradient id="orangeTraceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(251, 146, 60, 0.16)" />
              <stop offset="100%" stopColor="rgba(251, 146, 60, 0.01)" />
            </linearGradient>
            <linearGradient id="greenTraceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(74, 222, 128, 0.16)" />
              <stop offset="100%" stopColor="rgba(74, 222, 128, 0.01)" />
            </linearGradient>
          </defs>

          <rect
            x={padLeft}
            y={22}
            width={plotWidth}
            height={346}
            fill="#101316"
            stroke="#2a3038"
            strokeWidth="1.2"
          />

          {[22, 65, 108, 151, 194, 237, 280, 323, 368].map((gy, idx) => (
            <line
              key={`hg-${idx}`}
              x1={padLeft}
              y1={gy}
              x2={width - padRight}
              y2={gy}
              stroke={idx === 4 ? '#2d353f' : '#1d2228'}
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: subDivCount + 1 }).map((_, idx) => {
            const sx = padLeft + (plotWidth * idx) / subDivCount;
            return (
              <line
                key={`sub-${idx}`}
                x1={sx}
                y1={centerY - 2.5}
                x2={sx}
                y2={centerY + 2.5}
                stroke="#374151"
                strokeWidth="1"
              />
            );
          })}

          {ticks.map((t) => {
            const x = tToX(t);
            const isZero = Math.abs(t) < 0.001;
            return (
              <g key={t}>
                <line
                  x1={x}
                  y1={22}
                  x2={x}
                  y2={368}
                  stroke={isZero ? 'rgba(45,212,191,0.4)' : '#1d2228'}
                  strokeWidth={isZero ? 1.2 : 1}
                />
                <text
                  x={x}
                  y={386}
                  textAnchor="middle"
                  fill={isZero ? '#5eead4' : '#9ca3af'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {t}ns
                </text>
              </g>
            );
          })}

          {channels.map((ch) => (
            <g key={ch.id} transform={`translate(8, ${ch.y - 16})`}>
              <rect
                width="98"
                height="32"
                rx="3"
                fill="#22262c"
                stroke="#373c44"
                strokeWidth="1"
              />
              <rect x="0" y="0" width="3.5" height="32" rx="1" fill={ch.color} />
              <text
                x="10"
                y="13"
                fill={ch.color}
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {ch.id} {ch.name}
              </text>
              <text
                x="10"
                y="25"
                fill="#9ca3af"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {ch.sub}
              </text>
            </g>
          ))}

          <polygon
            points={`${width - padRight + 2},65 ${width - padRight + 10},60 ${
              width - padRight + 10
            },70`}
            fill="#f97316"
          />

          {/* ΔT Slack Measurement Cursors (T_arr ↔ T_req) */}
          {showSlackCursors &&
            analysis.maxArrivalNs <= maxTimeNs &&
            analysis.requiredSetupNs <= maxTimeNs && (
              <g>
                <line
                  x1={xDLate}
                  y1={206}
                  x2={xDLate}
                  y2={288}
                  stroke="#5eead4"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <line
                  x1={tToX(analysis.requiredSetupNs)}
                  y1={206}
                  x2={tToX(analysis.requiredSetupNs)}
                  y2={288}
                  stroke="#fb923c"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <line
                  x1={Math.min(xDLate, tToX(analysis.requiredSetupNs))}
                  y1={282}
                  x2={Math.max(xDLate, tToX(analysis.requiredSetupNs))}
                  y2={282}
                  stroke={analysis.setupMet ? '#4ade80' : '#fb7185'}
                  strokeWidth="1.5"
                />
                <rect
                  x={(xDLate + tToX(analysis.requiredSetupNs)) / 2 - 42}
                  y={274}
                  width="84"
                  height="14"
                  rx="2"
                  fill="#181c20"
                  stroke={analysis.setupMet ? '#4ade80' : '#fb7185'}
                  strokeWidth="0.8"
                />
                <text
                  x={(xDLate + tToX(analysis.requiredSetupNs)) / 2}
                  y={284}
                  textAnchor="middle"
                  fill={analysis.setupMet ? '#86efac' : '#fda4af'}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ΔT {analysis.setupSlackNs >= 0 ? '+' : ''}
                  {analysis.setupSlackNs.toFixed(2)}ns
                </text>
              </g>
            )}

          {mode === 'senior' &&
            params.tJitter > 0 &&
            captureEdges.map((edge, idx) => {
              const x1 = Math.max(padLeft, tToX(edge - params.tJitter));
              const x2 = Math.min(width - padRight, tToX(edge + params.tJitter));
              if (x2 <= x1) return null;
              return (
                <rect
                  key={`jit-${idx}`}
                  x={x1}
                  y={trackY.capture.top - 4}
                  width={x2 - x1}
                  height={trackY.capture.bot - trackY.capture.top + 8}
                  fill="rgba(192, 132, 252, 0.22)"
                  stroke="rgba(192, 132, 252, 0.55)"
                  strokeWidth="0.8"
                />
              );
            })}

          {(() => {
            const xA = Math.max(padLeft, tToX(analysis.holdApertureStartNs));
            const xB = Math.min(width - padRight, tToX(analysis.holdApertureEndNs));
            if (xB <= xA) return null;
            return (
              <g>
                <rect
                  x={xA}
                  y={trackY.data.top - 6}
                  width={xB - xA}
                  height={trackY.data.bot - trackY.data.top + 12}
                  fill="url(#apertureHatch)"
                  stroke={!analysis.holdMet ? '#f43f5e' : 'rgba(251,146,60,0.55)'}
                  strokeWidth={!analysis.holdMet ? 1.5 : 1}
                />
                <rect
                  x={(xA + xB) / 2 - 22}
                  y={trackY.data.top - 20}
                  width="44"
                  height="12"
                  rx="2"
                  fill="#181c20"
                />
                <text
                  x={(xA + xB) / 2}
                  y={trackY.data.top - 11}
                  textAnchor="middle"
                  fill={!analysis.holdMet ? '#fb7185' : '#fdba74'}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  HOLD
                </text>
              </g>
            );
          })()}

          {(() => {
            const xA = Math.max(padLeft, tToX(analysis.apertureStartNs));
            const xB = Math.min(width - padRight, tToX(analysis.apertureEndNs));
            if (xB <= xA) return null;
            const label =
              analysis.effectiveMcp > 1 ? `MCP×${analysis.effectiveMcp}` : 'APERTURE';
            return (
              <g>
                <rect
                  x={xA}
                  y={trackY.data.top - 6}
                  width={xB - xA}
                  height={trackY.data.bot - trackY.data.top + 12}
                  fill="url(#apertureGrad)"
                  stroke={!analysis.setupMet ? '#f43f5e' : 'rgba(251,146,60,0.75)'}
                  strokeWidth={!analysis.setupMet ? 1.8 : 1.1}
                />
                <rect
                  x={xA}
                  y={trackY.data.top - 6}
                  width={xB - xA}
                  height={trackY.data.bot - trackY.data.top + 12}
                  fill="url(#apertureHatch)"
                />
                <rect
                  x={(xA + xB) / 2 - 28}
                  y={trackY.data.top - 20}
                  width="56"
                  height="12"
                  rx="2"
                  fill="#181c20"
                />
                <text
                  x={(xA + xB) / 2}
                  y={trackY.data.top - 11}
                  textAnchor="middle"
                  fill={!analysis.setupMet ? '#fb7185' : '#fdba74'}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {label}
                </text>
              </g>
            );
          })()}

          <path d={clkLaunchArea} fill="url(#tealTraceFill)" />
          <path d={clkLaunchPath} fill="none" stroke="#2dd4bf" strokeWidth="2.1" />
          {launchEdges.map((t, i) => (
            <circle key={`le-${i}`} cx={tToX(t)} cy={trackY.launch.top} r="2.5" fill="#5eead4" />
          ))}

          <path d={clkCaptureArea} fill="url(#orangeTraceFill)" />
          <path d={clkCapturePath} fill="none" stroke="#fb923c" strokeWidth="2.1" />
          {captureEdges.map((t, i) => (
            <circle key={`ce-${i}`} cx={tToX(t)} cy={trackY.capture.top} r="2.5" fill="#fdba74" />
          ))}

          <path
            d={`M ${xD0} ${trackY.data.bot} L ${xDEarly} ${trackY.data.bot} L ${xDLate} ${trackY.data.top} L ${xDEnd} ${trackY.data.top}`}
            fill="none"
            stroke={analysis.setupMet && analysis.holdMet ? '#f4f3ef' : '#fb7185'}
            strokeWidth="2.3"
          />
          {mode === 'senior' && params.ocvDeratePct > 0 && xDLate > xDEarly + 2 && (
            <polygon
              points={`${xDEarly},${trackY.data.bot} ${xDLate},${trackY.data.top} ${xDEarly},${trackY.data.top}`}
              fill="rgba(192, 132, 252, 0.25)"
            />
          )}

          {(() => {
            const yBot = trackY.output.bot;
            const yTop = trackY.output.top;
            const yMid = (yBot + yTop) / 2;
            const xTrig = Math.min(width - padRight, Math.max(padLeft, tToX(qTriggerT)));
            const xEnd = tToX(maxTimeNs);

            if (!isTwoStage) {
              if (analysis.timingMet) {
                return (
                  <g>
                    <path
                      d={`M ${xTrig + 3} ${yBot} L ${xTrig + 3} ${yTop} L ${xEnd} ${yTop} L ${xEnd} ${yBot} Z`}
                      fill="url(#greenTraceFill)"
                    />
                    <path
                      d={`M ${padLeft} ${yBot} L ${xTrig} ${yBot} L ${xTrig + 3} ${yTop} L ${xEnd} ${yTop}`}
                      fill="none"
                      stroke="#4ade80"
                      strokeWidth="2.2"
                    />
                  </g>
                );
              }
              const metaD = buildMetaWave(qTriggerT, maxTimeNs, yMid, 16);
              return (
                <g>
                  <path
                    d={`M ${padLeft} ${yBot} L ${xTrig} ${yBot}`}
                    fill="none"
                    stroke="#4ade80"
                    strokeWidth="1.8"
                  />
                  <path d={metaD} fill="none" stroke="#fb7185" strokeWidth="2.2" />
                  <text
                    x={Math.min(width - 130, xTrig + 14)}
                    y={yTop - 4}
                    fill="#fda4af"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    METASTABLE X
                  </text>
                </g>
              );
            }

            const xTrig2 = Math.min(width - padRight, Math.max(xTrig + 12, tToX(q2TriggerT)));
            const ff1Meta = buildMetaWave(qTriggerT, q2TriggerT, yMid, 10);
            return (
              <g>
                <path
                  d={`M ${padLeft} ${yBot} L ${xTrig} ${yBot}`}
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                {params.isAsyncDomain ? (
                  <path d={ff1Meta} fill="none" stroke="#fb7185" strokeWidth="1.8" />
                ) : (
                  <path
                    d={`M ${xTrig} ${yBot} L ${xTrig + 3} ${yTop + 8} L ${xEnd} ${yTop + 8}`}
                    fill="none"
                    stroke="#c084fc"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}
                <path
                  d={`M ${padLeft} ${yBot} L ${xTrig2} ${yBot} L ${xTrig2 + 3} ${yTop} L ${xEnd} ${yTop}`}
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="2.3"
                />
                <text
                  x={Math.min(width - 130, xTrig2 + 8)}
                  y={yTop - 4}
                  fill="#86efac"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  FF2_Q RESOLVED
                </text>
              </g>
            );
          })()}

          {hoverTimeNs !== null && (
            <line
              x1={tToX(hoverTimeNs)}
              y1={22}
              x2={tToX(hoverTimeNs)}
              y2={368}
              stroke="rgba(251, 146, 60, 0.85)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          )}

          {/* Live Animated Sweep Playhead */}
          {isPlaying && (
            <g>
              <line
                x1={padLeft + plotWidth * simPhase}
                y1={22}
                x2={padLeft + plotWidth * simPhase}
                y2={368}
                stroke={analysis.timingMet ? 'rgba(74, 222, 128, 0.65)' : 'rgba(244, 63, 94, 0.75)'}
                strokeWidth="1.6"
              />
              <polygon
                points={`${padLeft + plotWidth * simPhase - 4},22 ${
                  padLeft + plotWidth * simPhase + 4
                },22 ${padLeft + plotWidth * simPhase},28`}
                fill={analysis.timingMet ? '#4ade80' : '#f43f5e'}
              />
            </g>
          )}
        </svg>

        <div className="mt-1.5 pt-2 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[10.5px] tabular-nums text-zinc-400">
          {crosshairInfo ? (
            <>
              <div className="flex items-center gap-3">
                <span className="text-orange-400 font-bold">
                  CUR: {crosshairInfo.tNs.toFixed(2)}ns ({crosshairInfo.tPs}ps)
                </span>
                <span className="text-teal-300">
                  CH1:{crosshairInfo.launchHigh ? 'H' : 'L'}
                </span>
                <span className="text-orange-300">
                  CH2:{crosshairInfo.captureHigh ? 'H' : 'L'}
                </span>
                <span className="text-zinc-200">D:{crosshairInfo.dataState}</span>
              </div>
              <span
                className={
                  crosshairInfo.inAperture ? 'text-rose-400 font-bold' : 'text-emerald-400'
                }
              >
                {crosshairInfo.inAperture ? 'APERTURE VIOLATION ZONE' : 'STABLE'}
              </span>
            </>
          ) : (
            <>
              <span>MOVE CURSOR OVER GRATICULE FOR PS/NS MEASUREMENTS</span>
              <div className="flex items-center gap-3">
                <span>
                  SETUP:{' '}
                  <strong className={analysis.setupMet ? 'text-emerald-400' : 'text-rose-400'}>
                    {analysis.setupSlackNs >= 0 ? '+' : ''}
                    {analysis.setupSlackNs.toFixed(2)}ns
                  </strong>
                </span>
                <span>
                  HOLD:{' '}
                  <strong className={analysis.holdMet ? 'text-emerald-400' : 'text-rose-400'}>
                    {analysis.holdSlackNs >= 0 ? '+' : ''}
                    {analysis.holdSlackNs.toFixed(2)}ns
                  </strong>
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
