import React from 'react';
import { ActiveSceneId, SpeedOption } from '../types/vocab';
import { WalkingAnimator } from './WalkingAnimator';
import { HandAnimator } from './HandAnimator';
import { LookingAnimator } from './LookingAnimator';
import { PrepositionAnimator } from './PrepositionAnimator';
import { ExpressionsAnimator } from './ExpressionsAnimator';
import { WeatherAnimator } from './WeatherAnimator';
import { EatingAnimator } from './EatingAnimator';
import { SpeakingAnimator } from './SpeakingAnimator';
import { PosturesAnimator } from './PosturesAnimator';
import { PhysicsAnimator } from './PhysicsAnimator';
import { CulinaryAnimator } from './CulinaryAnimator';
import { FlavorAnimator } from './FlavorAnimator';
import { HomeStyleAnimator } from './HomeStyleAnimator';
import { LifeTechAnimator } from './LifeTechAnimator';
import { CORE_EXPANDED_WORD_IDS, CoreExpandedAnimator } from './CoreExpandedAnimator';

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
  if (CORE_EXPANDED_WORD_IDS.has(wordId)) {
    return (
      <CoreExpandedAnimator
        wordId={wordId}
        speed={speed}
        paused={paused}
        className={className}
      />
    );
  }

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
    case 'eating':
      return (
        <EatingAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'speaking':
      return (
        <SpeakingAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'postures':
      return (
        <PosturesAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'physics':
      return (
        <PhysicsAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'cooking':
    case 'prep':
      return (
        <CulinaryAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'sauces':
    case 'textures':
    case 'coffee':
      return (
        <FlavorAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'cleaning':
    case 'clothes':
    case 'haircuts':
      return (
        <HomeStyleAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
    case 'health':
    case 'driving':
    case 'gestures':
    case 'diy':
      return (
        <LifeTechAnimator wordId={wordId} speed={speed} paused={paused} className={className} />
      );
  }
};
