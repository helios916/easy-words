import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

const BuddyBall: React.FC<{ cx: number; cy: number; color?: string }> = ({
  cx,
  cy,
  color = '#A78BFA',
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <circle cx="0" cy="0" r="13" fill={color} stroke={STROKE} strokeWidth="3" />
    <circle cx="-4" cy="-2" r="2" fill={STROKE} />
    <circle cx="4" cy="-2" r="2" fill={STROKE} />
    <path d="M -3 3 Q 0 6 3 3" fill="none" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
  </g>
);

export const PrepositionAnimator: React.FC<AnimatorProps> = ({
  wordId,
  speed,
  paused,
  className = '',
}) => {
  const dur = (baseSec: number) => `${(baseSec / speed).toFixed(2)}s`;
  const anim = (name: string, baseSec: number, timing = 'ease-in-out'): React.CSSProperties => ({
    animationName: name,
    animationDuration: dur(baseSec),
    animationTimingFunction: timing,
    animationIterationCount: 'infinite',
    animationPlayState: paused ? 'paused' : 'running',
  });

  const renderScene = () => {
    switch (wordId) {
      case 'in':
        return (
          <g>
            {/* Open box back */}
            <rect x="48" y="54" width="64" height="54" rx="8" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-bob', 1.8)}>
              <BuddyBall cx={80} cy={66} color="#8B5CF6" />
            </g>
            {/* Open box front translucent */}
            <rect x="48" y="72" width="64" height="36" rx="6" fill="#F59E0B" fillOpacity="0.82" stroke={STROKE} strokeWidth="3" />
          </g>
        );

      case 'on':
        return (
          <g>
            {/* Box / Cube */}
            <rect x="46" y="64" width="68" height="44" rx="8" fill="#FBBF24" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-bob', 1.8)}>
              <BuddyBall cx={80} cy={50} color="#34D399" />
            </g>
          </g>
        );

      case 'under':
        return (
          <g>
            {/* Ground */}
            <line x1="26" y1="108" x2="134" y2="108" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Table */}
            <rect x="34" y="50" width="92" height="14" rx="6" fill="#D99B66" stroke={STROKE} strokeWidth="3" />
            <line x1="46" y1="64" x2="46" y2="108" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
            <line x1="114" y1="64" x2="114" y2="108" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
            {/* Buddy hiding under */}
            <g style={anim('prep-bob', 1.8)}>
              <BuddyBall cx={80} cy={93} color="#60A5FA" />
            </g>
          </g>
        );

      case 'over':
        return (
          <g>
            <line x1="20" y1="108" x2="140" y2="108" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Dotted arc */}
            <path d="M 36 86 Q 80 28 124 86" fill="none" stroke="#C4B5FD" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
            {/* Hurdle */}
            <rect x="74" y="70" width="12" height="38" rx="4" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-over', 1.8, 'ease-in-out')}>
              <BuddyBall cx={80} cy={70} color="#A78BFA" />
            </g>
          </g>
        );

      case 'through':
        return (
          <g>
            <line x1="16" y1="108" x2="144" y2="108" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Dotted path */}
            <line x1="24" y1="84" x2="136" y2="84" stroke="#C4B5FD" strokeWidth="3" strokeDasharray="5 5" />
            {/* Tunnel arch */}
            <path d="M 56 108 L 56 64 Q 80 44 104 64 L 104 108 Z" fill="#93C5FD" fillOpacity="0.45" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            <g style={anim('prep-through', 2.0, 'linear')}>
              <BuddyBall cx={80} cy={84} color="#F472B6" />
            </g>
            {/* Front arch rim */}
            <path d="M 60 108 L 60 66 Q 80 50 100 66 L 100 108" fill="none" stroke={STROKE} strokeWidth="3" />
          </g>
        );

      case 'across':
        return (
          <g>
            {/* Flat bridge/road */}
            <rect x="26" y="74" width="108" height="22" rx="6" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            <line x1="34" y1="85" x2="126" y2="85" stroke="#FFF" strokeWidth="2.5" strokeDasharray="7 6" strokeLinecap="round" />
            <g style={anim('prep-across', 1.9, 'ease-in-out')}>
              <BuddyBall cx={80} cy={62} color="#34D399" />
            </g>
          </g>
        );

      case 'along':
        return (
          <g>
            {/* Long winding-free path */}
            <rect x="16" y="88" width="128" height="14" rx="7" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <line x1="26" y1="95" x2="134" y2="95" stroke="#D97706" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
            <g style={anim('prep-along', 2.1, 'linear')}>
              <BuddyBall cx={80} cy={74} color="#F59E0B" />
            </g>
          </g>
        );

      case 'around':
        return (
          <g>
            {/* Dotted orbit */}
            <ellipse cx="80" cy="68" rx="36" ry="25" fill="none" stroke="#C4B5FD" strokeWidth="2.5" strokeDasharray="5 5" />
            {/* Center tree/pillar */}
            <rect x="73" y="64" width="14" height="32" rx="4" fill="#D99B66" stroke={STROKE} strokeWidth="2.8" />
            <circle cx="80" cy="54" r="18" fill="#4ADE80" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-around', 2.2, 'linear')}>
              <BuddyBall cx={80} cy={68} color="#A78BFA" />
            </g>
          </g>
        );

      case 'into':
        return (
          <g>
            {/* Dotted trajectory */}
            <path d="M 36 46 Q 74 26 92 78" fill="none" stroke="#C4B5FD" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
            {/* Target box */}
            <rect x="64" y="64" width="58" height="44" rx="8" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-into', 1.8, 'ease-in-out')}>
              <BuddyBall cx={80} cy={68} color="#3B82F6" />
            </g>
            <rect x="64" y="80" width="58" height="28" rx="6" fill="#F59E0B" fillOpacity="0.85" stroke={STROKE} strokeWidth="3" />
          </g>
        );

      case 'out-of':
        return (
          <g>
            {/* Dotted trajectory out */}
            <path d="M 70 78 Q 92 28 126 52" fill="none" stroke="#C4B5FD" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
            <rect x="38" y="64" width="58" height="44" rx="8" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-out-of', 1.8, 'ease-in-out')}>
              <BuddyBall cx={76} cy={68} color="#FB7185" />
            </g>
            <rect x="38" y="80" width="58" height="28" rx="6" fill="#F59E0B" fillOpacity="0.85" stroke={STROKE} strokeWidth="3" />
          </g>
        );

      case 'onto':
        return (
          <g>
            <line x1="20" y1="108" x2="140" y2="108" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <path d="M 38 92 Q 66 36 94 60" fill="none" stroke="#C4B5FD" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
            {/* Platform */}
            <rect x="74" y="68" width="54" height="40" rx="8" fill="#86EFAC" stroke={STROKE} strokeWidth="3" />
            <g style={anim('prep-onto', 1.8, 'ease-in-out')}>
              <BuddyBall cx={86} cy={64} color="#8B5CF6" />
            </g>
          </g>
        );

      case 'past':
      default:
        return (
          <g>
            <line x1="16" y1="108" x2="144" y2="108" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Signpost standing */}
            <line x1="80" y1="54" x2="80" y2="108" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
            <rect x="62" y="40" width="36" height="18" rx="5" fill="#FDE047" stroke={STROKE} strokeWidth="2.8" />
            <g style={anim('prep-past', 1.9, 'linear')}>
              <BuddyBall cx={80} cy={88} color="#38BDF8" />
            </g>
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 160 132" className={`w-full h-full select-none ${className}`} aria-hidden="true">
      {renderScene()}
    </svg>
  );
};
