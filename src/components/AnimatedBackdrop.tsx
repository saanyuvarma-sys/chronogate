import React, { useEffect, useRef } from 'react';

/**
 * Subtle architectural papercraft backdrop with drifting cut-paper
 * geometric silhouettes and soft drafting shadows.
 */
export const AnimatedBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pieces = [
      { x: 0.08, y: 0.16, size: 58, rot: 0.3, vr: 0.0005, vy: 0.00004, kind: 'tri', color: '#ebe3d5' },
      { x: 0.91, y: 0.22, size: 68, rot: -0.25, vr: -0.0004, vy: -0.00003, kind: 'square', color: '#e6dfd1' },
      { x: 0.14, y: 0.78, size: 52, rot: 0.5, vr: 0.00045, vy: -0.00004, kind: 'diamond', color: '#dfe8ef' },
      { x: 0.86, y: 0.76, size: 64, rot: 0.15, vr: -0.00035, vy: 0.000035, kind: 'tri', color: '#efe2d8' },
      { x: 0.5, y: 0.08, size: 42, rot: 0.4, vr: 0.0003, vy: 0.00002, kind: 'diamond', color: '#e1ebe4' },
    ];

    const draw = () => {
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const p of pieces) {
        if (!prefersReducedMotion) {
          p.rot += p.vr;
          p.y += p.vy;
          if (p.y < 0.04 || p.y > 0.94) p.vy *= -1;
        }

        const cx = p.x * w;
        const cy = p.y * h;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(p.rot);

        ctx.shadowColor = 'rgba(58, 46, 34, 0.08)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 6;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = 'rgba(185, 172, 151, 0.45)';
        ctx.lineWidth = 1;

        ctx.beginPath();
        if (p.kind === 'tri') {
          ctx.moveTo(0, -p.size * 0.65);
          ctx.lineTo(p.size * 0.62, p.size * 0.48);
          ctx.lineTo(-p.size * 0.62, p.size * 0.48);
          ctx.closePath();
        } else if (p.kind === 'diamond') {
          ctx.moveTo(0, -p.size * 0.65);
          ctx.lineTo(p.size * 0.48, 0);
          ctx.lineTo(0, p.size * 0.65);
          ctx.lineTo(-p.size * 0.48, 0);
          ctx.closePath();
        } else {
          ctx.rect(-p.size * 0.42, -p.size * 0.42, p.size * 0.84, p.size * 0.84);
        }
        ctx.fill();
        ctx.stroke();

        // Subtle origami fold crease
        ctx.shadowColor = 'transparent';
        ctx.beginPath();
        if (p.kind === 'tri') {
          ctx.moveTo(0, -p.size * 0.65);
          ctx.lineTo(0, p.size * 0.48);
        } else {
          ctx.moveTo(-p.size * 0.42, -p.size * 0.42);
          ctx.lineTo(p.size * 0.42, p.size * 0.42);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 w-full h-full"
    />
  );
};
