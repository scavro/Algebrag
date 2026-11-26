import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Box,
  BrainCircuit,
  CheckCircle2,
  Dumbbell,
  FileSpreadsheet,
  Lightbulb,
} from 'lucide-react';
import { Exercise, TopicContent } from '../types';
import { MathFormula, RichText } from './MathText';
import { TopicVisualizer } from './visualizers/TopicVisualizer';
import { ExerciseSection } from './ExerciseSection';

interface Props {
  topic: TopicContent;
  exercises: Exercise[];
  isDark: boolean;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

type SubTab = 'explicacion' | 'resumen' | 'visual3d' | 'ejercicios';

export const TopicPage: React.FC<Props> = ({
  topic,
  exercises,
  isDark,
  completedIds,
  onToggleComplete,
}) => {
  const [subTab, setSubTab] = useState<SubTab>('explicacion');

  const doneInTopic = exercises.filter((e) => completedIds.includes(e.id)).length;

  return (
    <div className="space-y-7">
      {/* Topic Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            <span>Tema {topic.roman}</span>
            <span>·</span>
            <span>{topic.pagesRef}</span>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            Progreso ejercicios: {doneInTopic} / {exercises.length}
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Tema {topic.roman}. {topic.title}
          </h1>
          <p className="text-sm sm:text-base text-cyan-700 dark:text-cyan-300 font-medium mt-1">
            {topic.subtitle}
          </p>
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-4xl">
          <RichText text={topic.overview} />
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {topic.learningGoals.map((goal, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{goal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Sub-section Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { id: 'explicacion', label: '1. Explicación clara', icon: BookOpen },
          { id: 'resumen', label: '2. Resumen + Ejemplos', icon: FileSpreadsheet },
          { id: 'visual3d', label: '3. Laboratorio 2D/3D', icon: Box },
          { id: 'ejercicios', label: `4. Ejercicios (${doneInTopic}/18)`, icon: Dumbbell },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id as SubTab)}
              className={`flex items-center justify-center gap-2 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                active
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                  : 'bg-white dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-cyan-500/50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: EXPLICACIÓN */}
      {subTab === 'explicacion' && (
        <div className="space-y-6">
          {/* Embedded 3D Preview Teaser Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-amber-500/10 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <Box className="w-5 h-5 text-cyan-500 shrink-0" />
              <span>
                <strong>Consejo de estudio:</strong> acompaña esta lectura con el visualizador
                interactivo 2D/3D en Three.js de este tema.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSubTab('visual3d')}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-cyan-500 text-slate-950 cursor-pointer"
            >
              Abrir Laboratorio 3D →
            </button>
          </div>

          {topic.sections.map((sec) => (
            <article
              key={sec.id}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-5"
            >
              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-400">
                  Apartados {sec.number}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {sec.title}
                </h2>
              </div>

              {/* Intuition Box */}
              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                <div className="text-sm text-slate-800 dark:text-cyan-100 leading-relaxed">
                  <strong className="font-semibold">Idea intuitiva: </strong>
                  <RichText text={sec.intuition} />
                </div>
              </div>

              {/* Paragraphs */}
              <div className="space-y-3.5 text-sm sm:text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                {sec.explanation.map((para, idx) => (
                  <p key={idx}>
                    <RichText text={para} />
                  </p>
                ))}
              </div>

              {/* Key Formulas */}
              <div className="grid grid-cols-1 gap-3">
                {sec.keyFormulas.map((kf, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      {kf.label}
                    </div>
                    <MathFormula latex={kf.latex} display />
                    {kf.note && (
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                        {kf.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* AI Connection + UNED Warning */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/25 text-xs sm:text-sm text-slate-700 dark:text-violet-100 flex items-start gap-2.5">
                  <BrainCircuit className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block text-violet-700 dark:text-violet-300 mb-0.5">
                      Aplicación directa en IA
                    </strong>
                    <RichText text={sec.aiConnection} />
                  </div>
                </div>

                {sec.unedWarning && (
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-slate-700 dark:text-amber-100 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block text-amber-700 dark:text-amber-300 mb-0.5">
                        Ojo en el examen UNED
                      </strong>
                      <RichText text={sec.unedWarning} />
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: RESÚMENES + MICRO-EJEMPLOS */}
      {subTab === 'resumen' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {topic.summaries.map((card) => (
            <div
              key={card.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h3>

                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {card.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                      <span>
                        <RichText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>

                {card.formula && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <MathFormula latex={card.formula} display />
                  </div>
                )}
              </div>

              {/* Super-simple Micro-Example attached to every summary */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2 text-xs sm:text-sm">
                <div className="font-bold text-emerald-700 dark:text-emerald-300">
                  ✦ {card.microExample.title}
                </div>
                <div className="text-slate-800 dark:text-slate-200">
                  <strong>Enunciado: </strong>
                  <RichText text={card.microExample.setup} />
                </div>
                <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Paso a paso: </strong>
                  <RichText text={card.microExample.steps} />
                </div>
                <div className="text-xs font-medium text-emerald-800 dark:text-emerald-200 pt-1 border-t border-emerald-500/20">
                  💡 <RichText text={card.microExample.takeaway} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: VISUALIZADOR 2D/3D */}
      {subTab === 'visual3d' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {topic.visualizerTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              <RichText text={topic.visualizerSubtitle} />
            </p>
          </div>
          <TopicVisualizer topicId={topic.id} isDark={isDark} />
        </div>
      )}

      {/* TAB 4: 18 EJERCICIOS GRADUADOS */}
      {subTab === 'ejercicios' && (
        <ExerciseSection
          exercises={exercises}
          completedIds={completedIds}
          onToggleComplete={onToggleComplete}
        />
      )}
    </div>
  );
};
