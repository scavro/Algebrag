import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, ChevronDown, ChevronUp, Sparkles, XCircle } from 'lucide-react';
import { Difficulty, Exercise } from '../types';
import { RichText } from './MathText';

interface Props {
  exercises: Exercise[];
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

const LEVEL_META: Record<
  Difficulty,
  { label: string; badgeClass: string; desc: string }
> = {
  facil: {
    label: 'Fácil · Base conceptual (6)',
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    desc: 'Afianza definiciones, notación UNED y cálculos directos en 1–2 pasos.',
  },
  medio: {
    label: 'Medio · Práctica sólida (6)',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    desc: 'Combina procedimientos completos como los cuadernos de ejercicios de la asignatura.',
  },
  examen: {
    label: 'Tipo Examen · Nivel UNED (6)',
    badgeClass: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
    desc: 'Preguntas con parámetros, demostraciones breves, trampas habituales y conexión con IA.',
  },
};

export const ExerciseSection: React.FC<Props> = ({
  exercises,
  completedIds,
  onToggleComplete,
}) => {
  const [activeLevel, setActiveLevel] = useState<Difficulty>('facil');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const filtered = useMemo(
    () => exercises.filter((ex) => ex.level === activeLevel),
    [exercises, activeLevel],
  );

  const chooseOption = (ex: Exercise, optIdx: number) => {
    setSelectedOptions((prev) => ({ ...prev, [ex.id]: optIdx }));
    if (optIdx === ex.correctIndex && !completedIds.includes(ex.id)) {
      onToggleComplete(ex.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Level Tabs */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        {(['facil', 'medio', 'examen'] as Difficulty[]).map((lvl) => {
          const countDone = exercises.filter(
            (e) => e.level === lvl && completedIds.includes(e.id),
          ).length;
          const isActive = activeLevel === lvl;
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveLevel(lvl)}
              className={`flex-1 p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-slate-900 border-cyan-500/60 shadow-lg shadow-cyan-500/5'
                  : 'bg-slate-100/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {LEVEL_META[lvl].label}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {countDone}/6
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {LEVEL_META[lvl].desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Exercise Cards */}
      <div className="space-y-4">
        {filtered.map((ex) => {
          const picked = selectedOptions[ex.id];
          const answered = picked !== undefined;
          const isCorrect = picked === ex.correctIndex;
          const isDone = completedIds.includes(ex.id);

          return (
            <div
              key={ex.id}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4 transition"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${LEVEL_META[ex.level].badgeClass}`}
                  >
                    Ejercicio {ex.number}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {ex.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  {ex.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => onToggleComplete(ex.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isDone ? 'Dominado' : 'Marcar'}
                  </button>
                </div>
              </div>

              {/* Statement */}
              <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                <RichText text={ex.statement} />
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ex.options.map((opt, idx) => {
                  const isThisPicked = picked === idx;
                  const isThisRight = idx === ex.correctIndex;
                  let btnStyle =
                    'bg-slate-50 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 hover:border-cyan-400/70 text-slate-800 dark:text-slate-200';
                  if (answered) {
                    if (isThisRight) {
                      btnStyle =
                        'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                    } else if (isThisPicked) {
                      btnStyle =
                        'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => chooseOption(ex, idx)}
                      className={`p-3 rounded-xl border text-left text-sm flex items-start gap-2.5 transition cursor-pointer ${btnStyle}`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 leading-snug">
                        <RichText text={opt} />
                      </span>
                      {answered && isThisRight && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      )}
                      {answered && isThisPicked && !isThisRight && (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`text-xs font-medium px-3 py-2 rounded-lg ${
                    isCorrect
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {isCorrect
                    ? '¡Correcto! Revisa los pasos de abajo si quieres afianzar la justificación formal.'
                    : 'No es esa opción. Abre la pista o despliega la resolución paso a paso para ver el detalle.'}
                </div>
              )}

              {/* Hint & Step-by-Step Solution Toggles */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setOpenHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {openHints[ex.id] ? 'Ocultar pista' : 'Ver pista'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenSolutions((prev) => ({
                      ...prev,
                      [ex.id]: !prev[ex.id],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {openSolutions[ex.id] ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                  {openSolutions[ex.id]
                    ? 'Ocultar solución paso a paso'
                    : 'Ver resolución paso a paso'}
                </button>
              </div>

              {openHints[ex.id] && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  <strong className="font-semibold">Pista: </strong>
                  <RichText text={ex.hint} />
                </div>
              )}

              {openSolutions[ex.id] && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5 font-semibold text-cyan-700 dark:text-cyan-300">
                    <Sparkles className="w-4 h-4" />
                    Resolución detallada
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                    {ex.solutionSteps.map((step, sIdx) => (
                      <li key={sIdx}>
                        <RichText text={step} />
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 font-semibold text-slate-900 dark:text-white">
                    Resultado final: <RichText text={ex.finalAnswer} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
