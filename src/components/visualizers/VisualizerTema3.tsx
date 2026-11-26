import React, { useCallback, useState } from 'react';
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

const MATRIX_PRESETS = [
  {
    name: 'Estiramiento diagonal (det = 3)',
    M: [
      [1.8, 0, 0],
      [0, 1.2, 0],
      [0, 0, 1.388],
    ],
    eigDirs: [
      [2.2, 0, 0],
      [0, 2.0, 0],
      [0, 0, 2.0],
    ] as [number, number, number][],
    det: 3.0,
    note: 'Las 3 aristas se estiran sobre los ejes canónicos (autovectores) sin cizalla; el volumen se triplica.',
  },
  {
    name: 'Cizalla + Escala (det = 2)',
    M: [
      [1.5, 0.8, 0],
      [0, 1.333, 0],
      [0, 0, 1.0],
    ],
    eigDirs: [
      [2.3, 0, 0],
      [0, 0, 2.1],
    ] as [number, number, number][],
    det: 2.0,
    note: 'Inclina el cubo en un paralelepípedo oblicuo y multiplica su volumen por 2.',
  },
  {
    name: 'Reflexión (det = -1.5, invierte orientación)',
    M: [
      [-1.5, 0, 0],
      [0, 1.0, 0],
      [0, 0, 1.0],
    ],
    eigDirs: [
      [2.2, 0, 0],
      [0, 2.0, 0],
      [0, 0, 2.0],
    ] as [number, number, number][],
    det: -1.5,
    note: 'det A < 0: el volumen geométrico es |det A| = 1.5, pero el cubo queda reflejado como en un espejo.',
  },
  {
    name: 'Colapso singular al plano (det = 0, rg = 2)',
    M: [
      [1.4, 0.4, 0.5],
      [0.2, 1.3, 0.5],
      [0, 0, 0],
    ],
    eigDirs: [[1.9, 0.7, 0]] as [number, number, number][],
    det: 0.0,
    note: 'det A = 0: todo R³ se aplasta contra el plano z = 0 (volumen 3D nulo y dim(ker A) = 1).',
  },
];

export const VisualizerTema3: React.FC<Props> = ({ isDark }) => {
  const [mode, setMode] = useState<'volumen' | 'cuadratica'>('volumen');
  const [presetIdx, setPresetIdx] = useState(1);
  const [interp, setInterp] = useState(1);
  const [qA, setQA] = useState(1.0);
  const [qB, setQB] = useState(0.0);
  const [qC, setQC] = useState(-1.0);

  const preset = MATRIX_PRESETS[presetIdx];

  const applyInterp = useCallback(
    (x: number, y: number, z: number): [number, number, number] => {
      const M = preset.M;
      // (1 - t) I + t M
      const t = interp;
      const nx = (1 - t) * x + t * (M[0][0] * x + M[0][1] * y + M[0][2] * z);
      const ny = (1 - t) * y + t * (M[1][0] * x + M[1][1] * y + M[1][2] * z);
      const nz = (1 - t) * z + t * (M[2][0] * x + M[2][1] * y + M[2][2] * z);
      return [nx, ny, nz];
    },
    [preset, interp],
  );

  const buildScene = useCallback(
    ({ scene, isDark: dark }: { scene: THREE.Scene; isDark: boolean }) => {
      addAxesAndGrid(scene, dark, 3);

      if (mode === 'volumen') {
        // Parallelepiped vertices from unit cube [0,1]^3
        const unitVerts: [number, number, number][] = [
          [0, 0, 0],
          [1, 0, 0],
          [1, 1, 0],
          [0, 1, 0],
          [0, 0, 1],
          [1, 0, 1],
          [1, 1, 1],
          [0, 1, 1],
        ];
        const tv = unitVerts.map(([x, y, z]) => {
          const [tx, ty, tz] = applyInterp(x, y, z);
          return mathToThree(tx, ty, tz);
        });

        const faces = [
          [0, 1, 2], [0, 2, 3],
          [4, 6, 5], [4, 7, 6],
          [0, 4, 5], [0, 5, 1],
          [2, 6, 7], [2, 7, 3],
          [0, 3, 7], [0, 7, 4],
          [1, 5, 6], [1, 6, 2],
        ];
        const posArr: number[] = [];
        faces.forEach(([a, b, c]) => {
          posArr.push(tv[a].x, tv[a].y, tv[a].z, tv[b].x, tv[b].y, tv[b].z, tv[c].x, tv[c].y, tv[c].z);
        });
        const geom = new THREE.BufferGeometry();
        geom.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
        geom.computeVertexNormals();

        const boxColor = preset.det < 0 ? 0xfb7185 : preset.det === 0 ? 0xfbbf24 : 0x38bdf8;
        const mesh = new THREE.Mesh(
          geom,
          new THREE.MeshStandardMaterial({
            color: boxColor,
            transparent: true,
            opacity: 0.42,
            side: THREE.DoubleSide,
          }),
        );
        scene.add(mesh);

        // Edges
        const edgePairs = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
        edgePairs.forEach(([i, j]) => {
          const eg = new THREE.BufferGeometry().setFromPoints([tv[i], tv[j]]);
          scene.add(new THREE.Line(eg, new THREE.LineBasicMaterial({ color: boxColor })));
        });

        // Column images e1, e2, e3
        scene.add(createVectorArrow(applyInterp(1, 0, 0), 0xf87171));
        scene.add(createVectorArrow(applyInterp(0, 1, 0), 0x4ade80));
        scene.add(createVectorArrow(applyInterp(0, 0, 1), 0x60a5fa));

        // Invariant eigenspace lines in gold
        preset.eigDirs.forEach((d) => {
          const lineG = new THREE.BufferGeometry().setFromPoints([
            mathToThree(-d[0], -d[1], -d[2]),
            mathToThree(d[0], d[1], d[2]),
          ]);
          const line = new THREE.Line(
            lineG,
            new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.16, gapSize: 0.08 }),
          );
          line.computeLineDistances();
          scene.add(line);
        });
      } else {
        // 3D Surface of Quadratic Form f(x,y) = qA x^2 + 2 qB xy + qC y^2
        const segs = 40;
        const range = 1.65;
        const positions: number[] = [];
        const colors: number[] = [];
        const indices: number[] = [];

        for (let i = 0; i <= segs; i++) {
          const x = -range + (2 * range * i) / segs;
          for (let j = 0; j <= segs; j++) {
            const y = -range + (2 * range * j) / segs;
            const fVal = (qA * x * x + 2 * qB * x * y + qC * y * y) * 0.45;
            const p = mathToThree(x, y, Math.max(-2.6, Math.min(2.6, fVal)));
            positions.push(p.x, p.y, p.z);

            const c = new THREE.Color();
            const t = Math.max(0, Math.min(1, (fVal + 1.5) / 3.0));
            c.setHSL(0.58 - t * 0.48, 0.85, 0.55);
            colors.push(c.r, c.g, c.b);
          }
        }

        for (let i = 0; i < segs; i++) {
          for (let j = 0; j < segs; j++) {
            const a = i * (segs + 1) + j;
            const b = a + 1;
            const c = (i + 1) * (segs + 1) + j;
            const d = c + 1;
            indices.push(a, b, d, a, d, c);
          }
        }

        const surfGeo = new THREE.BufferGeometry();
        surfGeo.setIndex(indices);
        surfGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        surfGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        surfGeo.computeVertexNormals();

        scene.add(
          new THREE.Mesh(
            surfGeo,
            new THREE.MeshStandardMaterial({
              vertexColors: true,
              side: THREE.DoubleSide,
              roughness: 0.35,
              transparent: true,
              opacity: 0.88,
            }),
          ),
        );
      }
    },
    [mode, applyInterp, preset, qA, qB, qC],
  );

  const detQuad = qA * qC - qB * qB;
  const quadType =
    detQuad > 0 && qA > 0
      ? 'Definida positiva (cuenco / mínimo estricto)'
      : detQuad > 0 && qA < 0
      ? 'Definida negativa (cúpula / máximo estricto)'
      : detQuad < 0
      ? 'Indefinida (silla de montar hiperbólica)'
      : 'Semidefinida / degenerada (canal parabólico)';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('volumen')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            mode === 'volumen'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Modo 1 · Paralelepípedo 3D, |det A| y Autovectores
        </button>
        <button
          type="button"
          onClick={() => setMode('cuadratica')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            mode === 'cuadratica'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Modo 2 · Superficie 3D de Forma Cuadrática f(u) = uᵀAu
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <OrbitThreeStage
            isDark={isDark}
            height={365}
            buildScene={buildScene}
            legend={
              mode === 'volumen'
                ? [
                    { color: '#38bdf8', label: 'Volumen transformado A([0,1]³)' },
                    { color: '#fbbf24', label: 'Rectas invariantes (autoespacios)' },
                    { color: '#f87171', label: 'Columna Ae₁' },
                    { color: '#4ade80', label: 'Columna Ae₂' },
                  ]
                : [
                    { color: '#38bdf8', label: 'Valores bajos / negativos de uᵀAu' },
                    { color: '#fbbf24', label: 'Crecimiento positivo de uᵀAu' },
                  ]
            }
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          {mode === 'volumen' ? (
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                Transformación Lineal y Determinante
              </h4>
              <div className="space-y-1.5">
                {MATRIX_PRESETS.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPresetIdx(idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs border transition cursor-pointer ${
                      presetIdx === idx
                        ? 'bg-amber-500/15 border-amber-500/60 text-amber-700 dark:text-amber-300 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
              <label className="block text-xs space-y-1 pt-1">
                <div className="flex justify-between font-medium">
                  <span>Interpolación I₃ → A</span>
                  <span className="font-mono text-amber-500">{Math.round(interp * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={interp}
                  onChange={(e) => setInterp(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </label>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{preset.note}</p>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                Matriz Simétrica y Relieve 3D
              </h4>
              <MathFormula
                display
                latex={`f(x,y) = ${qA.toFixed(1)}x^2 ${2 * qB >= 0 ? '+' : ''} ${(2 * qB).toFixed(1)}xy ${qC >= 0 ? '+' : ''} ${qC.toFixed(1)}y^2`}
              />
              <div className="space-y-2 text-xs">
                <label className="block">
                  <div className="flex justify-between">
                    <span>Diagonal a₁₁ (x²)</span>
                    <span className="font-mono">{qA.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-2}
                    max={2}
                    step={0.2}
                    value={qA}
                    onChange={(e) => setQA(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between">
                    <span>Entrada simétrica a₁₂ = a₂₁ (mitad de xy)</span>
                    <span className="font-mono">{qB.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-1.6}
                    max={1.6}
                    step={0.2}
                    value={qB}
                    onChange={(e) => setQB(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between">
                    <span>Diagonal a₂₂ (y²)</span>
                    <span className="font-mono">{qC.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-2}
                    max={2}
                    step={0.2}
                    value={qC}
                    onChange={(e) => setQC(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </label>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                <strong>Clasificación:</strong> {quadType} (<MathFormula latex={`\\det A = ${detQuad.toFixed(2)}`} />)
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
