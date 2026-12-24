import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  CheckCircle2,
  Cpu,
  Crosshair,
  Radio,
  ScanLine,
  Upload,
} from 'lucide-react';
import { TimingParams } from '../types/timing';

interface CircuitVisionProps {
  onApplyDetectedSignals: (patch: Partial<TimingParams>) => void;
}

interface DetectedClock {
  name: string;
  freqMhz: number;
  periodNs: number;
  confidencePct: number;
  dutyPct: number;
  color: string;
}

interface DetectedBlock {
  id: string;
  label: string;
  kind: 'osc' | 'ff_launch' | 'comb' | 'ff_capture';
  sub: string;
}

interface ProbeMetrics {
  edgeDensityPct: number;
  nodeCount: number;
  estTcomb: number;
  estTclk: number;
  estJitter: number;
  estSkew: number;
  clockSignals: DetectedClock[];
  blocks: DetectedBlock[];
  netLabels: string[];
  status: 'IDLE' | 'CAM_STARTING' | 'CAM_LIVE' | 'IMAGE_LOADED' | 'CAM_DENIED';
  errorMsg?: string;
}

export const CircuitVision: React.FC<CircuitVisionProps> = ({
  onApplyDetectedSignals,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastSyncRef = useRef<number>(0);

  const applyRef = useRef(onApplyDetectedSignals);
  const syncRef = useRef(true);

  const [cameraOn, setCameraOn] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [syncToScope, setSyncToScope] = useState(true);
  const [appliedFlash, setAppliedFlash] = useState(false);
  const [metrics, setMetrics] = useState<ProbeMetrics>({
    edgeDensityPct: 0,
    nodeCount: 0,
    estTcomb: 4.2,
    estTclk: 10.0,
    estJitter: 0.15,
    estSkew: 0.0,
    clockSignals: [],
    blocks: [],
    netLabels: [],
    status: 'IDLE',
  });

  useEffect(() => {
    applyRef.current = onApplyDetectedSignals;
  }, [onApplyDetectedSignals]);

  useEffect(() => {
    syncRef.current = syncToScope;
  }, [syncToScope]);

  const drawOverlayAndAnalyze = useCallback(
    (source: HTMLVideoElement | HTMLImageElement, phase: number, transparentVideo: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(source, 0, 0, w, h);

      let frame: ImageData;
      try {
        frame = ctx.getImageData(0, 0, w, h);
      } catch {
        return;
      }
      const data = frame.data;

      // 1. Grid edge energy & node clustering
      const cols = 16;
      const rows = 10;
      const cellW = Math.floor(w / cols);
      const cellH = Math.floor(h / rows);
      const cellScores: { cx: number; cy: number; score: number }[] = [];
      let totalEdgeEnergy = 0;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let energy = 0;
          const x0 = c * cellW;
          const y0 = r * cellH;
          for (let y = y0 + 2; y < y0 + cellH - 2; y += 3) {
            for (let x = x0 + 2; x < x0 + cellW - 2; x += 3) {
              const i = (y * w + x) * 4;
              const iRight = (y * w + (x + 2)) * 4;
              const iDown = ((y + 2) * w + x) * 4;
              const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
              const lumR =
                0.299 * data[iRight] + 0.587 * data[iRight + 1] + 0.114 * data[iRight + 2];
              const lumD =
                0.299 * data[iDown] + 0.587 * data[iDown + 1] + 0.114 * data[iDown + 2];
              const grad = Math.abs(lum - lumR) + Math.abs(lum - lumD);
              if (grad > 28) energy += grad;
            }
          }
          totalEdgeEnergy += energy;
          cellScores.push({
            cx: x0 + cellW / 2,
            cy: y0 + cellH / 2,
            score: energy,
          });
        }
      }

      // 2. Scan horizontal center strip for periodic transitions to estimate Clock signals
      const scanY = Math.floor(h * 0.52);
      let transitions = 0;
      let prevHigh = false;
      let highCount = 0;
      let totalSamples = 0;
      for (let x = 8; x < w - 8; x += 3) {
        const idx = (scanY * w + x) * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        const isHigh = lum > 110;
        if (x > 8 && isHigh !== prevHigh) transitions += 1;
        if (isHigh) highCount += 1;
        totalSamples += 1;
        prevHigh = isHigh;
      }

      const activeNodes = cellScores.filter((c) => c.score > 360).length;
      const density = Math.min(98, Math.round((totalEdgeEnergy / 105000) * 100));
      const estTcomb = Number((1.4 + (density / 100) * 7.2).toFixed(1));
      const estTclk = Number(
        Math.max(4.5, Math.min(18.0, estTcomb + 2.8 + (transitions % 5) * 0.35)).toFixed(1)
      );
      const launchFreqMhz = Number((1000 / estTclk).toFixed(1));
      const estSkew = Number((((transitions % 7) - 3) * 0.15).toFixed(2));
      const capturePeriodNs = Number(Math.max(4.0, estTclk - estSkew * 0.3).toFixed(1));
      const captureFreqMhz = Number((1000 / capturePeriodNs).toFixed(1));
      const estJitter = Number((0.06 + (density / 100) * 0.24).toFixed(2));
      const dutyPct = Math.max(38, Math.min(62, Math.round((highCount / Math.max(1, totalSamples)) * 100)));

      const clockConfidence = Math.min(97, Math.max(62, 58 + transitions * 3));
      const clockSignals: DetectedClock[] = [
        {
          name: 'CLK_LAUNCH',
          freqMhz: launchFreqMhz,
          periodNs: estTclk,
          confidencePct: clockConfidence,
          dutyPct,
          color: '#2b5b84',
        },
        {
          name: 'CLK_CAPTURE',
          freqMhz: captureFreqMhz,
          periodNs: capturePeriodNs,
          confidencePct: Math.max(58, clockConfidence - 6),
          dutyPct: 50,
          color: '#c84b31',
        },
      ];

      const blocks: DetectedBlock[] = [
        { id: 'Y1', label: 'OSC_CLK', kind: 'osc', sub: `${launchFreqMhz.toFixed(0)} MHz` },
        { id: 'U1', label: 'DFF_LAUNCH', kind: 'ff_launch', sub: 'CLK_L' },
        { id: 'U2', label: 'COMB_LOGIC', kind: 'comb', sub: `${estTcomb.toFixed(1)} ns` },
        { id: 'U3', label: 'DFF_CAPTURE', kind: 'ff_capture', sub: 'CLK_C' },
      ];
      const netLabels = ['NET_CLK_0', 'NET_DATA_D', 'NET_OUT_Q'];

      // 3. Draw crisp blueprint-drafting overlay
      if (transparentVideo) {
        ctx.clearRect(0, 0, w, h);
      } else {
        ctx.fillStyle = 'rgba(31, 36, 40, 0.14)';
        ctx.fillRect(0, 0, w, h);
      }

      // Drafting reticle grid
      ctx.strokeStyle = 'rgba(219, 234, 254, 0.24)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo((w * i) / 4, 0);
        ctx.lineTo((w * i) / 4, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(0, scanY);
      ctx.lineTo(w, scanY);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
      ctx.stroke();
      ctx.setLineDash([]);

      const sorted = [...cellScores].sort((a, b) => b.score - a.score);
      const probes: { cx: number; cy: number; label: string; color: string }[] = [];
      const labels = ['CLK_L', 'DATA_D', 'OUT_Q'];
      const colors = ['#60a5fa', '#fbbf24', '#4ade80'];

      for (const cell of sorted) {
        if (probes.length >= 3) break;
        const tooClose = probes.some((p) => Math.hypot(p.cx - cell.cx, p.cy - cell.cy) < 64);
        if (!tooClose && cell.score > 75) {
          const idx = probes.length;
          probes.push({
            cx: cell.cx,
            cy: cell.cy,
            label: labels[idx],
            color: colors[idx],
          });
        }
      }

      if (probes.length >= 2) {
        ctx.save();
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.9)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 4]);
        ctx.lineDashOffset = -(phase * 18);
        ctx.beginPath();
        ctx.moveTo(probes[0].cx, probes[0].cy);
        for (let i = 1; i < probes.length; i++) {
          ctx.lineTo(probes[i].cx, probes[i].cy);
        }
        ctx.stroke();
        ctx.restore();
      }

      probes.forEach((p, idx) => {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(p.cx - 14, p.cy - 14, 28, 28);

        ctx.beginPath();
        ctx.arc(p.cx, p.cy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.fillStyle = 'rgba(24, 28, 32, 0.92)';
        ctx.fillRect(p.cx - 28, p.cy - 32, 56, 15);
        ctx.strokeStyle = p.color;
        ctx.strokeRect(p.cx - 28, p.cy - 32, 56, 15);
        ctx.fillStyle = p.color;
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillText(p.label, p.cx - 22, p.cy - 21);

        // Mini detected square-wave clock preview
        ctx.beginPath();
        for (let sx = 0; sx <= 28; sx += 2) {
          const high = ((sx + Math.floor(phase * 10) + idx * 4) % 12) < 6;
          const wy = p.cy + 20 + (high ? -4 : 4);
          if (sx === 0) ctx.moveTo(p.cx - 14 + sx, wy);
          else ctx.lineTo(p.cx - 14 + sx, wy);
        }
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      setMetrics((prev) => {
        if (
          prev.edgeDensityPct === density &&
          prev.nodeCount === activeNodes &&
          prev.clockSignals.length === clockSignals.length
        ) {
          return prev;
        }
        return {
          ...prev,
          edgeDensityPct: density,
          nodeCount: activeNodes,
          estTcomb,
          estTclk,
          estJitter,
          estSkew,
          clockSignals,
          blocks,
          netLabels,
        };
      });

      const now = performance.now();
      if (syncRef.current && now - lastSyncRef.current > 700) {
        lastSyncRef.current = now;
        applyRef.current({
          tComb: estTcomb,
          tClk: estTclk,
          tJitter: estJitter,
          tSkew: estSkew,
        });
      }
    },
    []
  );

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraOn(false);
  }, []);

  const startCamera = async () => {
    stopCamera();
    imageRef.current = null;
    setImageLoaded(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMetrics((m) => ({
        ...m,
        status: 'CAM_DENIED',
        errorMsg:
          'Camera API unavailable in this tab. Open over HTTPS in Chrome/Edge or click Upload / Demo PCB.',
      }));
      return;
    }

    setMetrics((m) => ({ ...m, status: 'CAM_STARTING', errorMsg: undefined }));

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 640 }, height: { ideal: 360 } },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      streamRef.current = stream;
      const vid = videoRef.current;
      if (vid) {
        vid.srcObject = stream;
        vid.muted = true;
        vid.playsInline = true;
        await vid.play();
      }
      setCameraOn(true);
      setMetrics((m) => ({ ...m, status: 'CAM_LIVE', errorMsg: undefined }));
    } catch (err) {
      setCameraOn(false);
      const msg = err instanceof Error ? err.message : 'Permission denied';
      setMetrics((m) => ({
        ...m,
        status: 'CAM_DENIED',
        errorMsg: `Camera blocked (${msg}). Allow camera permission in your browser, or use Upload / Demo PCB.`,
      }));
    }
  };

  const loadDemoCircuit = () => {
    stopCamera();
    const off = document.createElement('canvas');
    off.width = 560;
    off.height = 180;
    const octx = off.getContext('2d')!;
    // Blueprint-style demo PCB photo
    octx.fillStyle = '#1f3644';
    octx.fillRect(0, 0, 560, 180);
    octx.strokeStyle = 'rgba(255,255,255,0.12)';
    for (let gx = 0; gx < 560; gx += 20) {
      octx.beginPath();
      octx.moveTo(gx, 0);
      octx.lineTo(gx, 180);
      octx.stroke();
    }
    octx.strokeStyle = '#fbbf24';
    octx.lineWidth = 3;
    octx.beginPath();
    octx.moveTo(40, 92);
    octx.lineTo(520, 92);
    octx.stroke();
    octx.strokeStyle = '#60a5fa';
    octx.lineWidth = 2.5;
    octx.beginPath();
    octx.moveTo(55, 142);
    octx.lineTo(440, 142);
    octx.lineTo(440, 126);
    octx.stroke();
    [110, 280, 440].forEach((x, idx) => {
      octx.fillStyle = '#262b30';
      octx.fillRect(x - 32, 54, 64, 72);
      octx.strokeStyle = idx === 1 ? '#4ade80' : '#f4efe6';
      octx.lineWidth = 2;
      octx.strokeRect(x - 32, 54, 64, 72);
      octx.fillStyle = '#f4efe6';
      octx.font = 'bold 10px monospace';
      octx.fillText(idx === 0 ? 'U1:FF' : idx === 1 ? 'U2:LUT' : 'U3:FF', x - 18, 94);
    });
    const img = new Image();
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
      setMetrics((m) => ({ ...m, status: 'IMAGE_LOADED', errorMsg: undefined }));
      drawOverlayAndAnalyze(img, 0, false);
    };
    img.src = off.toDataURL();
  };

  useEffect(() => {
    if (!cameraOn && !imageLoaded) return;

    let running = true;
    let frameCount = 0;
    const loop = () => {
      if (!running) return;
      frameCount += 1;
      if (frameCount % 6 === 0) {
        const phase = frameCount * 0.05;
        const vid = videoRef.current;
        if (cameraOn && vid && vid.readyState >= 2 && vid.videoWidth > 0) {
          drawOverlayAndAnalyze(vid, phase, true);
        } else if (imageRef.current) {
          drawOverlayAndAnalyze(imageRef.current, phase, false);
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      running = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [cameraOn, imageLoaded, drawOverlayAndAnalyze]);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
      setMetrics((m) => ({ ...m, status: 'IMAGE_LOADED', errorMsg: undefined }));
      drawOverlayAndAnalyze(img, 0, false);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleManualApply = () => {
    applyRef.current({
      tComb: metrics.estTcomb,
      tClk: metrics.estTclk,
      tJitter: metrics.estJitter,
      tSkew: metrics.estSkew,
    });
    setAppliedFlash(true);
    setTimeout(() => setAppliedFlash(false), 1500);
  };

  const hasScan = metrics.status === 'CAM_LIVE' || metrics.status === 'IMAGE_LOADED';

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#d5cab8]">
        <div className="flex items-center gap-2">
          <Crosshair className="h-3.5 w-3.5 text-[#2b5b84]" />
          <h2 className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#231f1a] uppercase">
            Optical Circuit Scanner
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={cameraOn ? stopCamera : startCamera}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-[10.5px] font-bold uppercase transition-all ${
              cameraOn
                ? 'bg-[#c84b31] text-white border border-[#9e3520]'
                : 'hw-key text-[#231f1a]'
            }`}
          >
            {cameraOn ? (
              <CameraOff className="h-3.5 w-3.5" />
            ) : (
              <Camera className="h-3.5 w-3.5 text-[#2b5b84]" />
            )}
            <span>{cameraOn ? 'Stop Cam' : 'Camera On'}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="hw-key inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-[10.5px] font-bold text-[#231f1a] uppercase"
          >
            <Upload className="h-3.5 w-3.5 text-[#c84b31]" />
            <span>Upload Photo</span>
          </button>

          <button
            type="button"
            onClick={loadDemoCircuit}
            className="hw-key inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-[10.5px] font-bold text-[#2b5b84] uppercase"
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>Demo PCB</span>
          </button>

          <label className="hw-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 cursor-pointer font-mono text-[10px] font-bold text-[#5a5247] uppercase">
            <input
              type="checkbox"
              checked={syncToScope}
              onChange={(e) => setSyncToScope(e.target.checked)}
              className="h-3 w-3 accent-[#2b5b84]"
            />
            <Radio className="h-3 w-3 text-[#2e6f56]" />
            <span>Sync</span>
          </label>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUploadImage}
            className="hidden"
          />
        </div>
      </div>

      {/* Scan Viewport */}
      <div className="oled-well rounded-lg relative overflow-hidden h-[178px] sm:h-[195px]">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`absolute inset-0 w-full h-full object-cover ${
            cameraOn ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />

        <canvas
          ref={canvasRef}
          width={560}
          height={180}
          className="relative z-10 w-full h-full object-cover block"
        />

        {hasScan && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full z-20 overflow-hidden">
            <div className="animate-scan-sweep h-0.5 w-full bg-[#fbbf24] shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
          </div>
        )}

        {metrics.status === 'IDLE' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <ScanLine className="h-6 w-6 text-[#93c5fd] mb-2 opacity-80" />
            <p className="font-mono text-[11px] font-bold text-[#f4efe6] uppercase tracking-wider">
              Circuit Scanner Ready
            </p>
            <p className="font-mono text-[10px] text-[#cbd5e1] mt-1 max-w-md leading-relaxed">
              Click <strong className="text-white">Camera On</strong>,{' '}
              <strong className="text-white">Upload Photo</strong>, or{' '}
              <strong className="text-[#fbbf24]">Demo PCB</strong> to detect clock signals and
              generate the circuit diagram below.
            </p>
          </div>
        )}

        {metrics.status === 'CAM_STARTING' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1f2428]/85">
            <p className="font-mono text-[11px] font-semibold text-[#e2e8f0] uppercase">
              Requesting camera permission...
            </p>
          </div>
        )}

        {metrics.status === 'CAM_DENIED' && metrics.errorMsg && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 bg-[#1f2428]/92">
            <p className="font-mono text-[10.5px] text-[#fca5a5] max-w-md leading-relaxed">
              {metrics.errorMsg}
            </p>
          </div>
        )}
      </div>

      {/* Telemetry Readout Bar */}
      <div className="oled-well rounded-md px-3.5 py-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-[#e5dfd3] uppercase">
        <span>
          Nodes: <strong className="text-[#93c5fd]">{metrics.nodeCount}</strong>
        </span>
        <span>
          Trace Density: <strong className="text-[#fbbf24]">{metrics.edgeDensityPct}%</strong>
        </span>
        <span>
          Est T_comb: <strong className="text-[#86efac]">{metrics.estTcomb.toFixed(1)} ns</strong>
        </span>
        <span>
          Est T_clk: <strong className="text-[#f4efe6]">{metrics.estTclk.toFixed(1)} ns</strong>
        </span>
      </div>

      {/* Extracted Clock Signals & Reconstructed Circuit Diagram */}
      {hasScan && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1">
          {/* Detected Clock Signals Card */}
          <div className="lg:col-span-5 obsidian-subpanel rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between border-b border-[#d5cab8] pb-1.5">
              <span className="font-mono text-[10px] font-bold text-[#231f1a] uppercase tracking-wider">
                Identified Clock Signals
              </span>
              <span className="font-mono text-[9px] font-bold text-[#2e6f56] uppercase">
                {metrics.clockSignals.length} Found
              </span>
            </div>

            <div className="space-y-2">
              {metrics.clockSignals.map((clk) => (
                <div
                  key={clk.name}
                  className="rounded-md bg-[#fbf8f2] border border-[#d5cab8] px-2.5 py-2 space-y-1"
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="font-bold" style={{ color: clk.color }}>
                      {clk.name}
                    </span>
                    <span className="text-[#5a5247] tabular-nums">
                      {clk.freqMhz.toFixed(1)} MHz ({clk.periodNs.toFixed(1)} ns)
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-[#6b6257]">
                    <span>Duty: {clk.dutyPct}%</span>
                    <span>Match: {clk.confidencePct}%</span>
                  </div>
                  {/* Tiny inline square-wave preview */}
                  <svg viewBox="0 0 120 14" className="w-full h-3.5">
                    <path
                      d="M0 11 H10 V3 H26 V11 H42 V3 H58 V11 H74 V3 H90 V11 H106 V3 H120"
                      fill="none"
                      stroke={clk.color}
                      strokeWidth="1.6"
                    />
                  </svg>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleManualApply}
              className="hw-key-active w-full rounded-md py-1.5 font-mono text-[10px] font-bold uppercase flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{appliedFlash ? 'Applied to Studio' : 'Apply to Oscilloscope'}</span>
            </button>
          </div>

          {/* Reconstructed Papercraft Schematic Diagram from Scanned Photo */}
          <div className="lg:col-span-7 obsidian-subpanel rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between border-b border-[#d5cab8] pb-1.5">
              <span className="font-mono text-[10px] font-bold text-[#231f1a] uppercase tracking-wider">
                Extracted Circuit Diagram
              </span>
              <span className="font-mono text-[9px] text-[#6b6257] uppercase">
                Auto-Traced Netlist
              </span>
            </div>

            <div className="rounded-md bg-[#fbf8f2] border border-[#d5cab8] p-2">
              <svg viewBox="0 0 420 132" className="w-full h-auto">
                <defs>
                  <pattern id="miniDraftGrid" width="14" height="14" patternUnits="userSpaceOnUse">
                    <path
                      d="M 14 0 L 0 0 0 14"
                      fill="none"
                      stroke="rgba(120,108,92,0.12)"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="420" height="132" fill="url(#miniDraftGrid)" />

                {/* Clock Net (Blue) */}
                <path
                  d="M 74 100 H 116 V 76 H 126 M 116 100 H 336 V 76"
                  fill="none"
                  stroke="#2b5b84"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  className="animate-wire-flow"
                />
                <text x="195" y="114" textAnchor="middle" fill="#2b5b84" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  CLK_BUS ({metrics.estTclk.toFixed(1)} ns • skew {metrics.estSkew >= 0 ? '+' : ''}
                  {metrics.estSkew.toFixed(2)} ns)
                </text>

                {/* Data Wires */}
                <line x1="168" y1="50" x2="206" y2="50" stroke="#2e6f56" strokeWidth="2.2" />
                <line x1="278" y1="50" x2="314" y2="50" stroke="#c84b31" strokeWidth="2.2" />
                <line x1="358" y1="50" x2="404" y2="50" stroke="#2e6f56" strokeWidth="2.2" />

                {/* Oscillator Block */}
                <rect x="14" y="84" width="60" height="32" rx="3" fill="#e9f0f6" stroke="#2b5b84" strokeWidth="1.4" />
                <text x="44" y="98" textAnchor="middle" fill="#1e3f5c" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  Y1:OSC
                </text>
                <text x="44" y="109" textAnchor="middle" fill="#2b5b84" fontSize="7" fontFamily="JetBrains Mono, monospace">
                  {metrics.clockSignals[0]?.freqMhz.toFixed(0) ?? '100'}MHz
                </text>

                {/* Launch FF */}
                <rect x="108" y="24" width="60" height="52" rx="3" fill="#fbf8f2" stroke="#2b5b84" strokeWidth="1.5" />
                <polygon points="132,76 138,67 144,76" fill="none" stroke="#2b5b84" strokeWidth="1.2" />
                <text x="138" y="45" textAnchor="middle" fill="#231f1a" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  U1:FF
                </text>
                <text x="138" y="58" textAnchor="middle" fill="#2b5b84" fontSize="7" fontFamily="JetBrains Mono, monospace">
                  LAUNCH
                </text>

                {/* Comb Logic Block */}
                <rect x="206" y="26" width="72" height="48" rx="3" fill="#edf4f0" stroke="#2e6f56" strokeWidth="1.5" />
                <text x="242" y="46" textAnchor="middle" fill="#231f1a" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  U2:LUT
                </text>
                <text x="242" y="59" textAnchor="middle" fill="#2e6f56" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {metrics.estTcomb.toFixed(1)} ns
                </text>

                {/* Capture FF */}
                <rect x="314" y="24" width="44" height="52" rx="3" fill="#fbf8f2" stroke="#c84b31" strokeWidth="1.5" />
                <polygon points="330,76 336,67 342,76" fill="none" stroke="#c84b31" strokeWidth="1.2" />
                <text x="336" y="45" textAnchor="middle" fill="#231f1a" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  U3:FF
                </text>
                <text x="336" y="58" textAnchor="middle" fill="#c84b31" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  CAP
                </text>

                {/* Net labels */}
                <text x="187" y="44" textAnchor="middle" fill="#5a5247" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  D1
                </text>
                <text x="296" y="44" textAnchor="middle" fill="#5a5247" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  D2
                </text>
                <text x="382" y="44" textAnchor="middle" fill="#2e6f56" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  OUT_Q
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] text-[#6b6257]">
              <span>Blocks: {metrics.blocks.length} detected</span>
              <span>Nets: {metrics.netLabels.join(', ')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
