import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const PosturesAnimator: React.FC<AnimatorProps> = ({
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
      case 'nod':
        return (
          <g>
            <line x1="34" y1="114" x2="126" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Torso */}
            <rect x="64" y="74" width="32" height="40" rx="14" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
            {/* Nodding head */}
            <g style={{ ...anim('posture-nod', 1.2), transformOrigin: '80px 66px' }}>
              <circle cx="80" cy="48" r="22" fill="#FDE0C6" stroke={STROKE} strokeWidth="3" />
              <circle cx="87" cy="46" r="3" fill={STROKE} />
              <path d="M 80 56 Q 86 59 91 55" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'shrug':
        return (
          <g>
            <text x="116" y="34" fontSize="16" fontWeight="800" fill="#2CB1BC" style={anim('expr-blush', 1.5)}>
              ?
            </text>
            {/* Head */}
            <circle cx="80" cy="46" r="20" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <circle cx="73" cy="45" r="2.8" fill={STROKE} />
            <circle cx="87" cy="45" r="2.8" fill={STROKE} />
            <path d="M 75 54 Q 80 52 85 54" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
            {/* Raising shoulders + open palms */}
            <g style={anim('posture-shrug', 1.5)}>
              <path d="M 52 72 Q 80 64 108 72 L 102 112 L 58 112 Z" fill="#5EEAD4" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
              <path d="M 52 78 L 36 68 M 108 78 L 124 68" stroke={STROKE} strokeWidth="7" strokeLinecap="round" />
              <path d="M 52 78 L 36 68 M 108 78 L 124 68" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'lean':
        return (
          <g>
            <line x1="26" y1="114" x2="134" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Wall on right */}
            <rect x="112" y="28" width="16" height="86" rx="4" fill="#CBD5E1" stroke={STROKE} strokeWidth="3" />
            {/* Leaning buddy */}
            <g style={{ ...anim('posture-lean', 2.0), transformOrigin: '80px 112px' }}>
              <line x1="76" y1="78" x2="72" y2="112" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <line x1="86" y1="78" x2="90" y2="112" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="80" cy="58" rx="20" ry="22" fill="#A78BFA" stroke={STROKE} strokeWidth="3" />
              <circle cx="88" cy="54" r="2.6" fill={STROKE} />
            </g>
          </g>
        );

      case 'sway':
        return (
          <g>
            <line x1="34" y1="114" x2="126" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <g style={{ ...anim('posture-sway', 2.0), transformOrigin: '80px 114px' }}>
              <line x1="72" y1="84" x2="70" y2="114" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <line x1="88" y1="84" x2="90" y2="114" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="80" cy="60" rx="22" ry="24" fill="#6EE7B7" stroke={STROKE} strokeWidth="3" />
              <circle cx="73" cy="56" r="2.6" fill={STROKE} />
              <circle cx="87" cy="56" r="2.6" fill={STROKE} />
              <path d="M 75 64 Q 80 68 85 64" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'bow':
        return (
          <g>
            <line x1="34" y1="114" x2="126" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Legs stay straight */}
            <line x1="68" y1="78" x2="68" y2="114" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
            <line x1="82" y1="78" x2="82" y2="114" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
            {/* Bowing upper torso */}
            <g style={{ ...anim('posture-bow', 2.0), transformOrigin: '75px 78px' }}>
              <ellipse cx="75" cy="54" rx="20" ry="22" fill="#93C5FD" stroke={STROKE} strokeWidth="3" />
              <circle cx="85" cy="50" r="2.6" fill={STROKE} />
              <path d="M 78 60 Q 84 64 89 60" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'stretch':
        return (
          <g>
            <line x1="34" y1="114" x2="126" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <line x1="72" y1="84" x2="70" y2="114" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
            <line x1="88" y1="84" x2="90" y2="114" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
            <g style={{ ...anim('posture-stretch', 2.0), transformOrigin: '80px 84px' }}>
              <path d="M 60 66 L 40 32 M 100 66 L 120 32" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <path d="M 60 66 L 40 32 M 100 66 L 120 32" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="80" cy="64" rx="20" ry="22" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
              <circle cx="73" cy="59" r="2.6" fill={STROKE} />
              <circle cx="87" cy="59" r="2.6" fill={STROKE} />
            </g>
          </g>
        );

      case 'kneel':
        return (
          <g>
            <line x1="30" y1="114" x2="130" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Bent knee resting on ground */}
            <g style={anim('posture-kneel', 2.0)}>
              <polyline points="72,82 72,110 52,110" fill="none" stroke={STROKE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="82,82 96,94 94,112" fill="none" stroke={STROKE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="78" cy="62" rx="20" ry="21" fill="#FDBA74" stroke={STROKE} strokeWidth="3" />
              <circle cx="86" cy="58" r="2.6" fill={STROKE} />
            </g>
          </g>
        );

      case 'crouch':
        return (
          <g>
            <line x1="30" y1="114" x2="130" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <g style={{ ...anim('posture-crouch', 1.8), transformOrigin: '80px 112px' }}>
              {/* Coiled legs */}
              <polyline points="68,86 58,98 70,112" fill="none" stroke={STROKE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="92,86 102,98 90,112" fill="none" stroke={STROKE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="80" cy="70" rx="24" ry="20" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
              <circle cx="88" cy="66" r="2.8" fill={STROKE} />
            </g>
          </g>
        );

      case 'spin':
        return (
          <g>
            <line x1="34" y1="114" x2="126" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Spin arc arrows */}
            <path d="M 42 98 Q 80 108 118 98" fill="none" stroke="#2CB1BC" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
            <g style={{ ...anim('posture-spin', 1.1, 'linear'), transformOrigin: '80px 68px' }}>
              <line x1="75" y1="84" x2="75" y2="110" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <line x1="85" y1="84" x2="85" y2="110" stroke={STROKE} strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="80" cy="62" rx="22" ry="23" fill="#5EEAD4" stroke={STROKE} strokeWidth="3" />
              <circle cx="86" cy="58" r="2.8" fill={STROKE} />
            </g>
          </g>
        );

      case 'hop':
        return (
          <g>
            <line x1="30" y1="114" x2="130" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <g style={anim('posture-hop', 0.9)}>
              {/* One foot down, one tucked */}
              <line x1="74" y1="82" x2="74" y2="106" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
              <polyline points="86,82 96,92 84,96" fill="none" stroke={STROKE} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="80" cy="62" rx="21" ry="22" fill="#86EFAC" stroke={STROKE} strokeWidth="3" />
              <circle cx="87" cy="58" r="2.8" fill={STROKE} />
              <path d="M 80 68 Q 85 72 90 68" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'jump':
        return (
          <g>
            <line x1="30" y1="114" x2="130" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="114" rx="22" ry="3.5" fill="#E6DFD3" />
            <g style={anim('posture-jump', 1.25)}>
              <line x1="72" y1="80" x2="68" y2="100" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
              <line x1="88" y1="80" x2="92" y2="100" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
              <ellipse cx="80" cy="58" rx="22" ry="23" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
              <circle cx="73" cy="54" r="2.8" fill={STROKE} />
              <circle cx="87" cy="54" r="2.8" fill={STROKE} />
              <path d="M 75 64 Q 80 69 85 64" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'leap':
      default:
        return (
          <g>
            <line x1="20" y1="114" x2="140" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Wide dotted arc */}
            <path d="M 32 104 Q 80 42 128 104" fill="none" stroke="#99F6E4" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
            <g style={anim('posture-leap', 1.65)}>
              <line x1="70" y1="74" x2="54" y2="88" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
              <line x1="88" y1="74" x2="104" y2="84" stroke={STROKE} strokeWidth="9" strokeLinecap="round" />
              <ellipse cx="80" cy="56" rx="21" ry="22" fill="#2DD4BF" stroke={STROKE} strokeWidth="3" />
              <circle cx="90" cy="52" r="2.8" fill={STROKE} />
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
