import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ThemeName, ThreeDConfig } from '../types/portfolio';

interface Background3DProps {
  theme: ThemeName;
  config: ThreeDConfig;
}

export const Background3D: React.FC<Background3DProps> = ({ theme, config }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animFrameId = useRef<number | null>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0
  });

  // Reference objects for animation
  const mainMeshRef = useRef<THREE.Mesh | null>(null);
  const secondaryMeshRef = useRef<THREE.Mesh | null>(null);
  const particleSystemRef = useRef<THREE.Points | null>(null);

  // Helper to get color hex based on theme & color mode
  const getThemeColors = (t: ThemeName, mode: string) => {
    if (mode === 'cyberGreen') return { primary: 0x00ffcc, secondary: 0x0088ff, bg: 0x050811 };
    if (mode === 'goldPulse') return { primary: 0xf59e0b, secondary: 0xd97706, bg: 0x0a0905 };
    if (mode === 'rainbow') return { primary: 0xff007f, secondary: 0x00f0ff, bg: 0x070714 };

    switch (t) {
      case 'cyber-neon':
        return { primary: 0x00f0ff, secondary: 0xff007f, bg: 0x050510 };
      case 'one-dark':
        return { primary: 0x61afef, secondary: 0xc678dd, bg: 0x1e222a };
      case 'dracula':
        return { primary: 0xbd93f9, secondary: 0xff79c6, bg: 0x191a21 };
      case 'synthwave':
        return { primary: 0xff71ce, secondary: 0x01cdfe, bg: 0x120826 };
      case 'obsidian-gold':
        return { primary: 0xf59e0b, secondary: 0xec4899, bg: 0x09090b };
      case 'vscode-dark':
      default:
        return { primary: 0x38bdf8, secondary: 0x818cf8, bg: 0x0f172a };
    }
  };

  useEffect(() => {
    if (!config.enabled || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const colors = getThemeColors(theme, config.colorMode);
    scene.fog = new THREE.FogExp2(colors.bg, 0.015);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 25;
    cameraRef.current = camera;

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(colors.bg, 0.85);
    rendererRef.current = renderer;

    // Clear previous canvas if any
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(colors.primary, 3, 50);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(colors.secondary, 3, 50);
    pointLight2.position.set(-10, -10, -10);
    scene.add(pointLight2);

    // 5. Main 3D Shape
    let mainGeo: THREE.BufferGeometry;

    switch (config.shape) {
      case 'torusKnot':
        mainGeo = new THREE.TorusKnotGeometry(6, 1.8, 120, 24);
        break;
      case 'crystalGrid':
        mainGeo = new THREE.OctahedronGeometry(6, 2);
        break;
      case 'wireframeGlobe':
        mainGeo = new THREE.SphereGeometry(7, 24, 24);
        break;
      case 'particleConstellation':
        mainGeo = new THREE.DodecahedronGeometry(7, 1);
        break;
      case 'icosahedron':
      default:
        mainGeo = new THREE.IcosahedronGeometry(7, 2);
        break;
    }

    const mainMat = new THREE.MeshStandardMaterial({
      color: colors.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      roughness: 0.2,
      metalness: 0.8
    });

    const mainMesh = new THREE.Mesh(mainGeo, mainMat);
    scene.add(mainMesh);
    mainMeshRef.current = mainMesh;

    // Secondary inner glowing mesh
    const innerGeo = new THREE.IcosahedronGeometry(4, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: colors.secondary,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const secondaryMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(secondaryMesh);
    secondaryMeshRef.current = secondaryMesh;

    // 6. Floating Particles
    const particleCount = config.particleDensity === 'high' ? 1200 : config.particleDensity === 'medium' ? 700 : 350;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const colorArray = new Float32Array(particleCount * 3);

    const colorObj1 = new THREE.Color(colors.primary);
    const colorObj2 = new THREE.Color(colors.secondary);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 80;
      posArray[i + 1] = (Math.random() - 0.5) * 80;
      posArray[i + 2] = (Math.random() - 0.5) * 60;

      const mixedColor = colorObj1.clone().lerp(colorObj2, Math.random());
      colorArray[i] = mixedColor.r;
      colorArray[i + 1] = mixedColor.g;
      colorArray[i + 2] = mixedColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    // Particle texture creator
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.6,
      map: particleTexture,
      transparent: true,
      opacity: 0.75,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);
    particleSystemRef.current = particleSystem;

    // 7. Cyber Floor Grid
    const gridHelper = new THREE.GridHelper(100, 40, colors.primary, colors.secondary);
    gridHelper.position.y = -18;
    const gridMat = gridHelper.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.15;
    scene.add(gridHelper);

    // 8. Mouse Listeners
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 9. Resize Listener
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 10. Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animFrameId.current = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const speedMultiplier = config.speed || 1;

      // Mouse Interpolation (Smooth dampening)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Camera Movement
      if (cameraRef.current && config.interactiveMouse) {
        cameraRef.current.position.x = mouseRef.current.x * 3;
        cameraRef.current.position.y = mouseRef.current.y * 3;
        cameraRef.current.lookAt(0, 0, 0);
      }

      // Rotate Main Mesh
      if (mainMeshRef.current) {
        mainMeshRef.current.rotation.x = elapsedTime * 0.15 * speedMultiplier;
        mainMeshRef.current.rotation.y = elapsedTime * 0.22 * speedMultiplier;
      }

      // Rotate Secondary Mesh
      if (secondaryMeshRef.current) {
        secondaryMeshRef.current.rotation.x = -elapsedTime * 0.25 * speedMultiplier;
        secondaryMeshRef.current.rotation.y = -elapsedTime * 0.18 * speedMultiplier;
      }

      // Particles Wave Motion
      if (particleSystemRef.current) {
        particleSystemRef.current.rotation.y = elapsedTime * 0.03 * speedMultiplier;

        const positions = particleSystemRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          positions[i3 + 1] += Math.sin(elapsedTime * 2 + positions[i3]) * 0.005;
        }
        particleSystemRef.current.geometry.attributes.position.needsUpdate = true;
      }

      // Render
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // Cleanup on unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);

      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.dispose();
        if (container.contains(rendererRef.current.domElement)) {
          container.removeChild(rendererRef.current.domElement);
        }
      }

      // Dispose Geometries & Materials
      mainGeo.dispose();
      mainMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTexture.dispose();
    };
  }, [theme, config]);

  if (!config.enabled) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
};
