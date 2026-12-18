import React from 'react';
import { ActiveSceneId, SpeedOption } from '../types/vocab';
import { WalkingAnimator } from './WalkingAnimator';
import { HandAnimator } from './HandAnimator';
import { LookingAnimator } from './LookingAnimator';
import { PrepositionAnimator } from './PrepositionAnimator';
import { ExpressionsAnimator } from './ExpressionsAnimator';
import { WeatherAnimator } from './WeatherAnimator';

interface WordAnimationProps {
  sceneId: ActiveSceneId;
  wordId: string;
  speed?: SpeedOption;
  paused?: boolean;
  className?: string;
}

export const WordAnimation: React.FC<WordAnimationProps> = ({
  sceneId,
  wordId,
  speed = 1,
  paused = false,
  className = '',
}) => {
  switch (sceneId) {
    case 'walking':
      return <WalkingAnimator wordId={wordId} speed={speed} paused={paused} className={className} />;
    case 'hands':
      return <HandAnimator wordId={wordId} speed={speed} paused={paused} className={className} />;
    case 'looking':
      return <LookingAnimator wordId={wordId} speed={speed} paused={paused} className={className} />;
    case 'prepositions':
      return (
        <PrepositionAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'expressions':
      return (
        <ExpressionsAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'weather':
      return (
        <WeatherAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
  }
};
