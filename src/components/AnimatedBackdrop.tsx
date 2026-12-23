import React, { useEffect, useRef } from 'react';

/**
 * Smooth 60fps Canvas pastel peach bokeh & flowing silk ribbon background.
 */
export const AnimatedBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const orbs = [
      { x: 0.16, y: 0.2, r: 240, vx: 0.00018, vy: 0.00012, color: 'rgba(255, 178, 146, 0.42)' },
      { x: 0.82, y: 0.28, r: 280, vx: -0.00015, vy: 0.00014, color: 'rgba(255, 198, 176, 0.45)' },
      { x: 0.48, y: 0.78, r: 260, vx: 0.00014, vy: -0.00016, color: 'rgba(253, 164, 175, 0.32)' },
      { x: 0.78, y: 0.82, r: 210, vx: -0.00012, vy: -0.00011, color: 'rgba(254, 215, 170, 0.42)' },
    ];

    let t = 0;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      t += 0.008;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Soft drifting peach bokeh orbs
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < 0.05 || orb.x > 0.95) orb.vx *= -1;
        if (orb.y < 0.05 || orb.y > 0.95) orb.vy *= -1;

        const cx = orb.x * w;
        const cy = orb.y * h;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(255, 230, 217, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gentle flowing silk wave ribbons
      for (let r = 0; r < 2; r++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const y =
            h * (0.38 + r * 0.28) +
            Math.sin(x * 0.0035 + t + r * 1.4) * 38 +
            Math.cos(x * 0.0018 - t * 0.7) * 22;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r === 0 ? 'rgba(255, 255, 255, 0.45)' : 'rgba(251, 146, 60, 0.16)';
        ctx.lineWidth = 2;
        ctx.stroke();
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
