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

type Vec3 = [number, number, number];

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: Vec3) => Math.sqrt(dot(a, a));
const scale = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const VisualizerTema2: React.FC<Props> = ({ isDark }) => {
  const [v2Angle, setV2Angle] = useState(38);
  const [vecX, setVecX] = useState<Vec3>([1.4, 2.0, 2.2]);
  const [selectedSlice, setSelectedSlice] = useState(0);

  const calc = useMemo(() => {
    const v1: Vec3 = [2.2, 0.4, 0.3];
    const rad = (v2Angle * Math.PI) / 180;
    const v2: Vec3 = [2.0 * Math.cos(rad), 2.2 * Math.sin(rad), 0.7];

    const n1 = norm(v1);
    const q1: Vec3 = scale(v1, 1 / n1);
    const projV2OnQ1 = scale(q1, dot(q1, v2));
    const u2: Vec3 = sub(v2, projV2OnQ1);
    const n2 = Math.max(1e-5, norm(u2));
    const q2: Vec3 = scale(u2, 1 / n2);

    // Orthogonal projection of vecX onto U = <q1, q2>
    const c1 = dot(q1, vecX);
    const c2 = dot(q2, vecX);
    const projX = add(scale(q1, c1), scale(q2, c2));
    const residual = sub(vecX, projX);

    return { v1, v2, q1, q2, u2, projX, residual, c1, c2 };
  }, [v2Angle, vecX]);

  const buildScene = useCallback(
    ({ scene, isDark: dark }: { scene: THREE.Scene; isDark: boolean }) => {
      addAxesAndGrid(scene, dark, 3);

      // Subspace plane spanned by q1, q2
      const planeGeom = new THREE.BufferGeometry();
      const s = 2.7;
      const p00 = mathToThree(
        -s * calc.q1[0] - s * calc.q2[0],
        -s * calc.q1[1] - s * calc.q2[1],
        -s * calc.q1[2] - s * calc.q2[2],
      );
      const p10 = mathToThree(
        s * calc.q1[0] - s * calc.q2[0],
        s * calc.q1[1] - s * calc.q2[1],
        s * calc.q1[2] - s * calc.q2[2],
      );
      const p11 = mathToThree(
        s * calc.q1[0] + s * calc.q2[0],
        s * calc.q1[1] + s * calc.q2[1],
        s * calc.q1[2] + s * calc.q2[2],
      );
      const p01 = mathToThree(
        -s * calc.q1[0] + s * calc.q2[0],
        -s * calc.q1[1] + s * calc.q2[1],
        -s * calc.q1[2] + s * calc.q2[2],
      );

      const verts = new Float32Array([
        p00.x, p00.y, p00.z,
        p10.x, p10.y, p10.z,
        p11.x, p11.y, p11.z,
        p00.x, p00.y, p00.z,
        p11.x, p11.y, p11.z,
        p01.x, p01.y, p01.z,
      ]);
      planeGeom.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      planeGeom.computeVertexNormals();
      const planeMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: dark ? 0.16 : 0.22,
        side: THREE.DoubleSide,
      });
      scene.add(new THREE.Mesh(planeGeom, planeMat));

      // Original basis v1, v2 (violet)
      scene.add(createVectorArrow(calc.v1, 0xa78bfa));
      scene.add(createVectorArrow(calc.v2, 0xa78bfa));

      // Orthonormal basis q1, q2 (gold)
      scene.add(createVectorArrow(calc.q1, 0xfbbf24));
      scene.add(createVectorArrow(calc.q2, 0xfbbf24));

      // External vector x (cyan), projection on plane (emerald), orthogonal drop line (rose)
      scene.add(createVectorArrow(vecX, 0x38bdf8));
      scene.add(createVectorArrow(calc.projX, 0x34d399));

      const dropGeo = new THREE.BufferGeometry().setFromPoints([
        mathToThree(calc.projX[0], calc.projX[1], calc.projX[2]),
        mathToThree(vecX[0], vecX[1], vecX[2]),
      ]);
      const dropLine = new THREE.Line(
        dropGeo,
        new THREE.LineDashedMaterial({ color: 0xfb7185, dashSize: 0.14, gapSize: 0.08 }),
      );
      dropLine.computeLineDistances();
      scene.add(dropLine);
    },
    [calc, vecX],
  );

  const tensor3D = [
    [
      [1, 0, -2],
      [3, 4, 1],
    ],
    [
      [0, 5, 2],
      [-1, 2, 7],
    ],
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-3">
        <OrbitThreeStage
          isDark={isDark}
          height={370}
          buildScene={buildScene}
          legend={[
            { color: '#a78bfa', label: 'Base inicial (v₁, v₂)' },
            { color: '#fbbf24', label: 'Base ortonormal Gram-Schmidt (q₁, q₂)' },
            { color: '#38bdf8', label: 'Vector externo x' },
            { color: '#34d399', label: 'Proyección proy_U(x) = QQ^T x' },
            { color: '#fb7185', label: 'Residuo ortogonal x - proy_U(x)' },
          ]}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Ángulo entre v₁ y v₂</span>
              <span className="font-mono text-violet-500">{v2Angle}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={135}
              value={v2Angle}
              onChange={(e) => setV2Angle(Number(e.target.value))}
              className="w-full accent-violet-500"
            />
          </label>
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Altura z de x</span>
              <span className="font-mono text-cyan-500">{vecX[2].toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-2.2}
              max={2.6}
              step={0.2}
              value={vecX[2]}
              onChange={(e) => setVecX([vecX[0], vecX[1], Number(e.target.value)])}
              className="w-full accent-cyan-500"
            />
          </label>
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Coordenada x₁ de x</span>
              <span className="font-mono text-cyan-500">{vecX[0].toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-2.0}
              max={2.5}
              step={0.2}
              value={vecX[0]}
              onChange={(e) => setVecX([Number(e.target.value), vecX[1], vecX[2]])}
              className="w-full accent-cyan-500"
            />
          </label>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        {/* Live Orthogonal Decomposition Card */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-2.5">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            Comprobación Pitagórica en Vivo
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Incluso si cambias el ángulo entre <MathFormula latex="v_1" /> y <MathFormula latex="v_2" />, Gram-Schmidt genera los mismos ejes ortonormales del plano <MathFormula latex="U" /> y mantiene el residuo perpendicular (<MathFormula latex="q_i^T r = 0" />):
          </p>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-500">||x||²</div>
              <div className="text-cyan-600 dark:text-cyan-300 font-bold">{dot(vecX, vecX).toFixed(2)}</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-500">||proy_U(x)||²</div>
              <div className="text-emerald-600 dark:text-emerald-400 font-bold">
                {dot(calc.projX, calc.projX).toFixed(2)}
              </div>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-500">||residuo||²</div>
              <div className="text-rose-600 dark:text-rose-400 font-bold">
                {dot(calc.residual, calc.residual).toFixed(2)}
              </div>
            </div>
          </div>
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Verificación q₁ᵀ·q₂ = {Math.abs(dot(calc.q1, calc.q2)).toFixed(4)} · q₁ᵀ·residuo ={' '}
            {Math.abs(dot(calc.q1, calc.residual)).toFixed(4)}
          </div>
        </div>

        {/* Interactive 3rd-Order Tensor Slice Explorer */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Explorador 2D de Tensor de Orden 3 (2×2×3)
            </h4>
            <div className="flex gap-1">
              {[0, 1].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedSlice(idx)}
                  className={`px-2 py-0.5 rounded text-xs font-mono cursor-pointer transition ${
                    selectedSlice === idx
                      ? 'bg-violet-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  i₁ = {idx + 1}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Notación de corchetes anidados UNED (índices desde <MathFormula latex="1" /> en <MathFormula latex="\mathbb{N}_2 \times \mathbb{N}_2 \times \mathbb{N}_3" />):
          </p>
          <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 font-mono text-[11px] text-violet-700 dark:text-violet-300 overflow-x-auto">
            T = [[[1, 0, -2], [3, 4, 1]], [[0, 5, 2], [-1, 2, 7]]]
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-xs text-center">
            {tensor3D[selectedSlice].map((row, rIdx) =>
              row.map((val, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/30 text-slate-800 dark:text-slate-100"
                >
                  <span className="block text-[10px] text-slate-500">
                    t_{'{'}{selectedSlice + 1},{rIdx + 1},{cIdx + 1}{'}'}
                  </span>
                  <span className="font-bold">{val}</span>
                </div>
              )),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
