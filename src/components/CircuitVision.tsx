import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Crosshair, Radio, Upload } from 'lucide-react';
import { TimingParams } from '../types/timing';

interface CircuitVisionProps {
  onApplyDetectedSignals: (patch: Partial<TimingParams>) => void;
}

interface ProbeMetrics {
  edgeDensityPct: number;
  nodeCount: number;
  estTcomb: number;
  estTclk: number;
  estJitter: number;
  status: 'IDLE' | 'CAM_LIVE' | 'IMAGE_LOADED' | 'CAM_DENIED';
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

  const [cameraOn, setCameraOn] = useState(false);
  const [syncToScope, setSyncToScope] = useState(true);
  const [metrics, setMetrics] = useState<ProbeMetrics>({
    edgeDensityPct: 0,
    nodeCount: 0,
    estTcomb: 4.2,
    estTclk: 10.0,
    estJitter: 0.15,
    status: 'IDLE',
  });

  const analyzeAndDrawFrame = useCallback(
    (source: HTMLVideoElement | HTMLImageElement, phase: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.drawImage(source, 0, 0, w, h);

      const frame = ctx.getImageData(0, 0, w, h);
      const data = frame.data;

      // Sample 16x10 grid cells for edge energy (circuit traces & components)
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
              if (grad > 36) energy += grad;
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

      // Darken slightly for crisp instrumentation probe overlay
      ctx.fillStyle = 'rgba(4, 7, 6, 0.28)';
      ctx.fillRect(0, 0, w, h);

      // Draw subtle reticle grid
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.14)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo((w * i) / 4, 0);
        ctx.lineTo((w * i) / 4, h);
        ctx.stroke();
      }

      // Pick top 3 distinct high-activity circuit regions as live probes
      const sorted = [...cellScores].sort((a, b) => b.score - a.score);
      const probes: { cx: number; cy: number; label: string; color: string }[] = [];
      const labels = ['TP1: CLK_L', 'TP2: DATA_D', 'TP3: OUT_Q'];
      const colors = ['#2dd4bf', '#f59e0b', '#4ade80'];

      for (const cell of sorted) {
        if (probes.length >= 3) break;
        const tooClose = probes.some(
          (p) => Math.hypot(p.cx - cell.cx, p.cy - cell.cy) < 55
        );
        if (!tooClose && cell.score > 120) {
          const idx = probes.length;
          probes.push({
            cx: cell.cx,
            cy: cell.cy,
            label: labels[idx],
            color: colors[idx],
          });
        }
      }

      // Draw connecting signal traces between detected probes
      if (probes.length >= 2) {
        ctx.save();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.75)';
        ctx.lineWidth = 1.5;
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

      // Draw probe crosshairs & live mini-waveforms on each detected circuit node
      probes.forEach((p, idx) => {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(p.cx - 14, p.cy - 14, 28, 28);

        ctx.beginPath();
        ctx.arc(p.cx, p.cy, 3, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Probe label tag
        ctx.fillStyle = 'rgba(7, 10, 9, 0.88)';
        ctx.fillRect(p.cx - 32, p.cy - 32, 68, 15);
        ctx.strokeStyle = p.color;
        ctx.strokeRect(p.cx - 32, p.cy - 32, 68, 15);
        ctx.fillStyle = p.color;
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillText(p.label, p.cx - 28, p.cy - 21);

        // Mini live signal wave next to probe
        ctx.beginPath();
        for (let sx = 0; sx <= 28; sx += 2) {
          const high = ((sx + Math.floor(phase * 10) + idx * 4) % 12) < 6;
          const wy = p.cy + 20 + (high ? -4 : 4);
          if (sx === 0) ctx.moveTo(p.cx - 14 + sx, wy);
          else ctx.lineTo(p.cx - 14 + sx, wy);
        }
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      const activeNodes = cellScores.filter((c) => c.score > 450).length;
      const density = Math.min(98, Math.round((totalEdgeEnergy / 120000) * 100));
      const estTcomb = Number((1.2 + (density / 100) * 8.4).toFixed(1));
      const estTclk = Number(Math.max(4.0, estTcomb + 2.4).toFixed(1));
      const estJitter = Number((0.06 + (density / 100) * 0.28).toFixed(2));

      setMetrics((prev) => ({
        ...prev,
        edgeDensityPct: density,
        nodeCount: activeNodes,
        estTcomb,
        estTclk,
        estJitter,
      }));

      // Throttle syncing to the main STA oscilloscope every ~450ms
      const now = performance.now();
      if (syncToScope && now - lastSyncRef.current > 450) {
        lastSyncRef.current = now;
        onApplyDetectedSignals({
          tComb: estTcomb,
          tClk: estTclk,
          tJitter: estJitter,
        });
      }
    },
    [onApplyDetectedSignals, syncToScope]
  );

  const stopCamera = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
  }, []);

  const startCamera = async () => {
    stopCamera();
    imageRef.current = null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 360 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraOn(true);
      setMetrics((m) => ({ ...m, status: 'CAM_LIVE', errorMsg: undefined }));
    } catch (err) {
      setCameraOn(false);
      setMetrics((m) => ({
        ...m,
        status: 'CAM_DENIED',
        errorMsg:
          err instanceof Error
            ? `Camera unavailable (${err.message}). Use Upload Circuit Image instead.`
            : 'Camera unavailable. Use Upload Circuit Image instead.',
      }));
    }
  };

  useEffect(() => {
    if (!cameraOn && !imageRef.current) return;

    let running = true;
    let frameCount = 0;
    const loop = () => {
      if (!running) return;
      frameCount += 1;
      if (frameCount % 4 === 0) {
        const phase = frameCount * 0.05;
        if (cameraOn && videoRef.current && videoRef.current.readyState >= 2) {
          analyzeAndDrawFrame(videoRef.current, phase);
        } else if (imageRef.current) {
          analyzeAndDrawFrame(imageRef.current, phase);
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      running = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [cameraOn, analyzeAndDrawFrame]);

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
      setMetrics((m) => ({ ...m, status: 'IMAGE_LOADED', errorMsg: undefined }));
      analyzeAndDrawFrame(img, 0);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="obsidian-glass rounded-md p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#c5c1b7]">
        <div className="flex items-center gap-2">
          <Crosshair className="h-3.5 w-3.5 text-orange-600" />
          <h2 className="font-mono text-[11px] font-bold tracking-[0.12em] text-zinc-800 uppercase">
            Optical Circuit Probe (Camera / Image)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={cameraOn ? stopCamera : startCamera}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase ${
              cameraOn
                ? 'bg-orange-600 text-white border border-orange-700 shadow-inner'
                : 'hw-key text-zinc-800'
            }`}
          >
            {cameraOn ? <CameraOff className="h-3.5 w-3.5" /> : <Camera className="h-3.5 w-3.5" />}
            <span>{cameraOn ? 'STOP CAM' : 'CAMERA ON'}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="hw-key inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-zinc-800 uppercase"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>UPLOAD CIRCUIT</span>
          </button>

          <label className="hw-key inline-flex items-center gap-1.5 rounded px-2 py-1 cursor-pointer font-mono text-[10px] font-bold text-zinc-700 uppercase">
            <input
              type="checkbox"
              checked={syncToScope}
              onChange={(e) => setSyncToScope(e.target.checked)}
              className="h-3 w-3 accent-orange-600"
            />
            <Radio className="h-3 w-3 text-teal-700" />
            <span>SYNC SCOPE</span>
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

      <video ref={videoRef} playsInline muted className="hidden" />

      {/* Optical Viewport */}
      <div className="oled-well rounded relative overflow-hidden">
        <canvas
          ref={canvasRef}
          width={560}
          height={180}
          className="w-full h-[160px] object-cover block"
        />

        {metrics.status === 'IDLE' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <p className="font-mono text-[11px] font-semibold text-teal-400 uppercase tracking-wider">
              OPTICAL PROBE STANDBY
            </p>
            <p className="font-mono text-[10px] text-zinc-400 mt-1 max-w-md">
              Turn on <strong className="text-zinc-200">CAMERA ON</strong> and show a PCB,
              breadboard, or hand-drawn logic circuit — or click{' '}
              <strong className="text-zinc-200">UPLOAD CIRCUIT</strong> to extract live probe
              signals onto the oscilloscope.
            </p>
          </div>
        )}

        {metrics.status === 'CAM_DENIED' && metrics.errorMsg && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/80">
            <p className="font-mono text-[10.5px] text-rose-400">{metrics.errorMsg}</p>
          </div>
        )}
      </div>

      {/* Live Extracted Signal Telemetry */}
      <div className="oled-well rounded px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-zinc-300 uppercase">
        <span>
          NODES: <strong className="text-teal-400">{metrics.nodeCount}</strong>
        </span>
        <span>
          TRACE DENSITY: <strong className="text-amber-400">{metrics.edgeDensityPct}%</strong>
        </span>
        <span>
          EST T_COMB: <strong className="text-emerald-400">{metrics.estTcomb.toFixed(1)} ns</strong>
        </span>
        <span>
          EST T_CLK: <strong className="text-teal-300">{metrics.estTclk.toFixed(1)} ns</strong>
        </span>
      </div>
    </div>
  );
};
