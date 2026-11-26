import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Calculator,
  CheckCircle2,
  Clock,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ExamAttemptRecord, Exercise, TopicId } from '../types';
import { ALL_EXERCISES } from '../data/exercises';
import { generateDynamicQuestions } from '../data/proceduralExam';
import { TOPICS } from '../data/topics';
import { RichText } from './MathText';

interface Props {
  attempts: ExamAttemptRecord[];
  onSaveAttempt: (record: ExamAttemptRecord) => void;
}

export const ExamGenerator: React.FC<Props> = ({ attempts, onSaveAttempt }) => {
  const [selectedTopics, setSelectedTopics] = useState<TopicId[]>([
    'tema1',
    'tema2',
    'tema3',
    'tema4',
    'tema5',
  ]);
  const [mode, setMode] = useState<'mixto' | 'test' | 'desarrollo'>('mixto');
  const [questionCount, setQuestionCount] = useState(10);
  const [durationMinutes, setDurationMinutes] = useState(90);
  const [penaltyEnabled, setPenaltyEnabled] = useState(true);
  const [includeDynamic, setIncludeDynamic] = useState(true);

  // Active exam state
  const [examQuestions, setExamQuestions] = useState<Exercise[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [selfGrades, setSelfGrades] = useState<Record<string, number>>({});
  const [openDevSteps, setOpenDevSteps] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [startedAt, setStartedAt] = useState<number>(0);

  // Official UNED Grade Simulator (from Calificaciones.txt)
  const [nPra, setNPra] = useState(7.5);
  const [nPec, setNPec] = useState(8.0);
  const [nPresencial, setNPresencial] = useState(6.5);

  const toggleTopic = (id: TopicId) => {
    setSelectedTopics((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((t) => t !== id)
          : prev
        : [...prev, id],
    );
  };

  const startExam = () => {
    const pool = ALL_EXERCISES.filter((e) => selectedTopics.includes(e.topicId));
    // Prioritize examen & medio questions for realistic UNED simulation
    const weightedPool = [
      ...pool.filter((e) => e.level === 'examen'),
      ...pool.filter((e) => e.level === 'medio'),
      ...pool.filter((e) => e.level === 'facil'),
    ];
    const shuffled = [...weightedPool].sort(() => Math.random() - 0.5);
    const dyn = includeDynamic
      ? generateDynamicQuestions(selectedTopics, Math.min(3, Math.floor(questionCount / 3)))
      : [];
    const combined = [...dyn, ...shuffled].slice(0, questionCount);
    const finalOrder = combined.sort(() => Math.random() - 0.5);

    setExamQuestions(finalOrder);
    setAnswers({});
    setSelfGrades({});
    setOpenDevSteps({});
    setSubmitted(false);
    setSecondsLeft(durationMinutes * 60);
    setStartedAt(Date.now());
  };

  useEffect(() => {
    if (!examQuestions || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examQuestions, submitted]);

  const isDevQuestion = (idx: number, total: number) => {
    if (mode === 'test') return false;
    if (mode === 'desarrollo') return true;
    // In 'mixto' mode, last ~30% of questions (min 2) are open step-by-step problems
    const devCount = Math.max(2, Math.round(total * 0.3));
    return idx >= total - devCount;
  };

  const finishExam = () => {
    if (!examQuestions || submitted) return;
    let totalPoints = 0;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    examQuestions.forEach((q, idx) => {
      const dev = isDevQuestion(idx, examQuestions.length);
      if (dev) {
        const sg = selfGrades[q.id];
        if (sg === undefined) {
          blank++;
        } else {
          totalPoints += sg; // 0, 0.5, or 1
          if (sg >= 0.75) correct++;
          else if (sg === 0) wrong++;
        }
      } else {
        const ans = answers[q.id];
        if (ans === undefined || ans === null) {
          blank++;
        } else if (ans === q.correctIndex) {
          correct++;
          totalPoints += 1;
        } else {
          wrong++;
          totalPoints -= penaltyEnabled ? 1 / 3 : 0;
        }
      }
    });

    const raw10 = Math.max(0, Math.min(10, (totalPoints / examQuestions.length) * 10));
    const rounded10 = Math.round(raw10 * 100) / 100;
    setNPresencial(rounded10);
    setSubmitted(true);

    onSaveAttempt({
      id: `exam-${Date.now()}`,
      date: new Date().toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      mode,
      topics: selectedTopics,
      score10: rounded10,
      correctCount: correct,
      wrongCount: wrong,
      blankCount: blank,
      totalQuestions: examQuestions.length,
      durationSeconds: Math.round((Date.now() - startedAt) / 1000),
    });
  };

  // Official UNED Final Grade formula from Calificaciones.txt
  const unedFinal = useMemo(() => {
    if (nPra < 2.5) {
      return {
        grade: Math.min(4.0, nPresencial),
        status: 'SUSPENSO (Práctica < 2.5)',
        passed: false,
        detail: 'Según los criterios oficiales de la asignatura, si Npra < 2.5 la convocatoria queda suspensa.',
      };
    }
    if (nPresencial < 4.0) {
      return {
        grade: nPresencial,
        status: 'SUSPENSO (Prueba Presencial < 4.0)',
        passed: false,
        detail: 'Con Npra ≥ 2.5 pero Np < 4, no se suman PEC ni Práctica: Nf = Np.',
      };
    }
    const nf = Math.min(10, nPresencial + 0.1 * nPec + 0.1 * nPra);
    return {
      grade: Math.round(nf * 100) / 100,
      status: nf >= 5 ? 'APROBADO' : 'SUSPENSO (< 5.0)',
      passed: nf >= 5,
      detail: `Se aplica Nf = mín(Np + 0.1·Npec + 0.1·Npra, 10) = mín(${(
        nPresencial +
        0.1 * nPec +
        0.1 * nPra
      ).toFixed(2)}, 10).`,
    };
  }, [nPra, nPec, nPresencial]);

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 text-white border border-slate-800 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              <Award className="w-3.5 h-3.5" />
              Simulador de Exámenes UNED · Fundamentos Algebraicos para la IA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Generador de Exámenes y Comprobación Oficial
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Configura simulacros a medida combinando preguntas tipo test con descuento por error
              (−0.33), problemas de desarrollo guiados paso a paso, variantes numéricas dinámicas y
              cálculo exacto de tu nota final UNED.
            </p>
          </div>
          {examQuestions && !submitted && (
            <div className="px-5 py-3 rounded-2xl bg-slate-950/80 border border-cyan-500/40 text-center">
              <div className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" /> Tiempo restante
              </div>
              <div
                className={`text-2xl font-mono font-bold ${
                  secondsLeft < 300 ? 'text-rose-400 animate-pulse' : 'text-cyan-300'
                }`}
              >
                {formatClock(secondsLeft)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Configuration Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Configurar nuevo examen
          </h3>

          {/* Topics selector */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Temas incluidos en el sorteo
            </span>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => {
                const active = selectedTopics.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTopic(t.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-cyan-500/15 border-cyan-500 text-cyan-700 dark:text-cyan-300'
                        : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    Tema {t.roman} · {t.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { id: 'mixto', label: 'Mixto UNED', sub: '70% Test + 30% Desarrollo' },
              { id: 'test', label: 'Solo Tipo Test', sub: 'Autocorrección 100% inmediata' },
              { id: 'desarrollo', label: 'Solo Problemas', sub: 'Resolución paso a paso' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id as 'mixto' | 'test' | 'desarrollo')}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  mode === m.id
                    ? 'bg-violet-500/15 border-violet-500 text-slate-900 dark:text-white'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="text-xs font-bold">{m.label}</div>
                <div className="text-[11px] opacity-80">{m.sub}</div>
              </button>
            ))}
          </div>

          {/* Sliders & Switches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Número de preguntas</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">{questionCount}</span>
              </div>
              <input
                type="range"
                min={5}
                max={20}
                step={1}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Duración del cronómetro</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">
                  {durationMinutes} min
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={120}
                step={15}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-700 dark:text-slate-300">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={penaltyEnabled}
                onChange={(e) => setPenaltyEnabled(e.target.checked)}
                className="accent-cyan-500 rounded"
              />
              Aplicar penalización UNED en test (−1/3 por fallo, en blanco = 0)
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeDynamic}
                onChange={(e) => setIncludeDynamic(e.target.checked)}
                className="accent-cyan-500 rounded"
              />
              Incluir variantes dinámicas con datos numéricos nuevos
            </label>
          </div>

          <button
            type="button"
            onClick={startExam}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
          >
            {examQuestions ? <RefreshCw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {examQuestions ? 'Generar nuevo examen distinto' : 'Comenzar simulacro de examen'}
          </button>
        </div>

        {/* Official UNED Final Grade Calculator */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              2. Calculadora de Nota Final UNED
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fórmula oficial de la asignatura (<code className="font-mono">Nf = mín(Np + 0.1·Npec + 0.1·Npra, 10)</code> si <code className="font-mono">Npra ≥ 2.5</code> y <code className="font-mono">Np ≥ 4</code>):
          </p>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-medium">
                <span>Nota Prueba Presencial (Np)</span>
                <span className="font-mono font-bold text-cyan-500">{nPresencial.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={nPresencial}
                onChange={(e) => setNPresencial(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-medium">
                <span>Nota Práctica de Enero/Sept (Npra, mín 2.5)</span>
                <span className="font-mono font-bold text-emerald-500">{nPra.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={nPra}
                onChange={(e) => setNPra(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-medium">
                <span>Nota PEC de Diciembre (Npec)</span>
                <span className="font-mono font-bold text-violet-500">{nPec.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={nPec}
                onChange={(e) => setNPec(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </label>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              unedFinal.passed
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/40 text-rose-900 dark:text-rose-200'
            }`}
          >
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-wider">{unedFinal.status}</span>
              <span className="text-2xl font-mono font-extrabold">Nf = {unedFinal.grade.toFixed(2)}</span>
            </div>
            <p className="text-[11px] mt-1 opacity-90">{unedFinal.detail}</p>
          </div>
        </div>
      </div>

      {/* Active Exam Paper */}
      {examQuestions && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Hoja de Examen ({examQuestions.length} cuestiones)
            </h3>
            {!submitted && (
              <button
                type="button"
                onClick={finishExam}
                className="px-5 py-2.5 rounded-xl font-bold text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition cursor-pointer"
              >
                Entregar y corregir examen
              </button>
            )}
          </div>

          {examQuestions.map((q, idx) => {
            const dev = isDevQuestion(idx, examQuestions.length);
            const picked = answers[q.id];

            return (
              <div
                key={q.id}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                      Pregunta {idx + 1} / {examQuestions.length}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        dev
                          ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                          : 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                      }`}
                    >
                      {dev ? 'Problema de desarrollo' : 'Cuestión tipo test'}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono uppercase">{q.topicId}</span>
                </div>

                <div className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                  <RichText text={q.statement} />
                </div>

                {!dev ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = picked === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let cls =
                          'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200';
                        if (!submitted && isSelected) {
                          cls =
                            'bg-cyan-500/15 border-cyan-500 text-cyan-950 dark:text-cyan-100';
                        } else if (submitted) {
                          if (isRight) {
                            cls =
                              'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                          } else if (isSelected) {
                            cls =
                              'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: prev[q.id] === optIdx ? null : optIdx,
                              }))
                            }
                            className={`p-3 rounded-xl border text-left text-sm flex items-start gap-2.5 transition cursor-pointer disabled:cursor-default ${cls}`}
                          >
                            <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="flex-1">
                              <RichText text={opt} />
                            </span>
                            {submitted && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            )}
                            {submitted && isSelected && !isRight && (
                              <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {!submitted && picked !== undefined && picked !== null && (
                      <button
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: null }))}
                        className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
                      >
                        Dejar pregunta en blanco
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Resuélvelo primero en papel con rigor. Después despliega la solución modelo y
                      asígnate tu autoevaluación honesta antes de cerrar el acta:
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDevSteps((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/20 text-violet-700 dark:text-violet-300 cursor-pointer"
                      >
                        {openDevSteps[q.id] ? 'Ocultar baremo y solución' : 'Comprobar solución modelo'}
                      </button>
                      {[
                        { val: 1, label: 'Bien resuelto (1.0 pt)' },
                        { val: 0.5, label: 'Planteamiento parcial (0.5 pt)' },
                        { val: 0, label: 'Incorrecto / Blanco (0 pt)' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setSelfGrades((prev) => ({ ...prev, [q.id]: opt.val }))
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                            selfGrades[q.id] === opt.val
                              ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-bold'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(submitted || openDevSteps[q.id]) && (
                  <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/25 space-y-2 text-xs sm:text-sm">
                    <div className="font-semibold text-cyan-600 dark:text-cyan-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Corrección paso a paso
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">
                      {q.solutionSteps.map((st, sIdx) => (
                        <li key={sIdx}>
                          <RichText text={st} />
                        </li>
                      ))}
                    </ol>
                    <div className="font-semibold text-slate-900 dark:text-white pt-1">
                      Solución: <RichText text={q.finalAnswer} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={finishExam}
                className="px-6 py-3 rounded-xl font-bold text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                Finalizar y obtener calificación sobre 10
              </button>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-300">
                  Examen corregido y trasladado al simulador oficial UNED
                </div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  Nota del examen (Np): {nPresencial.toFixed(2)} / 10 · Nota final estimada (Nf):{' '}
                  {unedFinal.grade.toFixed(2)}
                </div>
              </div>
              <button
                type="button"
                onClick={startExam}
                className="px-4 py-2 rounded-xl font-bold text-xs bg-cyan-500 text-slate-950 cursor-pointer"
              >
                Generar otro examen
              </button>
            </div>
          )}
        </div>
      )}

      {/* History of attempts */}
      {attempts.length > 0 && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-cyan-400" />
            Historial local de simulacros realizados ({attempts.length})
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2 pr-3">Fecha</th>
                  <th className="py-2 pr-3">Modo</th>
                  <th className="py-2 pr-3">Aciertos / Fallos / Blanco</th>
                  <th className="py-2 pr-3">Nota / 10</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70 font-mono">
                {attempts.slice(0, 8).map((att) => (
                  <tr key={att.id}>
                    <td className="py-2 pr-3">{att.date}</td>
                    <td className="py-2 pr-3 uppercase">{att.mode}</td>
                    <td className="py-2 pr-3">
                      <span className="text-emerald-500">{att.correctCount}✓</span> ·{' '}
                      <span className="text-rose-500">{att.wrongCount}✗</span> ·{' '}
                      <span className="text-slate-400">{att.blankCount}○</span>
                    </td>
                    <td className="py-2 pr-3 font-bold text-cyan-500">
                      {att.score10.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
