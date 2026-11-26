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

export const VisualizerTema5: React.FC<Props> = ({ isDark }) => {
  // Stage slider from 0 (Unit Sphere) -> 1 (V^T rotation) -> 2 (Sigma stretch) -> 3 (U rotation)
  const [svdStage, setSvdStage] = useState(3.0);
  const [sigma1, setSigma1] = useState(2.2);
  const [sigma2, setSigma2] = useState(1.2);
  const [sigma3, setSigma3] = useState(0.5);
  const [rankK, setRankK] = useState(2);

  const transformPoint = useCallback(
    (x: number, y: number, z: number): [number, number, number] => {
      let v = new THREE.Vector3(x, y, z);

      // Stage 0 -> 1: Rotate by V^T (around Z by -35 deg)
      const t1 = Math.max(0, Math.min(1, svdStage));
      v.applyAxisAngle(new THREE.Vector3(0, 0, 1), -0.61 * t1);

      // Stage 1 -> 2: Stretch by Sigma
      const t2 = Math.max(0, Math.min(1, svdStage - 1));
      v.set(
        v.x * (1 + t2 * (sigma1 - 1)),
        v.y * (1 + t2 * (sigma2 - 1)),
        v.z * (1 + t2 * (sigma3 - 1)),
      );

      // Stage 2 -> 3: Rotate by U (around Y and X)
      const t3 = Math.max(0, Math.min(1, svdStage - 2));
      v.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.52 * t3);
      v.applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.38 * t3);

      return [v.x, v.y, v.z];
    },
    [svdStage, sigma1, sigma2, sigma3],
  );

  const buildScene = useCallback(
    ({ scene, isDark: dark }: { scene: THREE.Scene; isDark: boolean }) => {
      addAxesAndGrid(scene, dark, 3);

      // Parametric sphere -> ellipsoid mesh
      const uSegs = 32;
      const vSegs = 20;
      const positions: number[] = [];
      const indices: number[] = [];

      for (let i = 0; i <= vSegs; i++) {
        const phi = (Math.PI * i) / vSegs;
        for (let j = 0; j <= uSegs; j++) {
          const theta = (2 * Math.PI * j) / uSegs;
          const sx = Math.sin(phi) * Math.cos(theta);
          const sy = Math.sin(phi) * Math.sin(theta);
          const sz = Math.cos(phi);
          const [tx, ty, tz] = transformPoint(sx, sy, sz);
          const p = mathToThree(tx, ty, tz);
          positions.push(p.x, p.y, p.z);
        }
      }

      for (let i = 0; i < vSegs; i++) {
        for (let j = 0; j < uSegs; j++) {
          const a = i * (uSegs + 1) + j;
          const b = a + 1;
          const c = (i + 1) * (uSegs + 1) + j;
          const d = c + 1;
          indices.push(a, b, d, a, d, c);
        }
      }

      const geom = new THREE.BufferGeometry();
      geom.setIndex(indices);
      geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geom.computeVertexNormals();

      scene.add(
        new THREE.Mesh(
          geom,
          new THREE.MeshStandardMaterial({
            color: 0xf43f5e,
            transparent: true,
            opacity: 0.34,
            roughness: 0.3,
            side: THREE.DoubleSide,
          }),
        ),
      );
      scene.add(
        new THREE.Mesh(
          geom,
          new THREE.MeshBasicMaterial({
            color: dark ? 0xfda4af : 0xe11d48,
            wireframe: true,
            transparent: true,
            opacity: 0.35,
          }),
        ),
      );

      // Right singular vectors v1, v2, v3 mapped through current stage -> become sigma_i u_i!
      const v1Init: [number, number, number] = [Math.cos(0.61), Math.sin(0.61), 0];
      const v2Init: [number, number, number] = [-Math.sin(0.61), Math.cos(0.61), 0];
      const v3Init: [number, number, number] = [0, 0, 1];

      scene.add(createVectorArrow(transformPoint(...v1Init), 0xfbbf24));
      scene.add(createVectorArrow(transformPoint(...v2Init), 0x38bdf8));
      scene.add(createVectorArrow(transformPoint(...v3Init), 0x34d399));
    },
    [transformPoint],
  );

  // Synthetic 8x8 pattern decomposed into 3 rank-1 components for interactive Eckart-Young demo
  const lowRankDemo = useMemo(() => {
    const u1 = [1, 1, 1, 1, -1, -1, -1, -1];
    const v1 = [1, 1, 1, 1, -1, -1, -1, -1];
    const u2 = [1, 1, -1, -1, -1, -1, 1, 1];
    const v2 = [1, -1, -1, 1, 1, -1, -1, 1];
    const u3 = [1, -1, 1, -1, 1, -1, 1, -1];
    const v3 = [-1, 1, -1, 1, -1, 1, -1, 1];
    const s = [6.0, 3.0, 1.2];

    const grid: number[][] = [];
    for (let i = 0; i < 8; i++) {
      const row: number[] = [];
      for (let j = 0; j < 8; j++) {
        let val = 0;
        if (rankK >= 1) val += (s[0] * u1[i] * v1[j]) / 8;
        if (rankK >= 2) val += (s[1] * u2[i] * v2[j]) / 8;
        if (rankK >= 3) val += (s[2] * u3[i] * v3[j]) / 8;
        row.push(val);
      }
      grid.push(row);
    }
    const totalEnergy = s[0] ** 2 + s[1] ** 2 + s[2] ** 2;
    const keptEnergy = s.slice(0, rankK).reduce((acc, v) => acc + v * v, 0);
    return { grid, pct: (100 * keptEnergy) / totalEnergy };
  }, [rankK]);

  const stageName =
    svdStage < 0.5
      ? '0 · Esfera unidad inicial'
      : svdStage < 1.5
      ? '1 · Rotación de entrada Vᵀ (alinea vᵢ con ejes)'
      : svdStage < 2.5
      ? '2 · Escalado puro Σ (estira por σ₁, σ₂, σ₃)'
      : '3 · Rotación de salida U (elipsoide final A = UΣVᵀ)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-3">
        <OrbitThreeStage
          isDark={isDark}
          height={370}
          buildScene={buildScene}
          legend={[
            { color: '#fbbf24', label: `Semieje mayor σ₁u₁ (σ₁=${sigma1.toFixed(1)})` },
            { color: '#38bdf8', label: `Semieje medio σ₂u₂ (σ₂=${sigma2.toFixed(1)})` },
            { color: '#34d399', label: `Semieje menor σ₃u₃ (σ₃=${sigma3.toFixed(1)})` },
          ]}
        />
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-800 dark:text-slate-200">
              <span>Secuencia geométrica SVD: {stageName}</span>
              <span className="font-mono text-rose-500">Etapa {svdStage.toFixed(1)} / 3</span>
            </div>
            <input
              type="range"
              min={0}
              max={3}
              step={0.05}
              value={svdStage}
              onChange={(e) => setSvdStage(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </label>
          <div className="grid grid-cols-3 gap-3">
            <label>
              <div className="flex justify-between"><span>σ₁</span><span className="font-mono">{sigma1.toFixed(1)}</span></div>
              <input type="range" min={0.4} max={2.6} step={0.1} value={sigma1} onChange={(e) => setSigma1(Number(e.target.value))} className="w-full accent-amber-500" />
            </label>
            <label>
              <div className="flex justify-between"><span>σ₂</span><span className="font-mono">{sigma2.toFixed(1)}</span></div>
              <input type="range" min={0} max={2.2} step={0.1} value={sigma2} onChange={(e) => setSigma2(Number(e.target.value))} className="w-full accent-cyan-500" />
            </label>
            <label>
              <div className="flex justify-between"><span>σ₃ (pon 0 → rg 2)</span><span className="font-mono">{sigma3.toFixed(1)}</span></div>
              <input type="range" min={0} max={1.8} step={0.1} value={sigma3} onChange={(e) => setSigma3(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
          </div>
        </div>
      </div>

      {/* 2D Low-Rank Approximation (Eckart-Young / LoRA intuition) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Compresión SVD de Rango k (Eckart-Young)
            </h4>
            <span className="text-xs font-mono text-rose-500 font-semibold">
              Energía: {lowRankDemo.pct.toFixed(1)}%
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Truncar <MathFormula latex="A_k = \sum_{i=1}^k \sigma_i u_i v_i^T" /> retiene los rasgos dominantes con muchos menos parámetros (fundamento directo de PCA y LoRA):
          </p>
          <div className="flex gap-2">
            {[1, 2, 3].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setRankK(k)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer transition ${
                  rankK === k
                    ? 'bg-rose-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                Rango k = {k} {k === 3 ? '(Exacta)' : ''}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-8 gap-1 p-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {lowRankDemo.grid.flatMap((row, i) =>
              row.map((val, j) => {
                const normVal = Math.max(-1, Math.min(1, val));
                const bg =
                  normVal >= 0
                    ? `rgba(56, 189, 248, ${0.18 + 0.75 * normVal})`
                    : `rgba(244, 63, 94, ${0.18 + 0.75 * Math.abs(normVal)})`;
                return (
                  <div
                    key={`${i}-${j}`}
                    className="aspect-square rounded-sm"
                    style={{ backgroundColor: bg }}
                    title={`(${i + 1},${j + 1}) = ${val.toFixed(2)}`}
                  />
                );
              }),
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Con solo <strong>k = 1</strong> valor singular (<MathFormula latex="\sigma_1 = 6" />) ya capturas el <strong>78.2%</strong> de la norma cuadrática de toda la matriz <MathFormula latex="8\times 8" />.
          </p>
        </div>
      </div>
    </div>
  );
};
