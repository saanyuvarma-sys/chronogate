import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Cpu, Crosshair, Radio, Upload } from 'lucide-react';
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

  // Store latest callbacks/flags in refs so the rAF loop NEVER restarts on parent re-renders
  const applyRef = useRef(onApplyDetectedSignals);
  const syncRef = useRef(true);

  const [cameraOn, setCameraOn] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [syncToScope, setSyncToScope] = useState(true);
  const [metrics, setMetrics] = useState<ProbeMetrics>({
    edgeDensityPct: 0,
    nodeCount: 0,
    estTcomb: 4.2,
    estTclk: 10.0,
    estJitter: 0.15,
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

      // Sample source into an offscreen readback pass
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(source, 0, 0, w, h);

      let frame: ImageData;
      try {
        frame = ctx.getImageData(0, 0, w, h);
      } catch {
        return;
      }
      const data = frame.data;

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

      // If showing a live <video> underneath, clear canvas so native video stays 60fps crisp
      if (transparentVideo) {
        ctx.clearRect(0, 0, w, h);
      } else {
        ctx.fillStyle = 'rgba(26, 18, 42, 0.18)';
        ctx.fillRect(0, 0, w, h);
      }

      // Subtle violet reticle lines
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.25)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo((w * i) / 4, 0);
        ctx.lineTo((w * i) / 4, h);
        ctx.stroke();
      }

      const sorted = [...cellScores].sort((a, b) => b.score - a.score);
      const probes: { cx: number; cy: number; label: string; color: string }[] = [];
      const labels = ['TP1: CLK_L', 'TP2: DATA_D', 'TP3: OUT_Q'];
      const colors = ['#c084fc', '#f472b6', '#34d399'];

      for (const cell of sorted) {
        if (probes.length >= 3) break;
        const tooClose = probes.some((p) => Math.hypot(p.cx - cell.cx, p.cy - cell.cy) < 58);
        if (!tooClose && cell.score > 80) {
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
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.9)';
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
        ctx.arc(p.cx, p.cy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.fillStyle = 'rgba(28, 18, 46, 0.9)';
        ctx.fillRect(p.cx - 34, p.cy - 32, 72, 15);
        ctx.strokeStyle = p.color;
        ctx.strokeRect(p.cx - 34, p.cy - 32, 72, 15);
        ctx.fillStyle = p.color;
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillText(p.label, p.cx - 30, p.cy - 21);

        ctx.beginPath();
        for (let sx = 0; sx <= 28; sx += 2) {
          const high = ((sx + Math.floor(phase * 10) + idx * 4) % 12) < 6;
          const wy = p.cy + 20 + (high ? -4 : 4);
          if (sx === 0) ctx.moveTo(p.cx - 14 + sx, wy);
          else ctx.lineTo(p.cx - 14 + sx, wy);
        }
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      const activeNodes = cellScores.filter((c) => c.score > 380).length;
      const density = Math.min(98, Math.round((totalEdgeEnergy / 110000) * 100));
      const estTcomb = Number((1.2 + (density / 100) * 8.4).toFixed(1));
      const estTclk = Number(Math.max(4.0, estTcomb + 2.4).toFixed(1));
      const estJitter = Number((0.06 + (density / 100) * 0.28).toFixed(2));

      setMetrics((prev) => {
        if (prev.edgeDensityPct === density && prev.nodeCount === activeNodes) return prev;
        return {
          ...prev,
          edgeDensityPct: density,
          nodeCount: activeNodes,
          estTcomb,
          estTclk,
          estJitter,
        };
      });

      const now = performance.now();
      if (syncRef.current && now - lastSyncRef.current > 650) {
        lastSyncRef.current = now;
        applyRef.current({
          tComb: estTcomb,
          tClk: estTclk,
          tJitter: estJitter,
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
          'Camera API unavailable in this tab. Open this link in Chrome/Edge (HTTPS) or click Upload / Demo PCB.',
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
        errorMsg: `Camera blocked (${msg}). Allow camera permission in your browser address bar, or use Upload / Demo PCB.`,
      }));
    }
  };

  const loadDemoCircuit = () => {
    stopCamera();
    const off = document.createElement('canvas');
    off.width = 560;
    off.height = 180;
    const octx = off.getContext('2d')!;
    octx.fillStyle = '#221833';
    octx.fillRect(0, 0, 560, 180);
    octx.strokeStyle = '#c084fc';
    octx.lineWidth = 3;
    octx.beginPath();
    octx.moveTo(40, 90);
    octx.lineTo(520, 90);
    octx.stroke();
    [110, 280, 440].forEach((x) => {
      octx.fillStyle = '#31234a';
      octx.fillRect(x - 32, 52, 64, 76);
      octx.strokeStyle = '#f9a8d4';
      octx.strokeRect(x - 32, 52, 64, 76);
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

  // Stable animation loop — never restarts when parent App re-renders!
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

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-purple-200/70">
        <div className="flex items-center gap-2">
          <Crosshair className="h-3.5 w-3.5 text-purple-600" />
          <h2 className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#2d1f47] uppercase">
            Optical Circuit Probe
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={cameraOn ? stopCamera : startCamera}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase transition-all ${
              cameraOn ? 'bg-pink-500 text-white shadow-md' : 'hw-key text-[#2d1f47]'
            }`}
          >
            {cameraOn ? (
              <CameraOff className="h-3.5 w-3.5" />
            ) : (
              <Camera className="h-3.5 w-3.5 text-purple-600" />
            )}
            <span>{cameraOn ? 'Stop Cam' : 'Camera On'}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="hw-key inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-[#2d1f47] uppercase"
          >
            <Upload className="h-3.5 w-3.5 text-pink-500" />
            <span>Upload</span>
          </button>

          <button
            type="button"
            onClick={loadDemoCircuit}
            className="hw-key inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-purple-700 uppercase"
          >
            <Cpu className="h-3.5 w-3.5 text-purple-500" />
            <span>Demo PCB</span>
          </button>

          <label className="hw-key inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 cursor-pointer font-mono text-[10px] font-bold text-[#4a3569] uppercase">
            <input
              type="checkbox"
              checked={syncToScope}
              onChange={(e) => setSyncToScope(e.target.checked)}
              className="h-3 w-3 accent-purple-600"
            />
            <Radio className="h-3 w-3 text-emerald-500" />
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

      {/* Live Video Layer + Transparent Probe Overlay Canvas */}
      <div className="oled-well rounded-xl relative overflow-hidden h-[190px] sm:h-[210px]">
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

        {metrics.status === 'IDLE' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <p className="font-mono text-[11px] font-semibold text-purple-200 uppercase tracking-wider">
              Optical Probe Standby
            </p>
            <p className="font-mono text-[10px] text-purple-100/75 mt-1 max-w-md">
              Click <strong className="text-white">Camera On</strong> and hold up a circuit,{' '}
              <strong className="text-white">Upload</strong> a photo, or click{' '}
              <strong className="text-pink-300">Demo PCB</strong> to extract live signals.
            </p>
          </div>
        )}

        {metrics.status === 'CAM_STARTING' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1e1430]/80">
            <p className="font-mono text-[11px] font-semibold text-purple-200 uppercase">
              Requesting camera permission...
            </p>
          </div>
        )}

        {metrics.status === 'CAM_DENIED' && metrics.errorMsg && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 bg-[#1e1430]/92">
            <p className="font-mono text-[10.5px] text-pink-300 max-w-md leading-relaxed">
              {metrics.errorMsg}
            </p>
          </div>
        )}
      </div>

      <div className="oled-well rounded-full px-3.5 py-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-purple-100 uppercase">
        <span>
          Nodes: <strong className="text-purple-300">{metrics.nodeCount}</strong>
        </span>
        <span>
          Trace Density: <strong className="text-pink-300">{metrics.edgeDensityPct}%</strong>
        </span>
        <span>
          Est T_comb: <strong className="text-emerald-300">{metrics.estTcomb.toFixed(1)} ns</strong>
        </span>
        <span>
          Est T_clk: <strong className="text-violet-200">{metrics.estTclk.toFixed(1)} ns</strong>
        </span>
      </div>
    </div>
  );
};
