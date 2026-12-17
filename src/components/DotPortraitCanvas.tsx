import React, { useEffect, useRef } from 'react';
import type { ThemeName } from '../types/portfolio';

interface DotPortraitCanvasProps {
  imageSrc: string;
  theme: ThemeName;
}

interface DotParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  isAccent: boolean;
  phase: number;
}

/**
 * Interactive halftone particle-dot portrait sampled directly from the studio portrait.
 * Dots breathe gently and disperse smoothly around the pointer cursor.
 */
export const DotPortraitCanvas: React.FC<DotPortraitCanvasProps> = ({ imageSrc, theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let frameId = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999, active: false };

    let dots: DotParticle[] = [];
    let viewW = 0;
    let viewH = 0;
    let dpr = 1;
    let loadedImg: HTMLImageElement | null = null;

    const buildParticles = () => {
      if (!canvas || !loadedImg) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = canvas.clientWidth;
      viewH = canvas.clientHeight;
      if (viewW === 0 || viewH === 0) return;

      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);

      // Sample image into an offscreen grid preserving aspect ratio
      const gridStep = viewW < 420 ? 6 : 6.5;
      const cols = Math.floor(viewW / gridStep);
      const rows = Math.floor(viewH / gridStep);

      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      const imgAspect = loadedImg.naturalWidth / Math.max(loadedImg.naturalHeight, 1);
      const boxAspect = cols / Math.max(rows, 1);
      let drawW = cols;
      let drawH = rows;
      let offsetX = 0;
      let offsetY = 0;

      if (boxAspect > imgAspect) {
        drawW = rows * imgAspect;
        offsetX = (cols - drawW) / 2;
      } else {
        drawH = cols / imgAspect;
        offsetY = (rows - drawH) * 0.15;
      }

      octx.fillStyle = '#e5e5e5';
      octx.fillRect(0, 0, cols, rows);
      octx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);

      const data = octx.getImageData(0, 0, cols, rows).data;
      const nextDots: DotParticle[] = [];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = (row * cols + col) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          // Exclude the clean light gray studio backdrop (keep subject silhouette + features)
          if (lum > 0.81) continue;

          // Map darker/feature areas and face tones into crisp dot weights
          const isWarmTone = r - b > 18 && lum > 0.32 && lum < 0.78;
          const darkness = 1 - lum;
          const baseRadius = isWarmTone
            ? Math.max(1.05, (0.85 - lum) * 3.1)
            : Math.max(0.9, darkness * 2.45);

          // Softly vignette bottom edge so portrait blends naturally into the canvas
          const bottomFade = row > rows * 0.86 ? 1 - (row - rows * 0.86) / (rows * 0.14) : 1;
          if (bottomFade <= 0.08) continue;

          const hx = (col + 0.5) * gridStep;
          const hy = (row + 0.5) * gridStep;

          nextDots.push({
            homeX: hx,
            homeY: hy,
            x: hx + (Math.random() - 0.5) * 14,
            y: hy + (Math.random() - 0.5) * 14,
            vx: 0,
            vy: 0,
            r: Math.min(2.6, baseRadius) * Math.min(1, bottomFade + 0.2),
            alpha: Math.min(0.95, (0.35 + darkness * 0.7) * bottomFade),
            isAccent: isWarmTone && Math.random() < 0.16,
            phase: (col * 0.27 + row * 0.19) % (Math.PI * 2)
          });
        }
      }

      dots = nextDots;
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      loadedImg = img;
      buildParticles();
    };
    img.src = imageSrc;

    const handleResize = () => buildParticles();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= -40 &&
        pointer.x <= rect.width + 40 &&
        pointer.y >= -40 &&
        pointer.y <= rect.height + 40;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave);

    let time = 0;
    const render = () => {
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(render);
        time += 0.02;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);

      const isLight = theme === 'light';
      const primaryRgb = isLight ? '12, 12, 13' : '236, 233, 227';
      const accentRgb = isLight ? '232, 93, 0' : '255, 115, 15';
      const influenceRadius = 78;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!prefersReducedMotion) {
          const driftX = Math.sin(time + d.phase) * 0.45;
          const driftY = Math.cos(time * 0.8 + d.phase) * 0.45;
          const targetX = d.homeX + driftX;
          const targetY = d.homeY + driftY;

          if (pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.1 && distSq < influenceRadius * influenceRadius) {
              const dist = Math.sqrt(distSq);
              const force = ((influenceRadius - dist) / influenceRadius) * 3.4;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
            }
          }

          d.vx += (targetX - d.x) * 0.095;
          d.vy += (targetY - d.y) * 0.095;
          d.vx *= 0.82;
          d.vy *= 0.82;
          d.x += d.vx;
          d.y += d.vy;
        } else {
          d.x = d.homeX;
          d.y = d.homeY;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.isAccent
          ? `rgba(${accentRgb}, ${Math.min(0.9, d.alpha + 0.1)})`
          : `rgba(${primaryRgb}, ${d.alpha})`;
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [imageSrc, theme]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block cursor-crosshair"
      aria-label="Interactive dot-matrix portrait of Fathima Roshini Siyad"
    />
  );
};
