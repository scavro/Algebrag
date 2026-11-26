import React from 'react';
import { TopicId } from '../../types';
import { VisualizerTema1 } from './VisualizerTema1';
import { VisualizerTema2 } from './VisualizerTema2';
import { VisualizerTema3 } from './VisualizerTema3';
import { VisualizerTema4 } from './VisualizerTema4';
import { VisualizerTema5 } from './VisualizerTema5';

interface Props {
  topicId: TopicId;
  isDark: boolean;
}

export const TopicVisualizer: React.FC<Props> = ({ topicId, isDark }) => {
  switch (topicId) {
    case 'tema1':
      return <VisualizerTema1 isDark={isDark} />;
    case 'tema2':
      return <VisualizerTema2 isDark={isDark} />;
    case 'tema3':
      return <VisualizerTema3 isDark={isDark} />;
    case 'tema4':
      return <VisualizerTema4 isDark={isDark} />;
    case 'tema5':
      return <VisualizerTema5 isDark={isDark} />;
  }
};
