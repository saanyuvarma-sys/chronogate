import React, { useState } from 'react';
import { StudioMode, TimingAnalysis, TimingParams } from '../types/timing';

interface RtlSchematicProps {
  params: TimingParams;
  analysis: TimingAnalysis;
  mode: StudioMode;
  simPhase: number; // 0..1 repeating cycle phase
  isPlaying: boolean;
}

const Chip3D: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  accent: string;
  title: string;
  lines: { text: string; color: string }[];
  hasClockNotch?: boolean;
  isLogicDie?: boolean;
  isAlert?: boolean;
  isHovered?: boolean;
  onHover?: (hover: boolean) => void;
}> = ({
  x,
  y,
  w,
  h,
  accent,
  title,
  lines,
  hasClockNotch = false,
  isLogicDie = false,
  isAlert = false,
  isHovered = false,
  onHover,
}) => {
  const depth = 10;
  const pinCountH = 5;
  const pinCountV = 4;

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
      className="cursor-pointer"
    >
      {/* Silkscreen Courtyard */}
      <rect
        x="-12"
        y="-11"
        width={w + 24}
        height={h + 22}
        rx="2"
        fill="none"
        stroke={isHovered ? accent : 'rgba(244, 243, 239, 0.22)'}
        strokeWidth={isHovered ? 1.2 : 0.8}
        strokeDasharray="3 2"
      />

      {/* Cast Drop Shadow */}
      <polygon
        points={`${depth + 4},${depth + 5} ${w + depth + 4},${depth + 5} ${w + depth + 4},${
          h + depth + 5
        } ${depth + 4},${h + depth + 5}`}
        fill="rgba(0, 0, 0, 0.52)"
      />

      {/* Gull-wing Leads */}
      {Array.from({ length: pinCountV }).map((_, i) => {
        const py = 14 + ((h - 28) * i) / (pinCountV - 1);
        return (
          <g key={`pv-${i}`}>
            <rect x="-8" y={py - 2} width="8" height="4.5" rx="0.8" fill="url(#leadTin)" />
            <rect x={w} y={py - 2} width="8" height="4.5" rx="0.8" fill="url(#leadTin)" />
          </g>
        );
      })}
      {Array.from({ length: pinCountH }).map((_, i) => {
        const px = 14 + ((w - 28) * i) / (pinCountH - 1);
        return (
          <g key={`ph-${i}`}>
            <rect x={px - 2} y="-7" width="4.5" height="7" rx="0.8" fill="url(#leadTin)" />
            <rect x={px - 2} y={h} width="4.5" height="7" rx="0.8" fill="url(#leadTin)" />
          </g>
        );
      })}

      {/* 3D Extruded Epoxy Walls */}
      <polygon
        points={`${w},0 ${w + depth},${depth} ${w + depth},${h + depth} ${w},${h}`}
        fill="#141416"
        stroke="#27272a"
        strokeWidth="0.8"
      />
      <polygon
        points={`0,${h} ${w},${h} ${w + depth},${h + depth} ${depth},${h + depth}`}
        fill="#1e1f24"
        stroke="#27272a"
        strokeWidth="0.8"
      />

      {/* Top IC Package */}
      <rect
        width={w}
        height={h}
        rx="4"
        fill={isAlert ? 'url(#chipEpoxyAlert)' : 'url(#chipEpoxy)'}
        stroke={accent}
        strokeWidth={isHovered || isAlert ? 1.9 : 1.2}
      />

      {/* Exposed Silicon Die + Brushed Heatspreader Frame for Logic LUT */}
      {isLogicDie && (
        <g transform={`translate(${w * 0.12}, ${h * 0.42})`}>
          <rect
            width={w * 0.76}
            height={h * 0.46}
            rx="2"
            fill="#11221b"
            stroke="rgba(244, 243, 239, 0.35)"
            strokeWidth="0.9"
          />
          <line x1="4" y1="9" x2={w * 0.76 - 4} y2="9" stroke="rgba(45,212,191,0.4)" strokeWidth="1" />
          <line x1="4" y1="16" x2={w * 0.76 - 4} y2="16" stroke="rgba(249,115,22,0.45)" strokeWidth="1" />
          <line x1="4" y1="23" x2={w * 0.76 - 4} y2="23" stroke="rgba(45,212,191,0.4)" strokeWidth="1" />
        </g>
      )}

      {/* Pin-1 Dimple */}
      <circle cx="10" cy="10" r="2.6" fill="#09090b" stroke="#52525b" strokeWidth="0.8" />

      {hasClockNotch && (
        <polygon
          points={`${w / 2 - 6},${h} ${w / 2},${h - 9} ${w / 2 + 6},${h}`}
          fill="none"
          stroke={accent}
          strokeWidth="1.4"
        />
      )}

      <text
        x={w / 2}
        y="21"
        textAnchor="middle"
        fill="#f4f3ef"
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        {title}
      </text>

      {lines.map((ln, idx) => (
        <text
          key={idx}
          x={w / 2}
          y={(isLogicDie ? 55 : 41) + idx * 14}
          textAnchor="middle"
          fill={ln.color}
          fontSize="9.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          {ln.text}
        </text>
      ))}
    </g>
  );
};

export const RtlSchematic: React.FC<RtlSchematicProps> = ({
  params,
  analysis,
  mode,
  simPhase,
  isPlaying,
}) => {
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);

  const isTwoFf = params.topology === 'two_ff_sync';
  const isToggle = params.topology === 'toggle_pulse_sync';
  const isMultiStage = isTwoFf || isToggle;

  const logicFail = analysis.offendingSegment === 'logic_cloud';
  const skewFail = analysis.offendingSegment === 'clock_skew';
  const cdcFail = analysis.offendingSegment === 'cdc_boundary';
  const allGood = analysis.timingMet;

  const dataWireColor = logicFail || cdcFail ? '#f43f5e' : allGood ? '#2dd4bf' : '#14b8a6';
  const clkCaptureColor = skewFail ? '#f43f5e' : '#f97316';

  const diagnosticBadge = logicFail
    ? `SETUP FAIL (${analysis.setupSlackNs.toFixed(2)} ns)`
    : skewFail
      ? `HOLD FAIL (${analysis.holdSlackNs.toFixed(2)} ns)`
      : cdcFail
        ? 'UNSYNCHRONIZED CDC'
        : isMultiStage
          ? `SYNC SAFE • MTBF ${analysis.mtbfFormatted}`
          : `PATH CLEAN • SLACK +${Math.min(analysis.setupSlackNs, analysis.holdSlackNs).toFixed(2)} ns`;

  const hoverDetail =
    hoveredChip === 'U1'
      ? `U1 Launch FF: Clock-to-Q = ${params.tC2q.toFixed(2)} ns`
      : hoveredChip === 'U2'
        ? `U2 Comb LUT: Propagation = ${params.tComb.toFixed(1)} ns (Max Arrival ${analysis.maxArrivalNs.toFixed(2)} ns)`
        : hoveredChip === 'U3'
          ? `U3 Capture FF: Setup = ${params.tSetup.toFixed(2)} ns, Hold = ${params.tHold.toFixed(2)} ns`
          : 'Hover any IC package on the 3D PCB to inspect stage delay';

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#5a5247] uppercase">
          {hoverDetail}
        </span>
        <div
          className={`oled-well inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[10.5px] font-bold tabular-nums ${
            allGood ? 'text-emerald-300' : 'text-rose-300'
          }`}
        >
          <span>{diagnosticBadge}</span>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="rounded-xl border border-[#3c2b52] bg-[#161e26] p-2.5 overflow-hidden shadow-[inset_0_3px_14px_rgba(8,4,16,0.75)]"
        style={{ perspective: '1100px' }}
      >
        <div
          style={{
            transform: 'rotateX(12deg)',
            transformOrigin: 'center center',
          }}
        >
          <svg
            viewBox="0 0 760 205"
            className="w-full h-auto max-h-[200px]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="pcbGrid3d" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.7" fill="rgba(244, 243, 239, 0.14)" />
              </pattern>
              <linearGradient id="chipEpoxy" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2e3036" />
                <stop offset="100%" stopColor="#1b1c20" />
              </linearGradient>
              <linearGradient id="chipEpoxyAlert" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#451a22" />
                <stop offset="100%" stopColor="#240d12" />
              </linearGradient>
              <linearGradient id="leadTin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f4f4f5" />
                <stop offset="50%" stopColor="#d4d4d8" />
                <stop offset="100%" stopColor="#71717a" />
              </linearGradient>
              <linearGradient id="oscMetal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f4f4f5" />
                <stop offset="55%" stopColor="#d4d4d8" />
                <stop offset="100%" stopColor="#71717a" />
              </linearGradient>
            </defs>

            <rect width="760" height="205" fill="url(#pcbGrid3d)" />
            <rect
              x="38"
              y="16"
              width="684"
              height="173"
              rx="8"
              fill="rgba(255, 255, 255, 0.025)"
              stroke="rgba(212, 167, 74, 0.2)"
              strokeWidth="1"
            />

            {[
              [16, 16],
              [744, 16],
              [16, 189],
              [744, 189],
            ].map(([vx, vy], idx) => (
              <g key={idx}>
                <circle cx={vx} cy={vy} r="5.5" fill="#102018" stroke="#eab308" strokeWidth="1.6" />
                <circle cx={vx} cy={vy} r="2" fill="#eab308" />
              </g>
            ))}

            {/* 3D Crystal Oscillator Can */}
            <g transform="translate(22, 134)">
              <rect x="3" y="3" width="46" height="28" rx="4" fill="rgba(0,0,0,0.45)" />
              <rect width="46" height="28" rx="4" fill="url(#oscMetal)" stroke="#e4e4e7" strokeWidth="1" />
              <text x="23" y="13" textAnchor="middle" fill="#18181b" fontSize="7.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Y1:OSC
              </text>
              <text x="23" y="22" textAnchor="middle" fill="#3f3f46" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {analysis.freqMhz.toFixed(0)}MHz
              </text>
            </g>

            {/* 3D Ceramic Decoupling Capacitors */}
            {[
              [172, 146],
              [396, 146],
            ].map(([cx, cy], i) => (
              <g key={`cap-${i}`} transform={`translate(${cx}, ${cy})`}>
                <rect x="0" y="0" width="4" height="10" fill="#e4e4e7" />
                <rect x="4" y="0" width="12" height="10" fill="#c2410c" />
                <rect x="16" y="0" width="4" height="10" fill="#e4e4e7" />
                <text x="10" y="19" textAnchor="middle" fill="#e7e5df" fontSize="7" fontFamily="JetBrains Mono, monospace">
                  C{i + 1}
                </text>
              </g>
            ))}

            <path
              d="M 68 148 L 104 148 L 118 134 L 118 122"
              fill="none"
              stroke="#5eead4"
              strokeWidth="2.4"
              strokeDasharray="6 5"
              className="animate-wire-flow"
            />
            <text x="74" y="166" fill="#99f6e4" fontSize="9" fontFamily="JetBrains Mono, monospace">
              CLK_LAUNCH
            </text>

            <path
              d={
                isMultiStage
                  ? 'M 422 156 L 474 156 L 488 142 L 488 122 M 474 156 L 622 156 L 636 142 L 636 122'
                  : 'M 422 156 L 548 156 L 562 142 L 562 122'
              }
              fill="none"
              stroke={clkCaptureColor}
              strokeWidth={skewFail ? 3 : 2.3}
              strokeDasharray="6 5"
              className="animate-wire-flow"
            />
            <circle cx="422" cy="156" r="3" fill="#eab308" />
            <text x="428" y="172" fill="#fed7aa" fontSize="9" fontFamily="JetBrains Mono, monospace">
              CLK_CAPTURE ({params.tSkew >= 0 ? '+' : ''}
              {params.tSkew.toFixed(2)}ns)
            </text>

            <Chip3D
              x={76}
              y={30}
              w={84}
              h={88}
              accent="#5eead4"
              title={isToggle ? 'U1:T_FF' : 'U1:DFF_L'}
              hasClockNotch
              isHovered={hoveredChip === 'U1'}
              onHover={(h) => setHoveredChip(h ? 'U1' : null)}
              lines={[
                { text: `Tc2q=${params.tC2q.toFixed(2)}`, color: '#5eead4' },
                { text: 'LAUNCH', color: '#a1a1aa' },
              ]}
            />

            <line
              x1="168"
              y1="74"
              x2="230"
              y2="74"
              stroke={dataWireColor}
              strokeWidth="2.8"
              strokeDasharray="8 5"
              className={logicFail ? 'animate-wire-flow-fast' : 'animate-wire-flow'}
            />

            <Chip3D
              x={238}
              y={32}
              w={114}
              h={84}
              accent={logicFail ? '#f43f5e' : '#86efac'}
              title="U2:COMB_LUT"
              isLogicDie
              isAlert={logicFail}
              isHovered={hoveredChip === 'U2'}
              onHover={(h) => setHoveredChip(h ? 'U2' : null)}
              lines={[{ text: `${params.tComb.toFixed(1)} ns`, color: logicFail ? '#fda4af' : '#bbf7d0' }]}
            />

            {params.isAsyncDomain && (
              <g>
                <line
                  x1="406"
                  y1="20"
                  x2="406"
                  y2="138"
                  stroke={cdcFail ? '#f43f5e' : '#d8b4fe'}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text
                  x="406"
                  y="14"
                  textAnchor="middle"
                  fill={cdcFail ? '#fda4af' : '#e9d5ff'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ASYNC CDC
                </text>
              </g>
            )}

            <line
              x1="360"
              y1="74"
              x2={isMultiStage ? '440' : '510'}
              y2="74"
              stroke={dataWireColor}
              strokeWidth="2.8"
              strokeDasharray="8 5"
              className={logicFail || cdcFail ? 'animate-wire-flow-fast' : 'animate-wire-flow'}
            />

            {!isMultiStage ? (
              <>
                <Chip3D
                  x={518}
                  y={30}
                  w={88}
                  h={88}
                  accent={cdcFail || logicFail || skewFail ? '#f43f5e' : '#fb923c'}
                  title="U3:DFF_C"
                  hasClockNotch
                  isAlert={cdcFail || logicFail || skewFail}
                  isHovered={hoveredChip === 'U3'}
                  onHover={(h) => setHoveredChip(h ? 'U3' : null)}
                  lines={[
                    { text: `Ts=${params.tSetup.toFixed(2)}`, color: '#fdba74' },
                    { text: `Th=${params.tHold.toFixed(2)}`, color: '#fdba74' },
                  ]}
                />
                <line
                  x1="614"
                  y1="74"
                  x2="718"
                  y2="74"
                  stroke={allGood ? '#4ade80' : '#f43f5e'}
                  strokeWidth="2.8"
                />
                <circle cx="718" cy="74" r="3.5" fill="#eab308" />
                <text
                  x="666"
                  y="64"
                  textAnchor="middle"
                  fill={allGood ? '#86efac' : '#fda4af'}
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {allGood ? 'VALID Q' : 'META X'}
                </text>
              </>
            ) : (
              <>
                <Chip3D
                  x={448}
                  y={30}
                  w={80}
                  h={88}
                  accent="#fb923c"
                  title="U3A:SYNC1"
                  hasClockNotch
                  isHovered={hoveredChip === 'U3'}
                  onHover={(h) => setHoveredChip(h ? 'U3' : null)}
                  lines={[{ text: `Tr=${analysis.resolutionTimeNs.toFixed(2)}`, color: '#fdba74' }]}
                />
                <line
                  x1="536"
                  y1="74"
                  x2="588"
                  y2="74"
                  stroke="#d8b4fe"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="animate-wire-flow"
                />
                <Chip3D
                  x={596}
                  y={30}
                  w={80}
                  h={88}
                  accent="#86efac"
                  title={isToggle ? 'U3B:EDGE' : 'U3B:SYNC2'}
                  hasClockNotch
                  isHovered={hoveredChip === 'U3'}
                  onHover={(h) => setHoveredChip(h ? 'U3' : null)}
                  lines={[{ text: 'LATCHED', color: '#bbf7d0' }]}
                />
                <line
                  x1="684"
                  y1="74"
                  x2="732"
                  y2="74"
                  stroke={allGood ? '#4ade80' : '#f43f5e'}
                  strokeWidth="2.8"
                />
                <circle cx="732" cy="74" r="3.5" fill="#eab308" />
                <text
                  x="708"
                  y="64"
                  textAnchor="middle"
                  fill={allGood ? '#86efac' : '#fda4af'}
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  FF2_Q
                </text>
              </>
            )}

            {mode === 'senior' && (
              <text x="28" y="18" fill="#e9d5ff" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                OCV ±{params.ocvDeratePct}% • JIT {params.tJitter.toFixed(2)}ns • MCP={analysis.effectiveMcp}
              </text>
            )}

            {/* Live Animated Data Packet Racing U1 -> U2 -> U3 -> OUT */}
            {isPlaying &&
              (() => {
                const startX = 160;
                const endX = isMultiStage ? 726 : 714;
                const px = startX + (endX - startX) * simPhase;
                const packetColor = allGood ? '#4ade80' : '#fb7185';
                return (
                  <g>
                    <circle
                      cx={px}
                      cy={74}
                      r="7"
                      fill={packetColor}
                      opacity="0.28"
                    />
                    <circle
                      cx={px}
                      cy={74}
                      r="4"
                      fill={packetColor}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                    <text
                      x={px}
                      y={24}
                      textAnchor="middle"
                      fill={packetColor}
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {allGood ? 'PKT OK' : 'GLITCH!'}
                    </text>
                  </g>
                );
              })()}
          </svg>
        </div>
      </div>
    </div>
  );
};
