import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const SpeakingAnimator: React.FC<AnimatorProps> = ({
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
      case 'whisper':
        return (
          <g>
            {/* Speaker face */}
            <circle cx="56" cy="68" r="28" fill="#DBEAFE" stroke={STROKE} strokeWidth="3" />
            <circle cx="65" cy="61" r="3.2" fill={STROKE} />
            <circle cx="72" cy="76" r="2.8" fill={STROKE} />
            {/* Cupped hand beside mouth */}
            <path d="M 76 70 Q 90 66 88 84 L 74 88 Z" fill="#FAD2B4" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
            {/* Tiny gentle whisper dots */}
            <g style={anim('speak-soft-wave', 1.6)}>
              <circle cx="98" cy="74" r="2.5" fill="#60A5FA" />
              <circle cx="108" cy="71" r="3" fill="#60A5FA" />
              <circle cx="119" cy="68" r="2.2" fill="#93C5FD" />
            </g>
          </g>
        );

      case 'mumble':
        return (
          <g>
            <circle cx="68" cy="68" r="30" fill="#E2E8F0" stroke={STROKE} strokeWidth="3" />
            <circle cx="56" cy="61" r="3.2" fill={STROKE} />
            <circle cx="78" cy="61" r="3.2" fill={STROKE} />
            {/* Tight closed wavy mumbling mouth */}
            <path
              d="M 59 80 Q 64 78 69 80 Q 74 82 79 80"
              fill="none"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinecap="round"
              style={anim('speak-mumble', 0.9)}
            />
            {/* Tangled small cloud */}
            <path
              d="M 104 72 Q 112 64 118 72 Q 124 66 130 74 Q 124 82 114 80 Z"
              fill="#CBD5E1"
              stroke={STROKE}
              strokeWidth="2.4"
              style={anim('speak-soft-wave', 1.5)}
            />
          </g>
        );

      case 'stutter':
        return (
          <g>
            <circle cx="54" cy="68" r="28" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <circle cx="63" cy="61" r="3.2" fill={STROKE} />
            <ellipse cx="66" cy="77" rx="4.5" ry="3.5" fill="#FB7185" stroke={STROKE} strokeWidth="2.2" style={anim('speak-stutter-mouth', 0.55)} />
            {/* Stuttered dots/dashes */}
            <g style={anim('speak-stutter-dots', 1.1)}>
              <rect x="90" y="64" width="9" height="10" rx="4" fill="#F59E0B" stroke={STROKE} strokeWidth="2.2" />
              <rect x="104" y="64" width="9" height="10" rx="4" fill="#F59E0B" stroke={STROKE} strokeWidth="2.2" />
              <rect x="118" y="64" width="16" height="10" rx="4" fill="#F59E0B" stroke={STROKE} strokeWidth="2.2" />
            </g>
          </g>
        );

      case 'speak':
        return (
          <g>
            <circle cx="54" cy="68" r="28" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            <circle cx="63" cy="61" r="3.2" fill={STROKE} />
            <path d="M 60 76 Q 66 80 72 76" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
            {/* Clean speech bubble */}
            <g style={anim('speak-bubble', 1.8)}>
              <rect x="90" y="40" width="46" height="32" rx="12" fill="#FFF" stroke={STROKE} strokeWidth="3" />
              <line x1="100" y1="52" x2="126" y2="52" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
              <line x1="100" y1="61" x2="118" y2="61" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'chat':
        return (
          <g>
            {/* Left & Right buddies */}
            <circle cx="42" cy="78" r="20" fill="#A7F3D0" stroke={STROKE} strokeWidth="3" />
            <circle cx="48" cy="74" r="2.6" fill={STROKE} />
            <circle cx="118" cy="78" r="20" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
            <circle cx="112" cy="74" r="2.6" fill={STROKE} />
            {/* Alternating chat bubbles */}
            <rect x="34" y="28" width="40" height="22" rx="9" fill="#6EE7B7" stroke={STROKE} strokeWidth="2.6" style={anim('speak-chat-1', 1.6)} />
            <rect x="86" y="34" width="40" height="22" rx="9" fill="#FDBA74" stroke={STROKE} strokeWidth="2.6" style={anim('speak-chat-2', 1.6)} />
          </g>
        );

      case 'gossip':
        return (
          <g>
            {/* Whisperer leaning in */}
            <circle cx="52" cy="72" r="23" fill="#DDD6FE" stroke={STROKE} strokeWidth="3" />
            <circle cx="59" cy="67" r="2.8" fill={STROKE} />
            <circle cx="104" cy="72" r="23" fill="#FBCFE8" stroke={STROKE} strokeWidth="3" />
            <circle cx="97" cy="67" r="2.8" fill={STROKE} />
            {/* Secretive !? bubble */}
            <g style={anim('speak-bubble', 1.4)}>
              <rect x="64" y="22" width="34" height="24" rx="10" fill="#FDE047" stroke={STROKE} strokeWidth="2.6" />
              <text x="73" y="39" fontSize="14" fontWeight="800" fill={STROKE}>
                !?
              </text>
            </g>
          </g>
        );

      case 'argue':
        return (
          <g>
            {/* Left angry */}
            <circle cx="40" cy="76" r="21" fill="#FCA5A5" stroke={STROKE} strokeWidth="3" />
            <path d="M 38 66 L 49 70" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            {/* Right angry */}
            <circle cx="120" cy="76" r="21" fill="#93C5FD" stroke={STROKE} strokeWidth="3" />
            <path d="M 122 66 L 111 70" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            {/* Lightning clash in center */}
            <polygon
              points="82,34 72,54 83,54 76,74 92,50 81,50"
              fill="#EF4444"
              stroke={STROKE}
              strokeWidth="2.4"
              strokeLinejoin="round"
              style={{ ...anim('speak-argue', 0.65), transformOrigin: '82px 54px' }}
            />
          </g>
        );

      case 'cheer':
        return (
          <g>
            {/* Confetti / stars */}
            <path d="M 34 34 L 40 42 M 126 34 L 120 42 M 80 18 L 80 28" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" style={anim('expr-roar-burst', 0.8)} />
            <g style={{ ...anim('expr-giggle', 0.8), transformOrigin: '80px 80px' }}>
              <circle cx="80" cy="76" r="26" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
              <circle cx="71" cy="69" r="3" fill={STROKE} />
              <circle cx="89" cy="69" r="3" fill={STROKE} />
              <path d="M 70 80 Q 80 92 90 80 Z" fill="#FB7185" stroke={STROKE} strokeWidth="2.6" />
              {/* Raised cheering arms */}
              <path d="M 56 78 L 38 50 M 104 78 L 122 50" stroke={STROKE} strokeWidth="7" strokeLinecap="round" />
              <path d="M 56 78 L 38 50 M 104 78 L 122 50" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'shout':
        return (
          <g>
            <circle cx="50" cy="68" r="28" fill="#FDBA74" stroke={STROKE} strokeWidth="3" />
            <circle cx="59" cy="60" r="3.2" fill={STROKE} />
            <ellipse cx="64" cy="77" rx="8" ry="9" fill="#FB7185" stroke={STROKE} strokeWidth="2.8" />
            {/* Strong sound waves */}
            <g style={anim('speak-loud-wave', 0.9)} fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round">
              <path d="M 88 54 Q 98 68 88 82" />
              <path d="M 102 44 Q 116 68 102 92" />
              <path d="M 118 34 Q 134 68 118 102" />
            </g>
          </g>
        );

      case 'yell':
      default:
        return (
          <g>
            {/* Bursting exclamation */}
            <g style={{ ...anim('speak-yell-shake', 0.45), transformOrigin: '50px 68px' }}>
              <circle cx="50" cy="68" r="28" fill="#FCA5A5" stroke={STROKE} strokeWidth="3" />
              <path d="M 55 54 L 66 58" stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" />
              <circle cx="60" cy="63" r="3.2" fill={STROKE} />
              <ellipse cx="65" cy="78" rx="9" ry="11" fill="#EF4444" stroke={STROKE} strokeWidth="2.8" />
            </g>
            {/* Jagged loud exclamation waves */}
            <g style={anim('speak-loud-wave', 0.65)} fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="90,46 106,56 96,68 114,76 92,90" />
              <line x1="126" y1="42" x2="126" y2="74" strokeWidth="5" />
              <circle cx="126" cy="86" r="3.5" fill="#EF4444" stroke="none" />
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
