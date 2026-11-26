import React, { useCallback, useMemo, useState } from 'react';
import * as THREE from 'three';
import {
  OrbitThreeStage,
  addAxesAndGrid,
  createVectorArrow,
  mathToThree,
} from './OrbitThreeStage';
import { MathFormula } from '../MathText';

interface Props {
  isDark: boolean;
}

function floatToIEEE754Bits(value: number): { sign: string; exponent: string; mantissa: string; expVal: number } {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, value, false);
  const uint = view.getUint32(0, false);
  const bits = uint.toString(2).padStart(32, '0');
  const expBits = bits.slice(1, 9);
  return {
    sign: bits.slice(0, 1),
    exponent: expBits,
    mantissa: bits.slice(9),
    expVal: parseInt(expBits, 2) - 127,
  };
}

function roundHalfToEvenSig(num: number, sig: number): string {
  if (!Number.isFinite(num) || num === 0) return '0';
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  const order = Math.floor(Math.log10(abs));
  const scale = Math.pow(10, sig - 1 - order);
  const scaled = abs * scale;
  const floorVal = Math.floor(scaled);
  const diff = scaled - floorVal;
  let roundedInt: number;
  if (Math.abs(diff - 0.5) < 1e-10) {
    roundedInt = floorVal % 2 === 0 ? floorVal : floorVal + 1;
  } else {
    roundedInt = Math.round(scaled);
  }
  const result = roundedInt / scale;
  return sign + Number(result.toPrecision(sig + 2)).toString();
}

export const VisualizerTema1: React.FC<Props> = ({ isDark }) => {
  const [radius, setRadius] = useState(1.6);
  const [angleDeg, setAngleDeg] = useState(45);
  const [rootOrder, setRootOrder] = useState(5);
  const [decimalInput, setDecimalInput] = useState('1.25');
  const [sigFigs, setSigFigs] = useState(2);

  const theta = (angleDeg * Math.PI) / 180;
  const rootMod = Math.pow(radius, 1 / rootOrder);

  const roots = useMemo(() => {
    return Array.from({ length: rootOrder }, (_, k) => {
      const ang = (theta + 2 * Math.PI * k) / rootOrder;
      return {
        k,
        ang,
        re: rootMod * Math.cos(ang),
        im: rootMod * Math.sin(ang),
      };
    });
  }, [rootOrder, theta, rootMod]);

  const buildScene = useCallback(
    ({ scene, isDark: dark }: { scene: THREE.Scene; isDark: boolean }) => {
      addAxesAndGrid(scene, dark, 3);

      // 3D Euler Helix: (r_unit cos t, r_unit sin t, z = t / pi)
      const helixPoints: THREE.Vector3[] = [];
      const cosWave: THREE.Vector3[] = [];
      const sinWave: THREE.Vector3[] = [];
      const steps = 220;
      for (let i = 0; i <= steps; i++) {
        const t = -Math.PI + (4 * Math.PI * i) / steps;
        const zHeight = t * 0.42;
        const x = Math.cos(t) * 1.4;
        const y = Math.sin(t) * 1.4;
        helixPoints.push(mathToThree(x, y, zHeight));
        cosWave.push(mathToThree(x, -2.6, zHeight));
        sinWave.push(mathToThree(-2.6, y, zHeight));
      }

      scene.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(helixPoints),
          new THREE.LineBasicMaterial({ color: 0x38bdf8 }),
        ),
      );
      scene.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(cosWave),
          new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.65 }),
        ),
      );
      scene.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(sinWave),
          new THREE.LineBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.65 }),
        ),
      );

      // Base circle in Argand plane z=0 of radius rootMod
      const ringPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 96; i++) {
        const a = (2 * Math.PI * i) / 96;
        ringPts.push(mathToThree(rootMod * Math.cos(a), rootMod * Math.sin(a), 0));
      }
      scene.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(ringPts),
          new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.8 }),
        ),
      );

      // Vector z = r e^{i theta}
      const zx = radius * Math.cos(theta);
      const zy = radius * Math.sin(theta);
      scene.add(createVectorArrow([zx, zy, 0], 0xa78bfa));

      // Regular polygon + spheres for n-th roots in plane z=0
      const polyPts = roots.map((rt) => mathToThree(rt.re, rt.im, 0));
      if (polyPts.length > 1) {
        polyPts.push(polyPts[0].clone());
        scene.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(polyPts),
            new THREE.LineBasicMaterial({ color: 0xfbbf24 }),
          ),
        );
      }

      const sphereGeo = new THREE.SphereGeometry(0.085, 20, 20);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.35,
      });
      roots.forEach((rt) => {
        const mesh = new THREE.Mesh(sphereGeo, sphereMat);
        mesh.position.copy(mathToThree(rt.re, rt.im, 0));
        scene.add(mesh);
      });
    },
    [radius, theta, rootMod, roots],
  );

  const parsedNum = Number(decimalInput);
  const validNum = Number.isFinite(parsedNum) ? parsedNum : 0;
  const ieee = useMemo(() => floatToIEEE754Bits(validNum), [validNum]);
  const roundedEven = useMemo(() => roundHalfToEvenSig(validNum, sigFigs), [validNum, sigFigs]);
  const intPart = Math.trunc(Math.abs(validNum));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 3D Euler Helix + Complex Roots */}
        <div className="lg:col-span-7 space-y-3">
          <OrbitThreeStage
            isDark={isDark}
            height={360}
            buildScene={buildScene}
            legend={[
              { color: '#38bdf8', label: 'Hélice 3D de Euler e^{it}' },
              { color: '#a78bfa', label: 'Complejo z = r e^{iθ}' },
              { color: '#fbbf24', label: `Polígono de ${rootOrder} raíces n-ésimas` },
              { color: '#34d399', label: 'Proyección Re = cos t' },
            ]}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Módulo r = |z|</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">{radius.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.4}
                max={2.6}
                step={0.1}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </label>
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Argumento θ</span>
                <span className="font-mono text-violet-600 dark:text-violet-400">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={5}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </label>
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Índice de raíz n</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">n = {rootOrder}</span>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                step={1}
                value={rootOrder}
                onChange={(e) => setRootOrder(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </label>
          </div>
        </div>

        {/* 2D Argand Diagram + IEEE 754 Inspector */}
        <div className="lg:col-span-5 space-y-4">
          {/* 2D SVG Argand Top-Down View */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                Vista 2D · Plano de Argand
              </h4>
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400">
                r^(1/{rootOrder}) = {rootMod.toFixed(3)}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <svg viewBox="-3 -3 6 6" className="w-40 h-40 shrink-0 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <line x1="-2.8" y1="0" x2="2.8" y2="0" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="0.04" />
                <line x1="0" y1="-2.8" x2="0" y2="2.8" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="0.04" />
                <circle cx="0" cy="0" r={rootMod} fill="none" stroke="#fbbf24" strokeWidth="0.04" strokeDasharray="0.12 0.08" />
                <polygon
                  points={roots.map((rt) => `${rt.re},${-rt.im}`).join(' ')}
                  fill="rgba(251, 191, 36, 0.14)"
                  stroke="#fbbf24"
                  strokeWidth="0.05"
                />
                <line
                  x1="0"
                  y1="0"
                  x2={radius * Math.cos(theta)}
                  y2={-radius * Math.sin(theta)}
                  stroke="#a78bfa"
                  strokeWidth="0.08"
                />
                <circle
                  cx={radius * Math.cos(theta)}
                  cy={-radius * Math.sin(theta)}
                  r="0.13"
                  fill="#a78bfa"
                />
                {roots.map((rt) => (
                  <circle key={rt.k} cx={rt.re} cy={-rt.im} r="0.1" fill="#fbbf24" />
                ))}
              </svg>
              <div className="text-xs space-y-1.5 overflow-hidden">
                <div className="text-slate-500 dark:text-slate-400">Forma binómica y polar de z:</div>
                <div className="font-mono text-violet-600 dark:text-violet-300">
                  z = {(radius * Math.cos(theta)).toFixed(2)} {(radius * Math.sin(theta)) >= 0 ? '+' : '-'}{' '}
                  {Math.abs(radius * Math.sin(theta)).toFixed(2)}i
                </div>
                <MathFormula
                  latex={`w_k = ${rootMod.toFixed(2)}\\,e^{i\\frac{${angleDeg}^\\circ + 360^\\circ k}{${rootOrder}}}`}
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Observa cómo las {rootOrder} raíces dividen la circunferencia en arcos iguales de{' '}
                  {(360 / rootOrder).toFixed(1)}°.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive IEEE 754 + Round Half to Even */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                Inspector IEEE 754 (FP32) y Redondeo al Par
              </h4>
              <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-mono">
                Tema I · §4.2
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs space-y-1">
                <span className="text-slate-500 dark:text-slate-400">Número real (base 10)</span>
                <input
                  type="text"
                  value={decimalInput}
                  onChange={(e) => setDecimalInput(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg font-mono text-xs bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </label>
              <label className="text-xs space-y-1">
                <span className="text-slate-500 dark:text-slate-400">Cifras significativas: {sigFigs}</span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={sigFigs}
                  onChange={(e) => setSigFigs(Number(e.target.value))}
                  className="w-full mt-2 accent-cyan-500"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Redondeo al par ({sigFigs} c.s.)</span>
                <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">{roundedEven}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Parte entera bin / hex</span>
                <span className="font-mono text-xs text-cyan-600 dark:text-cyan-300">
                  0b{intPart.toString(2)} · 0x{intPart.toString(16).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="space-y-1 text-[11px] font-mono">
              <div className="flex flex-wrap gap-1">
                <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300" title="Signo (1 bit)">
                  s={ieee.sign}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300" title="Exponente con sesgo 127 (8 bits)">
                  E={ieee.exponent} (e={ieee.expVal})
                </span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 break-all" title="Mantisa fraccionaria (23 bits)">
                  M={ieee.mantissa.slice(0, 12)}…
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-sans">
                Prueba <code className="font-mono">1.25</code> vs <code className="font-mono">1.35</code> con 2 c.s. para comprobar el empate al par más cercano, o <code className="font-mono">0.1</code> para ver su mantisa periódica.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
