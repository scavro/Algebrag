import { TopicContent, TopicId } from '../../types';
import { tema1 } from './tema1';
import { tema2 } from './tema2';
import { tema3 } from './tema3';
import { tema4 } from './tema4';
import { tema5 } from './tema5';

export const TOPICS: TopicContent[] = [tema1, tema2, tema3, tema4, tema5];

export const TOPICS_BY_ID: Record<TopicId, TopicContent> = {
  tema1,
  tema2,
  tema3,
  tema4,
  tema5,
};
