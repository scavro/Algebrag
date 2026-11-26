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

export const VisualizerTema4: React.FC<Props> = ({ isDark }) => {
  // Overdetermined system A x ≈ b in R^3 where t = (-1, 0, 1), A = [[1, -1], [1, 0], [1, 1]]
  // Columns of A are ALREADY orthogonal: a1 = (1,1,1), a2 = (-1,0,1)!
  const [b1, setB1] = useState(0.6);
  const [b2, setB2] = useState(1.1);
  const [b3, setB3] = useState(2.5);
  const [trialOffset, setTrialOffset] = useState(0.0);

  const lsData = useMemo(() => {
    // Fit y ≈ x0 + x1 * t at t = -1, 0, 1
    // q1 = (1,1,1)/sqrt(3), q2 = (-1,0,1)/sqrt(2)
    const x0Hat = (b1 + b2 + b3) / 3;
    const x1Hat = (-b1 + b3) / 2;

    const proj: [number, number, number] = [
      x0Hat - x1Hat,
      x0Hat,
      x0Hat + x1Hat,
    ];
    const bVec: [number, number, number] = [b1, b2, b3];

    const trialX0 = x0Hat + trialOffset;
    const trialVec: [number, number, number] = [
      trialX0 - x1Hat,
      trialX0,
      trialX0 + x1Hat,
    ];

    const minErrSq =
      (b1 - proj[0]) ** 2 + (b2 - proj[1]) ** 2 + (b3 - proj[2]) ** 2;
    const trialErrSq =
      (b1 - trialVec[0]) ** 2 + (b2 - trialVec[1]) ** 2 + (b3 - trialVec[2]) ** 2;

    return { x0Hat, x1Hat, proj, bVec, trialVec, minErrSq, trialErrSq };
  }, [b1, b2, b3, trialOffset]);

  const buildScene = useCallback(
    ({ scene, isDark: dark }: { scene: THREE.Scene; isDark: boolean }) => {
      addAxesAndGrid(scene, dark, 3);

      // Plane col(A) spanned by q1=(1,1,1)/sqrt(3) and q2=(-1,0,1)/sqrt(2)
      const q1 = [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)];
      const q2 = [-1 / Math.sqrt(2), 0, 1 / Math.sqrt(2)];
      const s = 2.8;
      const p00 = mathToThree(-s * q1[0] - s * q2[0], -s * q1[1] - s * q2[1], -s * q1[2] - s * q2[2]);
      const p10 = mathToThree(s * q1[0] - s * q2[0], s * q1[1] - s * q2[1], s * q1[2] - s * q2[2]);
      const p11 = mathToThree(s * q1[0] + s * q2[0], s * q1[1] + s * q2[1], s * q1[2] + s * q2[2]);
      const p01 = mathToThree(-s * q1[0] + s * q2[0], -s * q1[1] + s * q2[1], -s * q1[2] + s * q2[2]);

      const planeGeo = new THREE.BufferGeometry();
      planeGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [
            p00.x, p00.y, p00.z, p10.x, p10.y, p10.z, p11.x, p11.y, p11.z,
            p00.x, p00.y, p00.z, p11.x, p11.y, p11.z, p01.x, p01.y, p01.z,
          ],
          3,
        ),
      );
      scene.add(
        new THREE.Mesh(
          planeGeo,
          new THREE.MeshBasicMaterial({
            color: 0x10b981,
            transparent: true,
            opacity: dark ? 0.17 : 0.24,
            side: THREE.DoubleSide,
          }),
        ),
      );

      // Vector b (cyan), Optimal projection A x_hat (emerald), and optional sub-optimal Ax (amber)
      scene.add(createVectorArrow(lsData.bVec, 0x38bdf8));
      scene.add(createVectorArrow(lsData.proj, 0x34d399));

      // Perpendicular residual segment b -> proj
      const perpGeo = new THREE.BufferGeometry().setFromPoints([
        mathToThree(...lsData.proj),
        mathToThree(...lsData.bVec),
      ]);
      const perpLine = new THREE.Line(
        perpGeo,
        new THREE.LineBasicMaterial({ color: 0xfb7185 }),
      );
      scene.add(perpLine);

      if (Math.abs(trialOffset) > 0.02) {
        scene.add(createVectorArrow(lsData.trialVec, 0xfbbf24));
        const trialLineGeo = new THREE.BufferGeometry().setFromPoints([
          mathToThree(...lsData.trialVec),
          mathToThree(...lsData.bVec),
        ]);
        const trialLine = new THREE.Line(
          trialLineGeo,
          new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.14, gapSize: 0.08 }),
        );
        trialLine.computeLineDistances();
        scene.add(trialLine);
      }
    },
    [lsData, trialOffset],
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-3">
        <OrbitThreeStage
          isDark={isDark}
          height={365}
          buildScene={buildScene}
          legend={[
            { color: '#10b981', label: 'Subespacio col(A) = col(Q)' },
            { color: '#38bdf8', label: 'Vector de datos b ∉ col(A)' },
            { color: '#34d399', label: 'Óptimo QR: A x̂ = QQᵀb' },
            { color: '#fb7185', label: 'Residuo mínimo ortogonal' },
          ]}
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between"><span>Dato b₁ (t=-1)</span><span className="font-mono">{b1.toFixed(1)}</span></div>
            <input type="range" min={-1} max={3} step={0.1} value={b1} onChange={(e) => setB1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between"><span>Dato b₂ (t=0)</span><span className="font-mono">{b2.toFixed(1)}</span></div>
            <input type="range" min={-1} max={3} step={0.1} value={b2} onChange={(e) => setB2(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between"><span>Dato b₃ (t=1)</span><span className="font-mono">{b3.toFixed(1)}</span></div>
            <input type="range" min={-1} max={3} step={0.1} value={b3} onChange={(e) => setB3(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between"><span>Desviar x₀</span><span className="font-mono text-amber-500">{trialOffset.toFixed(1)}</span></div>
            <input type="range" min={-1.2} max={1.2} step={0.1} value={trialOffset} onChange={(e) => setTrialOffset(Number(e.target.value))} className="w-full accent-amber-500" />
          </label>
        </div>
      </div>

      {/* 2D Linear Regression Twin View + R x_hat = Q^T b */}
      <div className="lg:col-span-5 space-y-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Vista Dual 2D · Recta de Regresión por QR
            </h4>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              ||Ax̂ - b||² = {lsData.minErrSq.toFixed(3)}
            </span>
          </div>

          <svg viewBox="-1.6 -1.4 3.2 4.8" className="w-full h-44 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <line x1="-1.5" y1="2.8" x2="1.5" y2="2.8" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="0.03" />
            <line x1="0" y1="-1.2" x2="0" y2="3.2" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="0.03" />

            {/* Optimal regression line (flip y for SVG: ySvg = 2.8 - y) */}
            <line
              x1="-1.3"
              y1={2.8 - (lsData.x0Hat - 1.3 * lsData.x1Hat)}
              x2="1.3"
              y2={2.8 - (lsData.x0Hat + 1.3 * lsData.x1Hat)}
              stroke="#10b981"
              strokeWidth="0.07"
            />

            {Math.abs(trialOffset) > 0.02 && (
              <line
                x1="-1.3"
                y1={2.8 - (lsData.x0Hat + trialOffset - 1.3 * lsData.x1Hat)}
                x2="1.3"
                y2={2.8 - (lsData.x0Hat + trialOffset + 1.3 * lsData.x1Hat)}
                stroke="#fbbf24"
                strokeWidth="0.05"
                strokeDasharray="0.1 0.08"
              />
            )}

            {[
              { t: -1, y: b1, fit: lsData.proj[0] },
              { t: 0, y: b2, fit: lsData.proj[1] },
              { t: 1, y: b3, fit: lsData.proj[2] },
            ].map((pt, i) => (
              <g key={i}>
                <line
                  x1={pt.t}
                  y1={2.8 - pt.y}
                  x2={pt.t}
                  y2={2.8 - pt.fit}
                  stroke="#fb7185"
                  strokeWidth="0.05"
                />
                <circle cx={pt.t} cy={2.8 - pt.y} r="0.09" fill="#38bdf8" />
                <circle cx={pt.t} cy={2.8 - pt.fit} r="0.065" fill="#10b981" />
              </g>
            ))}
          </svg>

          <div className="text-xs space-y-1.5">
            <MathFormula
              display
              latex={`R\\hat{x} = Q^T b \\implies \\begin{bmatrix} \\sqrt{3} & 0 \\\\ 0 & \\sqrt{2} \\end{bmatrix} \\begin{bmatrix} \\hat{x}_0 \\\\ \\hat{x}_1 \\end{bmatrix} = Q^T b \\implies \\hat{y}(t) = ${lsData.x0Hat.toFixed(2)} ${lsData.x1Hat >= 0 ? '+' : ''} ${lsData.x1Hat.toFixed(2)}t`}
            />
            {Math.abs(trialOffset) > 0.02 && (
              <p className="text-[11px] text-amber-600 dark:text-amber-300 font-mono">
                Al desviar del pie ortogonal: ||Ax - b||² sube de {lsData.minErrSq.toFixed(3)} a{' '}
                {lsData.trialErrSq.toFixed(3)}.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
