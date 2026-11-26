import { Exercise, TopicId, Difficulty } from '../../types';
import { ejTema1 } from './ejTema1';
import { ejTema2 } from './ejTema2';
import { ejTema3 } from './ejTema3';
import { ejTema4 } from './ejTema4';
import { ejTema5 } from './ejTema5';

function distributeOptionsDeterministically(ex: Exercise, idx: number): Exercise {
  // Deterministic rotation/permutation based on id + index so A/B/C/D are balanced (25% each)
  let hash = idx * 31;
  for (let i = 0; i < ex.id.length; i++) {
    hash = (hash * 33 + ex.id.charCodeAt(i)) >>> 0;
  }
  const shift = hash % 4;
  if (shift === 0) return ex;

  const entries = ex.options.map((text, i) => ({
    text,
    isCorrect: i === ex.correctIndex,
  }));
  const rotated = [
    entries[(0 + shift) % 4],
    entries[(1 + shift) % 4],
    entries[(2 + shift) % 4],
    entries[(3 + shift) % 4],
  ];
  const newCorrect = rotated.findIndex((e) => e.isCorrect) as 0 | 1 | 2 | 3;

  return {
    ...ex,
    options: [rotated[0].text, rotated[1].text, rotated[2].text, rotated[3].text],
    correctIndex: newCorrect,
  };
}

const RAW_EXERCISES: Exercise[] = [
  ...ejTema1,
  ...ejTema2,
  ...ejTema3,
  ...ejTema4,
  ...ejTema5,
];

export const ALL_EXERCISES: Exercise[] = RAW_EXERCISES.map(distributeOptionsDeterministically);

export function getExercisesByTopic(topicId: TopicId, level?: Difficulty): Exercise[] {
  return ALL_EXERCISES.filter(
    (ex) => ex.topicId === topicId && (level ? ex.level === level : true),
  );
}
