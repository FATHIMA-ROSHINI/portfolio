import React, { useEffect, useRef } from 'react';
import type { ThemeName } from '../types/portfolio';

interface DotPortraitCanvasProps {
  imageSrc: string;
  theme: ThemeName;
  onInteract?: () => void;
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

interface TrailPoint {
  x: number;
  y: number;
  life: number;
  radius: number;
}

/**
 * Interactive dot-matrix cover over the studio portrait.
 * Moving the cursor parts the dots and softly erases the veil to reveal the photo beneath.
 */
export const DotPortraitCanvas: React.FC<DotPortraitCanvasProps> = ({
  imageSrc,
  theme,
  onInteract
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let frameId = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999, smoothX: -9999, smoothY: -9999, active: false, strength: 0 };
    const trail: TrailPoint[] = [];

    let dots: DotParticle[] = [];
    let viewW = 0;
    let viewH = 0;
    let dpr = 1;
    let loadedImg: HTMLImageElement | null = null;
    let lastTrailTime = 0;

    const buildParticles = () => {
      if (!canvas || !loadedImg) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = canvas.clientWidth;
      viewH = canvas.clientHeight;
      if (viewW === 0 || viewH === 0) return;

      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);

      const gridStep = viewW < 420 ? 6 : 6.5;
      const cols = Math.floor(viewW / gridStep);
      const rows = Math.floor(viewH / gridStep);

      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      // Match CSS object-cover object-top framing of the underlying <img>
      const imgAspect = loadedImg.naturalWidth / Math.max(loadedImg.naturalHeight, 1);
      const boxAspect = cols / Math.max(rows, 1);
      let drawW = cols;
      let drawH = rows;
      let offsetX = 0;
      const offsetY = 0;

      if (boxAspect > imgAspect) {
        drawW = cols;
        drawH = cols / imgAspect;
      } else {
        drawH = rows;
        drawW = rows * imgAspect;
        offsetX = (cols - drawW) / 2;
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
          if (lum > 0.81) continue;

          const isWarmTone = r - b > 18 && lum > 0.32 && lum < 0.78;
          const darkness = 1 - lum;
          const baseRadius = isWarmTone
            ? Math.max(1.05, (0.85 - lum) * 3.0)
            : Math.max(0.95, darkness * 2.45);

          const bottomFade = row > rows * 0.9 ? 1 - (row - rows * 0.9) / (rows * 0.1) : 1;
          if (bottomFade <= 0.08) continue;

          const hx = (col + 0.5) * gridStep;
          const hy = (row + 0.5) * gridStep;

          nextDots.push({
            homeX: hx,
            homeY: hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            r: Math.min(2.6, baseRadius) * Math.min(1, bottomFade + 0.2),
            alpha: Math.min(0.96, (0.38 + darkness * 0.68) * bottomFade),
            isAccent: isWarmTone && Math.random() < 0.14,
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

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const inside = x >= -20 && x <= rect.width + 20 && y >= -20 && y <= rect.height + 20;
      if (inside) {
        if (!pointer.active) {
          pointer.smoothX = x;
          pointer.smoothY = y;
          onInteract?.();
        }
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;

        const now = performance.now();
        if (now - lastTrailTime > 26) {
          trail.push({ x, y, life: 1, radius: Math.min(125, viewW * 0.28) });
          if (trail.length > 36) trail.shift();
          lastTrailTime = now;
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handlePointerDown = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerdown', handlePointerDown, { passive: true });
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
      const veilBg = isLight ? '#f3f3f0' : '#0b0b0c';
      const primaryRgb = isLight ? '12, 12, 13' : '236, 233, 227';
      const accentRgb = isLight ? '232, 93, 0' : '255, 115, 15';

      // 1. Paint solid veil over the underlying photograph
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = veilBg;
      ctx.fillRect(0, 0, viewW, viewH);

      // Update smoothed cursor + fading reveal trail
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.14;
      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.24;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.24;
      }

      for (let t = trail.length - 1; t >= 0; t--) {
        trail[t].life -= 0.0085;
        if (trail[t].life <= 0) trail.splice(t, 1);
      }

      const mainRadius = Math.min(135, Math.max(92, viewW * 0.31));

      // 2. Softly erase the veil around the cursor & recent path to reveal the photo underneath
      ctx.globalCompositeOperation = 'destination-out';

      for (let t = 0; t < trail.length; t++) {
        const pt = trail[t];
        const r = pt.radius * (0.55 + pt.life * 0.45);
        const grad = ctx.createRadialGradient(pt.x, pt.y, r * 0.15, pt.x, pt.y, r);
        grad.addColorStop(0, `rgba(0, 0, 0, ${Math.min(0.95, pt.life * 1.15)})`);
        grad.addColorStop(0.55, `rgba(0, 0, 0, ${pt.life * 0.65})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointer.strength > 0.02) {
        const r = mainRadius * pointer.strength;
        const grad = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          r * 0.2,
          pointer.smoothX,
          pointer.smoothY,
          r
        );
        grad.addColorStop(0, `rgba(0, 0, 0, ${Math.min(1, pointer.strength * 1.1)})`);
        grad.addColorStop(0.6, `rgba(0, 0, 0, ${pointer.strength * 0.78})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Draw interactive dots on top of remaining veil, dispersing & fading where erased
      ctx.globalCompositeOperation = 'source-over';
      const repelRadius = mainRadius * 1.05;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let revealFactor = 0;

        if (!prefersReducedMotion) {
          const driftX = Math.sin(time + d.phase) * 0.4;
          const driftY = Math.cos(time * 0.8 + d.phase) * 0.4;
          const targetX = d.homeX + driftX;
          const targetY = d.homeY + driftY;

          if (pointer.strength > 0.02) {
            const dx = d.x - pointer.smoothX;
            const dy = d.y - pointer.smoothY;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadius * repelRadius) {
              const dist = Math.sqrt(Math.max(distSq, 0.1));
              const norm = (repelRadius - dist) / repelRadius;
              revealFactor = Math.max(revealFactor, norm * pointer.strength * 1.25);
              if (pointer.active) {
                const force = norm * 2.8;
                d.vx += (dx / dist) * force;
                d.vy += (dy / dist) * force;
              }
            }
          }

          for (let t = trail.length - 1; t >= 0; t -= 2) {
            const pt = trail[t];
            const dx = d.x - pt.x;
            const dy = d.y - pt.y;
            const tr = pt.radius * 0.92;
            const distSq = dx * dx + dy * dy;
            if (distSq < tr * tr) {
              const dist = Math.sqrt(distSq);
              const f = ((tr - dist) / tr) * pt.life * 1.15;
              if (f > revealFactor) revealFactor = f;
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

        const dotAlpha = d.alpha * Math.max(0, 1 - Math.min(1, revealFactor));
        if (dotAlpha <= 0.03) continue;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.isAccent
          ? `rgba(${accentRgb}, ${Math.min(0.9, dotAlpha + 0.08)})`
          : `rgba(${primaryRgb}, ${dotAlpha})`;
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [imageSrc, theme, onInteract]);

  return (
    <canvas
      ref={canvasRef}
      className="relative z-10 w-full h-full block cursor-crosshair"
      aria-label="Interactive dot portrait that reveals the studio photo on hover"
    />
  );
};
