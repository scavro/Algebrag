import React, { useCallback } from 'react';
import * as THREE from 'three';
import {
  ArrowRight,
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { ALL_EXERCISES } from '../data/exercises';
import { TopicId } from '../types';
import { OrbitThreeStage, addAxesAndGrid, createVectorArrow, mathToThree } from './visualizers/OrbitThreeStage';

interface Props {
  isDark: boolean;
  completedIds: string[];
  examCount: number;
  onSelectTopic: (id: TopicId) => void;
  onGoExams: () => void;
}

export const HomeOverview: React.FC<Props> = ({
  isDark,
  completedIds,
  examCount,
  onSelectTopic,
  onGoExams,
}) => {
  const buildHeroScene = useCallback(
    ({ scene, isDark: dark }: { scene: THREE.Scene; isDark: boolean }) => {
      addAxesAndGrid(scene, dark, 3);

      // Sleek 3Blue1Brown-style wireframe ellipsoid + orthogonal principal axes
      const geom = new THREE.SphereGeometry(1, 28, 20);
      geom.scale(2.1, 0.95, 1.45);
      const mesh = new THREE.Mesh(
        geom,
        new THREE.MeshBasicMaterial({
          color: dark ? 0x38bdf8 : 0x0284c7,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        }),
      );
      mesh.rotation.set(0.35, 0.55, 0.2);
      scene.add(mesh);

      scene.add(createVectorArrow([1.9, 0.7, 0.6], 0xfbbf24));
      scene.add(createVectorArrow([-0.6, 1.5, 0.5], 0xa78bfa));
      scene.add(createVectorArrow([-0.3, -0.4, 1.2], 0x34d399));

      // Orbit ring
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 90; i++) {
        const a = (2 * Math.PI * i) / 90;
        pts.push(mathToThree(2.4 * Math.cos(a), 2.4 * Math.sin(a), 0.35 * Math.sin(2 * a)));
      }
      scene.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.6 }),
        ),
      );
    },
    [],
  );

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            Grado en IA · UNED · Basado en el texto oficial de Juan Perán
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            Fundamentos Algebraicos para la{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-400">
              Inteligencia Artificial
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Estudia los 5 temas del curso con explicaciones cristalinas, resúmenes acompañados de
            ejemplos sencillos, laboratorios geométricos 2D y 3D en Three.js,{' '}
            <strong>90 ejercicios graduados</strong> (fácil, medio y tipo examen) y un simulador de
            exámenes UNED con cálculo oficial de nota final.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelectTopic('tema1')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              Empezar por el Tema I
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onGoExams}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 transition cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-400" />
              Ir al Generador de Exámenes
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { label: 'Temas completos', val: '5 Temas', icon: Layers },
              { label: 'Escenas 2D / 3D', val: 'Three.js', icon: Box },
              {
                label: 'Ejercicios resueltos',
                val: `${completedIds.length} / ${ALL_EXERCISES.length}`,
                icon: CheckCircle2,
              },
              { label: 'Exámenes hechos', val: `${examCount}`, icon: Award },
            ].map((st, idx) => {
              const Icon = st.icon;
              return (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
                >
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Icon className="w-3.5 h-3.5 text-cyan-500" />
                    {st.label}
                  </div>
                  <div className="text-base font-extrabold font-mono text-slate-900 dark:text-white mt-0.5">
                    {st.val}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <OrbitThreeStage
            isDark={isDark}
            height={330}
            initialRadius={6.3}
            buildScene={buildHeroScene}
            badge="Geometría Lineal 3D Interactiva"
            legend={[
              { color: '#38bdf8', label: 'Elipsoide singular UΣVᵀ' },
              { color: '#fbbf24', label: 'Direcciones principales' },
            ]}
          />
        </div>
      </div>

      {/* 5 Topics Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            Mapa de los 5 Temas de la Asignatura
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOPICS.map((t) => {
            const doneCount = ALL_EXERCISES.filter(
              (e) => e.topicId === t.id && completedIds.includes(e.id),
            ).length;
            const pct = Math.round((doneCount / 18) * 100);

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTopic(t.id)}
                className="group text-left p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/60 transition flex flex-col justify-between space-y-5 cursor-pointer shadow-sm hover:shadow-cyan-500/10"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                      Tema {t.roman}
                    </span>
                    <span className="text-slate-400 font-mono">{t.pagesRef.split('·')[0]}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition">
                    {t.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {t.subtitle}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 w-full">
                  <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span>{t.summaries.length} resúmenes · Lab 3D</span>
                    <span>{doneCount}/18 ej.</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}

          {/* Exam Generator Card */}
          <button
            type="button"
            onClick={onGoExams}
            className="group text-left p-6 rounded-3xl bg-gradient-to-br from-cyan-950/90 via-slate-900 to-violet-950/90 text-white border border-cyan-500/30 hover:border-cyan-400 transition flex flex-col justify-between space-y-5 cursor-pointer"
          >
            <div className="space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-400/20 text-amber-300">
                Evaluación Final
              </span>
              <h3 className="text-lg font-bold group-hover:text-cyan-300 transition">
                Generador de Exámenes UNED
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Crea simulacros cronometrados con descuento por fallo, problemas paso a paso,
                preguntas dinámicas y calculadora oficial con PEC y Práctica.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
              Lanzar simulador de examen <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
