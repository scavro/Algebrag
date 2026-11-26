import React, { useEffect, useState } from 'react';
import { Award, GraduationCap, Home, Menu, Moon, Sun, X } from 'lucide-react';
import { TOPICS, TOPICS_BY_ID } from './data/topics';
import { getExercisesByTopic } from './data/exercises';
import { ExamAttemptRecord, TopicId } from './types';
import { HomeOverview } from './components/HomeOverview';
import { TopicPage } from './components/TopicPage';
import { ExamGenerator } from './components/ExamGenerator';

type ViewState = { kind: 'home' } | { kind: 'topic'; topicId: TopicId } | { kind: 'exams' };

const STORAGE_KEYS = {
  theme: 'algebrag-theme',
  completed: 'algebrag-completed-exercises',
  attempts: 'algebrag-exam-attempts',
};

export const App: React.FC = () => {
  // Default: Modern dark theme (3Blue1Brown style) as requested by the user
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved ? saved === 'dark' : true;
  });

  const [view, setView] = useState<ViewState>({ kind: 'home' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.completed);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [attempts, setAttempts] = useState<ExamAttemptRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.attempts);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(next));
      return next;
    });
  };

  const saveAttempt = (rec: ExamAttemptRecord) => {
    setAttempts((prev) => {
      const next = [rec, ...prev].slice(0, 25);
      localStorage.setItem(STORAGE_KEYS.attempts, JSON.stringify(next));
      return next;
    });
  };

  const navigate = (next: ViewState) => {
    setView(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/85 dark:bg-[#070b14]/85 border-b border-slate-200 dark:border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ kind: 'home' })}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-600 flex items-center justify-center text-slate-950 font-black shadow-md shadow-cyan-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white block leading-none">
                Algebrag
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Álgebra IA · UNED
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onClick={() => navigate({ kind: 'home' })}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                view.kind === 'home'
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Inicio
            </button>
            {TOPICS.map((t) => {
              const active = view.kind === 'topic' && view.topicId === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => navigate({ kind: 'topic', topicId: t.id })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Tema {t.roman}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigate({ kind: 'exams' })}
              className={`ml-1 px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                view.kind === 'exams'
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Exámenes
            </button>
          </nav>

          {/* Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              title={isDark ? 'Cambiar a modo claro editorial' : 'Cambiar a modo oscuro visualizador'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-cyan-400 transition cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="hidden sm:inline">Modo oscuro</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070b14] space-y-1.5">
            <button
              type="button"
              onClick={() => navigate({ kind: 'home' })}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              Inicio · Visión general
            </button>
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => navigate({ kind: 'topic', topicId: t.id })}
                className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                Tema {t.roman} · {t.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigate({ kind: 'exams' })}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-amber-600 dark:text-amber-300 bg-amber-500/10"
            >
              Generador de Exámenes UNED
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {view.kind === 'home' && (
          <HomeOverview
            isDark={isDark}
            completedIds={completedIds}
            examCount={attempts.length}
            onSelectTopic={(id) => navigate({ kind: 'topic', topicId: id })}
            onGoExams={() => navigate({ kind: 'exams' })}
          />
        )}

        {view.kind === 'topic' && (
          <TopicPage
            key={view.topicId}
            topic={TOPICS_BY_ID[view.topicId]}
            exercises={getExercisesByTopic(view.topicId)}
            isDark={isDark}
            completedIds={completedIds}
            onToggleComplete={toggleComplete}
          />
        )}

        {view.kind === 'exams' && (
          <ExamGenerator attempts={attempts} onSaveAttempt={saveAttempt} />
        )}
      </main>

      {/* Footer with proper academic attribution */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <strong>Algebrag</strong> · Material de estudio interactivo elaborado originalmente para
            seguir el programa de <em>Fundamentos Algebraicos para la IA</em> (UNED).
          </div>
          <div>
            Bibliografía de referencia: Juan Perán Mazón (UNED, 2026) y Díaz, Hernández, Tejero (
            <em>Álgebra para ingenieros</em>, UNED).
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
