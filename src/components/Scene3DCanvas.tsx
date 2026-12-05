import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ThemeName, ThreeDConfig } from '../types/portfolio';

interface Scene3DCanvasProps {
  theme: ThemeName;
  config: ThreeDConfig;
}

const THEME_PALETTES: Record<ThemeName, { gold: number; white: number; dim: number; bg: number }> = {
  'obsidian-bw': { gold: 0xf5c542, white: 0xffffff, dim: 0x3f3a2c, bg: 0x030303 },
  'stealth-matte': { gold: 0xeab308, white: 0xf4f4f5, dim: 0x333026, bg: 0x070707 },
  'titanium-chrome': { gold: 0xfde08d, white: 0xffffff, dim: 0x4a4331, bg: 0x050506 }
};

/**
 * Interactive 3D WebGL stage with subtle geometric assembly and particle depth field.
 */
export const Scene3DCanvas: React.FC<Scene3DCanvasProps> = ({ theme, config }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (!config.enabled || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const palette = THEME_PALETTES[theme];

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(palette.bg, 0.015);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 1000);
    camera.position.set(0, 1.0, 26);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(palette.bg, 0.94);

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(palette.gold, 5.5, 70);
    keyLight.position.set(12, 14, 16);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(palette.white, 3.5, 65);
    rimLight.position.set(-14, -10, -8);
    scene.add(rimLight);

    const disposables: { dispose: () => void }[] = [];

    const reactorGroup = new THREE.Group();
    const updateOffset = (w: number) => {
      reactorGroup.position.x = w >= 1024 ? 5.2 : 0;
    };
    updateOffset(width);
    scene.add(reactorGroup);

    // Pure White Inner Arc Core
    const coreGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: palette.white,
      wireframe: true,
      transparent: true,
      opacity: 0.58
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    reactorGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // Primary Gold + White Armor Assembly
    const primaryGroup = new THREE.Group();
    reactorGroup.add(primaryGroup);

    if (config.shape === 'arcReactor') {
      const torusGeo = new THREE.TorusGeometry(4.6, 0.36, 16, 96);
      const torusMat = new THREE.MeshStandardMaterial({
        color: palette.gold,
        metalness: 0.92,
        roughness: 0.2,
        wireframe: true,
        transparent: true,
        opacity: 0.62
      });
      primaryGroup.add(new THREE.Mesh(torusGeo, torusMat));
      disposables.push(torusGeo, torusMat);

      const coilGeo = new THREE.BoxGeometry(0.65, 1.35, 0.55);
      const coilMat = new THREE.MeshStandardMaterial({
        color: palette.gold,
        metalness: 0.9,
        roughness: 0.22,
        transparent: true,
        opacity: 0.5
      });
      disposables.push(coilGeo, coilMat);

      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2;
        const coil = new THREE.Mesh(coilGeo, coilMat);
        coil.position.set(Math.cos(angle) * 4.6, Math.sin(angle) * 4.6, 0);
        coil.rotation.z = angle + Math.PI / 2;
        primaryGroup.add(coil);
      }

      const innerRingGeo = new THREE.TorusGeometry(3.1, 0.08, 12, 80);
      const innerRingMat = new THREE.MeshBasicMaterial({
        color: palette.white,
        transparent: true,
        opacity: 0.58
      });
      primaryGroup.add(new THREE.Mesh(innerRingGeo, innerRingMat));
      disposables.push(innerRingGeo, innerRingMat);
    } else {
      let mainGeo: THREE.BufferGeometry;
      if (config.shape === 'gyroCore') {
        mainGeo = new THREE.TorusKnotGeometry(4.2, 1.05, 140, 24);
      } else if (config.shape === 'hudGlobe') {
        mainGeo = new THREE.SphereGeometry(5.2, 28, 28);
      } else {
        mainGeo = new THREE.IcosahedronGeometry(5.2, 2);
      }
      const mainMat = new THREE.MeshStandardMaterial({
        color: palette.gold,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
        metalness: 0.9,
        roughness: 0.2
      });
      primaryGroup.add(new THREE.Mesh(mainGeo, mainMat));
      disposables.push(mainGeo, mainMat);
    }

    // Counter-Rotating Gold & White HUD Calibration Rings
    const hudRingGeo1 = new THREE.TorusGeometry(6.8, 0.045, 12, 120);
    const hudRingMat1 = new THREE.MeshBasicMaterial({
      color: palette.gold,
      transparent: true,
      opacity: 0.52
    });
    const hudRing1 = new THREE.Mesh(hudRingGeo1, hudRingMat1);
    hudRing1.rotation.x = Math.PI / 4;
    reactorGroup.add(hudRing1);

    const hudRingGeo2 = new THREE.TorusGeometry(8.3, 0.035, 12, 120);
    const hudRingMat2 = new THREE.MeshBasicMaterial({
      color: palette.white,
      transparent: true,
      opacity: 0.28
    });
    const hudRing2 = new THREE.Mesh(hudRingGeo2, hudRingMat2);
    hudRing2.rotation.y = Math.PI / 3;
    hudRing2.rotation.x = -Math.PI / 5;
    reactorGroup.add(hudRing2);
    disposables.push(hudRingGeo1, hudRingMat1, hudRingGeo2, hudRingMat2);

    // Gold & White Satellite Nodes
    const satGeo = new THREE.OctahedronGeometry(0.32, 0);
    const satMatGold = new THREE.MeshBasicMaterial({ color: palette.gold });
    const satMatWhite = new THREE.MeshBasicMaterial({ color: palette.white });
    const sat1 = new THREE.Mesh(satGeo, satMatGold);
    const sat2 = new THREE.Mesh(satGeo, satMatWhite);
    sat1.position.set(6.8, 0, 0);
    sat2.position.set(-8.3, 0, 0);
    hudRing1.add(sat1);
    hudRing2.add(sat2);
    disposables.push(satGeo, satMatGold, satMatWhite);

    // Gold & White Depth Particle Field
    const particleCount =
      config.particleDensity === 'high' ? 1000 : config.particleDensity === 'medium' ? 600 : 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cGold = new THREE.Color(palette.gold);
    const cWhite = new THREE.Color(palette.white);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 85;
      positions[i + 1] = (Math.random() - 0.5) * 75;
      positions[i + 2] = (Math.random() - 0.5) * 60;
      const mixed = cWhite.clone().lerp(cGold, Math.random() * 0.75);
      colors[i] = mixed.r;
      colors[i + 1] = mixed.g;
      colors[i + 2] = mixed.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const texCanvas = document.createElement('canvas');
    texCanvas.width = 24;
    texCanvas.height = 24;
    const ctx = texCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(12, 12, 0, 12, 12, 12);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.35, 'rgba(245,197,66,0.65)');
      grad.addColorStop(1, 'rgba(245,197,66,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 24, 24);
    }
    const particleTexture = new THREE.CanvasTexture(texCanvas);
    const particleMat = new THREE.PointsMaterial({
      size: 0.48,
      map: particleTexture,
      transparent: true,
      opacity: 0.75,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleTexture, particleMat);

    const grid = new THREE.GridHelper(110, 44, palette.gold, palette.dim);
    grid.position.y = -17;
    const gridMat = grid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.16;
    scene.add(grid);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateOffset(w);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const spd = config.speed || 1;
      const scrollP = scrollProgressRef.current;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      if (config.interactiveMouse) {
        camera.position.x = mouseRef.current.x * 2.6;
        camera.position.y = 1.0 + mouseRef.current.y * 2.0 - scrollP * 3.2;
      } else {
        camera.position.y = 1.0 - scrollP * 3.2;
      }
      camera.position.z = 26 - scrollP * 5;
      camera.lookAt(0, -scrollP * 1.4, 0);

      reactorGroup.rotation.y = scrollP * Math.PI * 1.1;

      coreMesh.rotation.x = -t * 0.3 * spd;
      coreMesh.rotation.y = -t * 0.22 * spd;

      if (config.shape === 'arcReactor') {
        primaryGroup.rotation.z = t * 0.22 * spd;
        primaryGroup.rotation.x = Math.sin(t * 0.35) * 0.22;
        primaryGroup.rotation.y = Math.cos(t * 0.28) * 0.25;
      } else {
        primaryGroup.rotation.x = t * 0.14 * spd;
        primaryGroup.rotation.y = t * 0.22 * spd;
      }

      hudRing1.rotation.z = t * 0.26 * spd;
      hudRing2.rotation.z = -t * 0.2 * spd;
      particles.rotation.y = t * 0.02 * spd + scrollP * 0.35;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      disposables.forEach((d) => d.dispose());
    };
  }, [theme, config]);

  if (!config.enabled) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
