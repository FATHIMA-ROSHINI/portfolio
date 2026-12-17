import React, { useEffect, useRef } from 'react';
import type { ThemeName } from '../types/portfolio';

interface DotStageCanvasProps {
  imageSrc: string;
  theme: ThemeName;
  activePage: number;
  scrollYRef?: React.RefObject<number>;
  onPortraitInteract?: () => void;
}

interface DotParticle {
  // Portrait target coordinates (Page 0)
  px: number;
  py: number;
  pr: number;
  pAlpha: number;
  isAccent: boolean;
  // Secondary target coordinates for pages 1..6
  targets: { x: number; y: number; r: number; a: number }[];
  // Live physics state
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
  radius: number;
}

/**
 * Full-viewport interactive dot-matrix stage (inspired by andreysol.in).
 * - Page 0 (Intro): Renders the studio portrait as interactive halftone dots;
 *   moving the cursor parts the dots and reveals the real studio photo underneath.
 * - Pages 1..6: Dots glide sideways across the entire screen into distinct formations.
 */
export const DotStageCanvas: React.FC<DotStageCanvasProps> = ({
  imageSrc,
  theme,
  activePage,
  scrollYRef,
  onPortraitInteract
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activePageRef = useRef(activePage);
  const themeRef = useRef(theme);
  const onInteractRef = useRef(onPortraitInteract);
  const scrollRef = useRef(scrollYRef);

  useEffect(() => {
    scrollRef.current = scrollYRef;
  }, [scrollYRef]);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    onInteractRef.current = onPortraitInteract;
  }, [onPortraitInteract]);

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
    let lastTrailTime = 0;

    let dots: DotParticle[] = [];
    let viewW = 0;
    let viewH = 0;
    let dpr = 1;
    let loadedImg: HTMLImageElement | null = null;
    let portraitBox = { x: 0, y: 0, w: 0, h: 0 };
    let imgDrawBox = { x: 0, y: 0, w: 0, h: 0 };

    const buildTargetsForDot = (
      idx: number,
      total: number,
      colNorm: number,
      rowNorm: number,
      w: number,
      h: number
    ) => {
      const tNorm = idx / Math.max(total - 1, 1);

      // Page 1 (Services): Clean 4-column architectural wave spanning width
      const cols1 = Math.max(24, Math.floor(Math.sqrt(total * 1.4)));
      const rows1 = Math.ceil(total / cols1);
      const gx = (idx % cols1) / Math.max(cols1 - 1, 1);
      const gy = Math.floor(idx / cols1) / Math.max(rows1 - 1, 1);
      const p1 = {
        x: w * (0.08 + gx * 0.84),
        y: h * (0.16 + gy * 0.68) + Math.sin(gx * Math.PI * 3) * 20,
        r: 1.25,
        a: 0.34
      };

      // Page 2 (Work): Flowing diagonal ribbon sweeping right-to-left
      const angle2 = tNorm * Math.PI * 4.5;
      const p2 = {
        x: w * (0.06 + tNorm * 0.88),
        y: h * 0.5 + Math.sin(angle2) * (h * 0.25) + (colNorm - 0.5) * 105,
        r: 1.45,
        a: 0.38
      };

      // Page 3 (Archive): Structured Swiss horizontal index lines
      const band3 = idx % 8;
      const p3 = {
        x: w * (0.08 + ((idx / 8) / Math.max(total / 8, 1)) * 0.84),
        y: h * (0.18 + (band3 / 7) * 0.62),
        r: 1.2,
        a: 0.34
      };

      // Page 4 (Reviews): Soft concentric orbital rings on the right-center
      const ring = idx % 5;
      const ringRadius = (Math.min(w, h) * (0.14 + ring * 0.085));
      const theta = tNorm * Math.PI * 2 * 14 + ring;
      const p4 = {
        x: w * 0.65 + Math.cos(theta) * ringRadius,
        y: h * 0.48 + Math.sin(theta) * ringRadius,
        r: 1.35,
        a: 0.38
      };

      // Page 5 (Background): Rising diagonal timeline arcs
      const p5 = {
        x: w * (0.1 + colNorm * 0.8),
        y: h * (0.78 - colNorm * 0.56) + (rowNorm - 0.5) * 115,
        r: 1.35,
        a: 0.36
      };

      // Page 6 (Contact): Warm converging spotlight halo on the right
      const theta6 = tNorm * Math.PI * 2 * 11;
      const rad6 = Math.sqrt(rowNorm) * Math.min(w, h) * 0.36;
      const p6 = {
        x: w * 0.72 + Math.cos(theta6) * rad6,
        y: h * 0.48 + Math.sin(theta6) * rad6,
        r: 1.4,
        a: 0.42
      };

      return [p1, p2, p3, p4, p5, p6];
    };

    const buildParticles = () => {
      if (!canvas || !loadedImg) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      if (viewW === 0 || viewH === 0) return;

      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);

      // Compute centered portrait stage rect sized to fit cleanly on desktop & mobile
      const isDesktop = viewW >= 1024;
      const boxW = isDesktop ? Math.min(390, viewW * 0.3) : Math.min(265, viewW * 0.72);
      const boxH = Math.min(boxW * 1.12, viewH * (isDesktop ? 0.53 : 0.36));
      const boxX = (viewW - boxW) * 0.5;
      const boxY = isDesktop ? Math.max(66, (viewH - boxH) * 0.33) : 68;
      portraitBox = { x: boxX, y: boxY, w: boxW, h: boxH };

      const gridStep = isDesktop ? 6.5 : 7.4;
      const cols = Math.floor(boxW / gridStep);
      const rows = Math.floor(boxH / gridStep);

      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      const imgAspect = loadedImg.naturalWidth / Math.max(loadedImg.naturalHeight, 1);
      const boxAspect = boxW / Math.max(boxH, 1);

      let drawW = cols;
      let drawH = rows;
      let offsetX = 0;
      const offsetY = 0;

      // Exact cover-top geometry in both offscreen & screen coordinates
      let sDrawW = boxW;
      let sDrawH = boxH;
      let sOffsetX = boxX;
      const sOffsetY = boxY;

      if (boxAspect > imgAspect) {
        drawW = cols;
        drawH = cols / imgAspect;
        sDrawW = boxW;
        sDrawH = boxW / imgAspect;
      } else {
        drawH = rows;
        drawW = rows * imgAspect;
        offsetX = (cols - drawW) / 2;
        sDrawH = boxH;
        sDrawW = boxH * imgAspect;
        sOffsetX = boxX + (boxW - sDrawW) / 2;
      }
      imgDrawBox = { x: sOffsetX, y: sOffsetY, w: sDrawW, h: sDrawH };

      octx.fillStyle = '#e5e5e5';
      octx.fillRect(0, 0, cols, rows);
      octx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);

      const data = octx.getImageData(0, 0, cols, rows).data;
      const raw: {
        px: number;
        py: number;
        pr: number;
        pAlpha: number;
        isAccent: boolean;
        colNorm: number;
        rowNorm: number;
      }[] = [];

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
            ? Math.max(1.05, (0.85 - lum) * 2.95)
            : Math.max(0.95, darkness * 2.4);

          const bottomFade = row > rows * 0.88 ? 1 - (row - rows * 0.88) / (rows * 0.12) : 1;
          if (bottomFade <= 0.08) continue;

          raw.push({
            px: boxX + (col + 0.5) * gridStep,
            py: boxY + (row + 0.5) * gridStep,
            pr: Math.min(2.55, baseRadius) * Math.min(1, bottomFade + 0.2),
            pAlpha: Math.min(0.96, (0.4 + darkness * 0.65) * bottomFade),
            isAccent: isWarmTone && Math.random() < 0.14,
            colNorm: col / Math.max(cols - 1, 1),
            rowNorm: row / Math.max(rows - 1, 1)
          });
        }
      }

      const nextDots: DotParticle[] = raw.map((item, idx) => {
        const prev = dots[idx];
        const targets = buildTargetsForDot(idx, raw.length, item.colNorm, item.rowNorm, viewW, viewH);
        const startX = prev ? prev.x : item.px + (Math.random() - 0.5) * 40;
        const startY = prev ? prev.y : item.py + (Math.random() - 0.5) * 40;
        return {
          px: item.px,
          py: item.py,
          pr: item.pr,
          pAlpha: item.pAlpha,
          isAccent: item.isAccent,
          targets,
          x: startX,
          y: startY,
          vx: prev ? prev.vx : 0,
          vy: prev ? prev.vy : 0,
          r: item.pr,
          alpha: item.pAlpha,
          phase: (idx * 0.13) % (Math.PI * 2)
        };
      });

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
      if (!pointer.active) {
        pointer.smoothX = clientX;
        pointer.smoothY = clientY;
      }
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.active = true;

      const sy = activePageRef.current === 0 ? scrollRef.current?.current ?? 0 : 0;
      const pTop = portraitBox.y - sy;
      if (
        activePageRef.current === 0 &&
        clientX >= portraitBox.x &&
        clientX <= portraitBox.x + portraitBox.w &&
        clientY >= pTop &&
        clientY <= pTop + portraitBox.h
      ) {
        onInteractRef.current?.();
        const now = performance.now();
        if (now - lastTrailTime > 24) {
          trail.push({ x: clientX, y: clientY, life: 1, radius: Math.min(130, portraitBox.w * 0.36) });
          if (trail.length > 34) trail.shift();
          lastTrailTime = now;
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const handlePointerDown = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    let time = 0;
    const render = () => {
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(render);
        time += 0.018;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);

      const page = activePageRef.current;
      const scrollY = page === 0 ? scrollRef.current?.current ?? 0 : 0;
      const isLight = themeRef.current === 'light';
      const primaryRgb = isLight ? '12, 12, 13' : '236, 233, 227';
      const accentRgb = isLight ? '232, 93, 0' : '255, 115, 15';

      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.14;
      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.24;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.24;
      }

      for (let t = trail.length - 1; t >= 0; t--) {
        trail[t].life -= 0.0085;
        if (trail[t].life <= 0) trail.splice(t, 1);
      }

      // Draw revealed real photo underneath cursor cutout ONLY on Intro page (page === 0)
      const pBoxY = portraitBox.y - scrollY;
      const mainRadius = Math.min(138, Math.max(92, portraitBox.w * 0.34));
      if (page === 0 && loadedImg && (trail.length > 0 || pointer.strength > 0.03)) {
        const insidePortrait =
          pointer.smoothX >= portraitBox.x - mainRadius &&
          pointer.smoothX <= portraitBox.x + portraitBox.w + mainRadius &&
          pointer.smoothY >= pBoxY - mainRadius &&
          pointer.smoothY <= pBoxY + portraitBox.h + mainRadius;

        if (trail.length > 0 || insidePortrait) {
          ctx.save();
          const pad = 4;
          ctx.beginPath();
          ctx.roundRect(portraitBox.x - pad, pBoxY - pad, portraitBox.w + pad * 2, portraitBox.h + pad * 2, 24);
          ctx.clip();

          ctx.beginPath();
          if (pointer.strength > 0.03 && insidePortrait) {
            const r = mainRadius * 0.85 * pointer.strength;
            ctx.moveTo(pointer.smoothX + r, pointer.smoothY);
            ctx.arc(pointer.smoothX, pointer.smoothY, r, 0, Math.PI * 2);
          }
          for (let t = 0; t < trail.length; t++) {
            const pt = trail[t];
            const r = pt.radius * (0.45 + pt.life * 0.55) * 0.82;
            ctx.moveTo(pt.x + r, pt.y);
            ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          }
          ctx.clip();

          ctx.globalAlpha = 0.96;
          ctx.drawImage(loadedImg, imgDrawBox.x, imgDrawBox.y - scrollY, imgDrawBox.w, imgDrawBox.h);

          const bgColor = isLight ? '#f3f3f0' : '#0b0b0c';
          const edgeGrad = ctx.createLinearGradient(0, pBoxY + portraitBox.h * 0.78, 0, pBoxY + portraitBox.h);
          edgeGrad.addColorStop(0, 'rgba(0,0,0,0)');
          edgeGrad.addColorStop(1, bgColor);
          ctx.fillStyle = edgeGrad;
          ctx.fillRect(portraitBox.x - 10, pBoxY + portraitBox.h * 0.78, portraitBox.w + 20, portraitBox.h * 0.25);

          ctx.restore();
        }
      }

      const repelRadius = page === 0 ? mainRadius : 90;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const target =
          page === 0
            ? { x: d.px, y: d.py - scrollY, r: d.pr, a: d.pAlpha }
            : d.targets[Math.min(page - 1, d.targets.length - 1)];

        let revealFactor = 0;

        if (!prefersReducedMotion) {
          const driftAmp = page === 0 ? 0.35 : 2.8;
          const tx = target.x + Math.sin(time + d.phase) * driftAmp;
          const ty = target.y + Math.cos(time * 0.85 + d.phase) * driftAmp;

          if (pointer.strength > 0.02) {
            const dx = d.x - pointer.smoothX;
            const dy = d.y - pointer.smoothY;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadius * repelRadius) {
              const dist = Math.sqrt(Math.max(distSq, 0.1));
              const norm = (repelRadius - dist) / repelRadius;
              if (page === 0) {
                revealFactor = Math.max(revealFactor, norm * pointer.strength * 1.35);
              }
              if (pointer.active) {
                const force = norm * (page === 0 ? 3.0 : 1.8);
                d.vx += (dx / dist) * force;
                d.vy += (dy / dist) * force;
              }
            }
          }

          if (page === 0) {
            for (let t = trail.length - 1; t >= 0; t -= 2) {
              const pt = trail[t];
              const dx = d.x - pt.x;
              const dy = d.y - pt.y;
              const tr = pt.radius * 0.9;
              const distSq = dx * dx + dy * dy;
              if (distSq < tr * tr) {
                const dist = Math.sqrt(distSq);
                const f = ((tr - dist) / tr) * pt.life * 1.25;
                if (f > revealFactor) revealFactor = f;
              }
            }
          }

          const stiffness = page === 0 ? 0.095 : 0.065;
          const damping = page === 0 ? 0.81 : 0.85;
          d.vx += (tx - d.x) * stiffness;
          d.vy += (ty - d.y) * stiffness;
          d.vx *= damping;
          d.vy *= damping;
          d.x += d.vx;
          d.y += d.vy;
          d.r += (target.r - d.r) * 0.08;
          d.alpha += (target.a - d.alpha) * 0.08;
        } else {
          d.x = target.x;
          d.y = target.y;
          d.r = target.r;
          d.alpha = target.a;
        }

        const finalAlpha = d.alpha * (page === 0 ? Math.max(0, 1 - Math.min(1, revealFactor)) : 1);
        if (finalAlpha <= 0.025) continue;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.isAccent
          ? `rgba(${accentRgb}, ${Math.min(0.92, finalAlpha + 0.08)})`
          : `rgba(${primaryRgb}, ${finalAlpha})`;
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [imageSrc]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
