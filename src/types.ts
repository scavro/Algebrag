export type TopicId = 'tema1' | 'tema2' | 'tema3' | 'tema4' | 'tema5';

export type Difficulty = 'facil' | 'medio' | 'examen';

export interface MicroExample {
  title: string;
  setup: string;
  steps: string;
  takeaway: string;
}

export interface SummaryCard {
  id: string;
  title: string;
  badge: string;
  keyPoints: string[];
  formula?: string;
  microExample: MicroExample;
}

export interface TheorySection {
  id: string;
  number: string;
  title: string;
  intuition: string;
  explanation: string[];
  keyFormulas: { label: string; latex: string; note?: string }[];
  aiConnection: string;
  unedWarning?: string;
}

export interface TopicContent {
  id: TopicId;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  accentColor: string; // e.g. 'cyan' | 'violet' | 'amber' | 'emerald' | 'rose'
  pagesRef: string;
  overview: string;
  learningGoals: string[];
  sections: TheorySection[];
  summaries: SummaryCard[];
  visualizerTitle: string;
  visualizerSubtitle: string;
}

export interface Exercise {
  id: string;
  topicId: TopicId;
  level: Difficulty;
  number: number; // 1..6 within its topic+level
  title: string;
  tags: string[];
  statement: string;
  options: [string, string, string, string]; // 4 options for test mode & quick check
  correctIndex: 0 | 1 | 2 | 3;
  hint: string;
  solutionSteps: string[];
  finalAnswer: string;
}

export interface ExamAttemptRecord {
  id: string;
  date: string;
  mode: 'mixto' | 'test' | 'desarrollo';
  topics: TopicId[];
  score10: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  durationSeconds: number;
}
