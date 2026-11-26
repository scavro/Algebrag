import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';

export interface SceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  isDark: boolean;
}

interface OrbitThreeStageProps {
  isDark: boolean;
  height?: number;
  initialTheta?: number;
  initialPhi?: number;
  initialRadius?: number;
  buildScene: (ctx: SceneContext) => (() => void) | void;
  legend?: { color: string; label: string }[];
  badge?: string;
}

export function addAxesAndGrid(scene: THREE.Scene, isDark: boolean, size = 4) {
  const gridColorCenter = isDark ? 0x334155 : 0x94a3b8;
  const gridColorLines = isDark ? 0x1e293b : 0xe2e8f0;
  const grid = new THREE.GridHelper(size * 2, size * 2, gridColorCenter, gridColorLines);
  scene.add(grid);

  // Subtle X (red-ish), Y (up in Three = Z math), Z axes
  const axisMat = (hex: number) =>
    new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.55 });

  const makeLine = (from: THREE.Vector3, to: THREE.Vector3, hex: number) => {
    const geom = new THREE.BufferGeometry().setFromPoints([from, to]);
    return new THREE.Line(geom, axisMat(hex));
  };

  scene.add(makeLine(new THREE.Vector3(-size, 0, 0), new THREE.Vector3(size, 0, 0), 0xf87171));
  scene.add(makeLine(new THREE.Vector3(0, -size * 0.6, 0), new THREE.Vector3(0, size, 0), 0x4ade80));
  scene.add(makeLine(new THREE.Vector3(0, 0, -size), new THREE.Vector3(0, 0, size), 0x60a5fa));
}

/**
 * Helper: convert mathematical (x, y, z) where z is vertical into Three.js (x, z, -y)
 */
export function mathToThree(x: number, y: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(x, z, -y);
}

export function createVectorArrow(
  toMath: [number, number, number],
  color: number,
  fromMath: [number, number, number] = [0, 0, 0],
): THREE.Group {
  const group = new THREE.Group();
  const start = mathToThree(fromMath[0], fromMath[1], fromMath[2]);
  const end = mathToThree(toMath[0], toMath[1], toMath[2]);
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  if (len < 1e-4) return group;

  const unit = dir.clone().normalize();
  const headLength = Math.min(0.28, len * 0.28);
  const headWidth = headLength * 0.52;
  const shaftLen = Math.max(0.001, len - headLength);

  const shaftGeo = new THREE.CylinderGeometry(0.035, 0.035, shaftLen, 14);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.3,
    metalness: 0.15,
    emissive: color,
    emissiveIntensity: 0.18,
  });
  const shaft = new THREE.Mesh(shaftGeo, mat);

  // Align cylinder (+Y) with unit
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), unit);
  shaft.quaternion.copy(quat);
  shaft.position.copy(start).addScaledVector(unit, shaftLen / 2);
  group.add(shaft);

  const headGeo = new THREE.ConeGeometry(headWidth, headLength, 18);
  const head = new THREE.Mesh(headGeo, mat);
  head.quaternion.copy(quat);
  head.position.copy(start).addScaledVector(unit, shaftLen + headLength / 2);
  group.add(head);

  return group;
}

export const OrbitThreeStage: React.FC<OrbitThreeStageProps> = ({
  isDark,
  height = 380,
  initialTheta = 0.72,
  initialPhi = 1.08,
  initialRadius = 7.2,
  buildScene,
  legend = [],
  badge = 'Three.js 3D · Arrastra para rotar · Rueda para zoom',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef({
    theta: initialTheta,
    phi: initialPhi,
    radius: initialRadius,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const resetCamera = () => {
    orbitRef.current.theta = initialTheta;
    orbitRef.current.phi = initialPhi;
    orbitRef.current.radius = initialRadius;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDark ? 0x070c18 : 0xf8fafc);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.85 : 0.95);
    scene.add(ambient);
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight1.position.set(6, 10, 7);
    scene.add(dirLight1);
    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.35);
    dirLight2.position.set(-6, -3, -5);
    scene.add(dirLight2);

    const customCleanup = buildScene({ scene, camera, renderer, isDark });

    const updateCameraPos = () => {
      const { theta, phi, radius } = orbitRef.current;
      const clampedPhi = Math.max(0.15, Math.min(Math.PI - 0.15, phi));
      camera.position.set(
        radius * Math.sin(clampedPhi) * Math.cos(theta),
        radius * Math.cos(clampedPhi),
        radius * Math.sin(clampedPhi) * Math.sin(theta),
      );
      camera.lookAt(0, 0, 0);
    };
    updateCameraPos();

    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      orbitRef.current.dragging = true;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!orbitRef.current.dragging) return;
      const dx = e.clientX - orbitRef.current.lastX;
      const dy = e.clientY - orbitRef.current.lastY;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      orbitRef.current.theta += dx * 0.008;
      orbitRef.current.phi = Math.max(0.18, Math.min(Math.PI - 0.18, orbitRef.current.phi - dy * 0.008));
    };
    const onPointerUp = (e: PointerEvent) => {
      orbitRef.current.dragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbitRef.current.radius = Math.max(3.2, Math.min(16, orbitRef.current.radius + e.deltaY * 0.005));
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 600;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    });
    ro.observe(container);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      updateCameraPos();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      if (customCleanup) customCleanup();
      renderer.dispose();
    };
  }, [isDark, height, buildScene]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070c18]">
      <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2 pointer-events-none">
        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900/75 dark:bg-slate-900/85 text-cyan-300 border border-cyan-500/30 backdrop-blur">
          {badge}
        </span>
      </div>
      <button
        type="button"
        onClick={resetCamera}
        title="Restablecer cámara 3D"
        className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-cyan-400 transition cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Vista inicial
      </button>

      <div ref={containerRef} style={{ height }} className="w-full cursor-grab active:cursor-grabbing" />

      {legend.length > 0 && (
        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/70 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
          {legend.map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
