import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const EatingAnimator: React.FC<AnimatorProps> = ({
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
      case 'blow':
        return (
          <g>
            {/* Puckered face on left */}
            <circle cx="52" cy="64" r="26" fill="#FDE0C6" stroke={STROKE} strokeWidth="3" />
            <circle cx="62" cy="57" r="2.8" fill={STROKE} />
            <circle cx="77" cy="69" r="3.5" fill="#FB7185" stroke={STROKE} strokeWidth="2.2" />
            {/* Wind puffs */}
            <g style={anim('eat-blow', 1.3)}>
              <path d="M 85 66 L 106 62 M 85 72 L 108 75" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Steaming bowl */}
            <path d="M 102 74 L 142 74 Q 140 104 122 104 Q 104 104 102 74 Z" fill="#FBBF24" stroke={STROKE} strokeWidth="3" />
            <path d="M 114 66 Q 110 56 116 48 M 128 66 Q 124 56 130 48" fill="none" stroke="#CBD5E1" strokeWidth="2.6" strokeLinecap="round" style={anim('eat-steam', 1.4)} />
          </g>
        );

      case 'sip':
        return (
          <g>
            {/* Hot tea cup */}
            <path d="M 48 64 L 104 64 L 98 106 L 54 106 Z" fill="#FDE68A" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M 104 72 Q 118 72 118 84 Q 118 96 101 96" fill="none" stroke={STROKE} strokeWidth="3" />
            {/* Steam */}
            <path d="M 68 54 Q 64 46 68 38 M 84 54 Q 80 46 84 38" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" style={anim('eat-steam', 1.6)} />
            {/* Straw / sip drop gently rising */}
            <line x1="76" y1="30" x2="76" y2="82" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="76" cy="26" r="4" fill="#60A5FA" style={anim('eat-sip', 1.4)} />
          </g>
        );

      case 'lick':
        return (
          <g>
            {/* Ice cream cone */}
            <polygon points="82,74 108,74 95,112" fill="#FDBA74" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="95" cy="60" r="18" fill="#F9A8D4" stroke={STROKE} strokeWidth="3" />
            {/* Cute tongue licking upward */}
            <g style={{ ...anim('eat-lick', 1.1), transformOrigin: '52px 86px' }}>
              <path d="M 42 78 Q 62 56 80 66 Q 74 84 48 88 Z" fill="#FB7185" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
              <line x1="56" y1="77" x2="72" y2="70" stroke="#FFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            </g>
          </g>
        );

      case 'nibble':
        return (
          <g>
            {/* Cute bunny/mouse head nibbling carrot */}
            <circle cx="60" cy="70" r="26" fill="#F1F5F9" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="48" cy="36" rx="6" ry="16" fill="#F1F5F9" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="64" cy="35" rx="6" ry="16" fill="#F1F5F9" stroke={STROKE} strokeWidth="3" />
            <circle cx="70" cy="64" r="3" fill={STROKE} />
            {/* Tiny carrot moving rapidly in small bites */}
            <g style={anim('eat-nibble', 0.45)}>
              <polygon points="84,68 124,62 124,78" fill="#FB923C" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M 124 70 L 134 62 M 124 70 L 134 76" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'bite':
        return (
          <g>
            {/* Red apple with bite */}
            <circle cx="94" cy="70" r="24" fill="#EF4444" stroke={STROKE} strokeWidth="3" />
            <path d="M 94 46 Q 98 36 104 38" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
            {/* Chomping mouth jaws */}
            <g style={anim('eat-bite-top', 1.2)}>
              <path d="M 38 66 Q 58 38 82 58 L 46 68 Z" fill="#FDE0C6" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            </g>
            <g style={anim('eat-bite-bot', 1.2)}>
              <path d="M 38 74 Q 58 102 82 82 L 46 72 Z" fill="#FDE0C6" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            </g>
          </g>
        );

      case 'chew':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <circle cx="66" cy="58" r="3.8" fill={STROKE} />
            <circle cx="94" cy="58" r="3.8" fill={STROKE} />
            {/* Puffed chewing cheeks */}
            <g style={{ ...anim('eat-chew', 0.9), transformOrigin: '80px 80px' }}>
              <ellipse cx="56" cy="74" rx="7" ry="6" fill="#FDA4AF" stroke={STROKE} strokeWidth="2.2" />
              <ellipse cx="104" cy="74" rx="7" ry="6" fill="#FDA4AF" stroke={STROKE} strokeWidth="2.2" />
              <path d="M 70 80 Q 80 84 90 80" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'munch':
        return (
          <g>
            {/* Popcorn/snack bits */}
            <circle cx="122" cy="52" r="7" fill="#FEF08A" stroke={STROKE} strokeWidth="2.4" style={anim('eat-nibble', 0.8)} />
            <circle cx="132" cy="64" r="6" fill="#FEF08A" stroke={STROKE} strokeWidth="2.4" style={anim('eat-nibble', 0.8)} />
            <g style={{ ...anim('eat-chew', 0.65), transformOrigin: '72px 72px' }}>
              <circle cx="72" cy="68" r="32" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
              <path d="M 56 58 Q 62 52 68 58" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <path d="M 80 58 Q 86 52 92 58" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="74" cy="80" rx="12" ry="7" fill="#FB7185" stroke={STROKE} strokeWidth="2.8" />
            </g>
          </g>
        );

      case 'crunch':
        return (
          <g>
            {/* Sound burst */}
            <path d="M 32 38 L 42 46 M 128 38 L 118 46 M 80 18 L 80 28" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" style={anim('expr-roar-burst', 0.6)} />
            {/* Potato chip cracking */}
            <g style={{ ...anim('eat-crunch', 0.65), transformOrigin: '80px 68px' }}>
              <ellipse cx="80" cy="68" rx="34" ry="22" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
              <polyline points="72,48 82,62 74,74 86,88" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Tiny flying crumbs */}
            <circle cx="42" cy="86" r="3" fill="#F59E0B" style={anim('eat-crumb', 0.65)} />
            <circle cx="118" cy="82" r="3" fill="#F59E0B" style={anim('eat-crumb', 0.65)} />
          </g>
        );

      case 'slurp':
        return (
          <g>
            {/* Noodle bowl */}
            <path d="M 42 78 L 118 78 Q 114 114 80 114 Q 46 114 42 78 Z" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
            {/* Slurping wavy noodle sucked upward */}
            <path
              d="M 68 78 Q 62 56 72 42 Q 78 30 74 20 M 88 78 Q 94 56 84 42 Q 78 30 82 20"
              fill="none"
              stroke="#FDE047"
              strokeWidth="5"
              strokeLinecap="round"
              style={anim('eat-slurp', 0.8, 'linear')}
            />
            <path
              d="M 68 78 Q 62 56 72 42 Q 78 30 74 20 M 88 78 Q 94 56 84 42 Q 78 30 82 20"
              fill="none"
              stroke={STROKE}
              strokeWidth="1.8"
              strokeLinecap="round"
              style={anim('eat-slurp', 0.8, 'linear')}
            />
          </g>
        );

      case 'swallow':
        return (
          <g>
            {/* Side profile head & throat */}
            <path
              d="M 54 28 Q 96 28 96 62 L 96 74 Q 90 80 90 92 L 90 112 L 54 112 Z"
              fill="#FDE0C6"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="82" cy="52" r="3.2" fill={STROKE} />
            {/* Food morsel moving down throat */}
            <circle
              cx="74"
              cy="64"
              r="7.5"
              fill="#F59E0B"
              stroke={STROKE}
              strokeWidth="2.4"
              style={anim('eat-swallow', 1.5, 'ease-in')}
            />
          </g>
        );

      case 'gulp':
        return (
          <g>
            {/* Bottle tilted drinking */}
            <g style={{ ...anim('eat-gulp-bottle', 1.2), transformOrigin: '80px 56px' }}>
              <rect x="74" y="20" width="38" height="22" rx="6" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
              <rect x="64" y="25" width="12" height="12" rx="3" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.8" />
            </g>
            {/* Throat & big gulp drops */}
            <path d="M 48 48 Q 76 48 76 80 L 76 112 L 48 112 Z" fill="#FDE0C6" stroke={STROKE} strokeWidth="3" />
            <circle cx="62" cy="60" r="7" fill="#38BDF8" stroke={STROKE} strokeWidth="2.2" style={anim('eat-swallow', 0.9, 'ease-in')} />
          </g>
        );

      case 'devour':
      default:
        return (
          <g>
            {/* Hungry mouth gulping burger fast */}
            <g style={{ ...anim('eat-devour-burger', 0.9, 'ease-in'), transformOrigin: '112px 68px' }}>
              <path d="M 96 62 Q 114 48 132 62 Z" fill="#F59E0B" stroke={STROKE} strokeWidth="2.8" />
              <rect x="95" y="62" width="38" height="7" rx="3" fill="#92400E" stroke={STROKE} strokeWidth="2.4" />
              <rect x="96" y="69" width="36" height="6" rx="3" fill="#F59E0B" stroke={STROKE} strokeWidth="2.4" />
            </g>
            {/* Wide open chomping face */}
            <g style={{ ...anim('expr-roar', 0.55), transformOrigin: '56px 68px' }}>
              <path
                d="M 56 34 A 34 34 0 1 0 56 102 L 56 82 L 82 90 L 72 68 L 84 48 L 56 54 Z"
                fill="#FCA5A5"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle cx="52" cy="48" r="3.5" fill={STROKE} />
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
