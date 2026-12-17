import React, { useEffect, useRef } from 'react';
import type { ThemeName } from '../types/portfolio';

interface AmbientHeroCanvasProps {
  theme: ThemeName;
}

/**
 * Lightweight ambient silk-ribbon and soft bokeh canvas behind the hero.
 * Uses soft opacity and gentle cursor parallax, respecting reduced motion.
 */
export const AmbientHeroCanvas: React.FC<AmbientHeroCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio, 2));
    let height = (canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio, 2));

    const pointer = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45 };

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = e.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let frameId = 0;
    let time = 0;

    const renderFrame = () => {
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(renderFrame);
        time += 0.008;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const glow1Color = isDark ? 'rgba(223, 180, 107, 0.10)' : 'rgba(154, 107, 47, 0.08)';
      const glow2Color = isDark ? 'rgba(244, 242, 237, 0.05)' : 'rgba(22, 22, 20, 0.04)';
      const ribbonStroke = isDark ? 'rgba(223, 180, 107, 0.12)' : 'rgba(154, 107, 47, 0.11)';

      // Soft ambient gradient orbs drifting smoothly
      const cx1 = width * (0.28 + Math.sin(time * 0.7) * 0.06 + (pointer.x - 0.5) * 0.08);
      const cy1 = height * (0.35 + Math.cos(time * 0.6) * 0.06 + (pointer.y - 0.5) * 0.08);
      const r1 = Math.max(width, height) * 0.42;
      const g1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, r1);
      g1.addColorStop(0, glow1Color);
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const cx2 = width * (0.76 + Math.cos(time * 0.5) * 0.05 - (pointer.x - 0.5) * 0.06);
      const cy2 = height * (0.58 + Math.sin(time * 0.55) * 0.05 - (pointer.y - 0.5) * 0.06);
      const r2 = Math.max(width, height) * 0.36;
      const g2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, r2);
      g2.addColorStop(0, glow2Color);
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Minimal flowing silk contour lines
      ctx.lineWidth = Math.max(1, width * 0.0007);
      ctx.strokeStyle = ribbonStroke;
      const lineCount = 5;
      for (let i = 0; i < lineCount; i++) {
        ctx.beginPath();
        const baseY = height * (0.28 + i * 0.11);
        for (let x = 0; x <= width; x += Math.max(24, width / 40)) {
          const normX = x / width;
          const wave =
            Math.sin(normX * 3.2 + time + i * 0.65) * (height * 0.045) +
            Math.cos(normX * 1.8 - time * 0.7 + i) * (height * 0.025) +
            (pointer.y - 0.5) * 35 * Math.sin(normX * Math.PI);
          if (x === 0) ctx.moveTo(x, baseY + wave);
          else ctx.lineTo(x, baseY + wave);
        }
        ctx.stroke();
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
