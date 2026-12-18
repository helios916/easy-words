import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';
const SKIN = '#FAD2B4';
const SKIN_ALT = '#E8B590';

export const HandAnimator: React.FC<AnimatorProps> = ({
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
      case 'wave':
        return (
          <g>
            {/* Motion arcs */}
            <path
              d="M 38 42 Q 28 54 34 68"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="3"
              strokeLinecap="round"
              style={anim('hand-wave-arc', 1.1)}
            />
            <path
              d="M 122 42 Q 132 54 126 68"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="3"
              strokeLinecap="round"
              style={anim('hand-wave-arc', 1.1)}
            />
            <g style={{ ...anim('hand-wave', 1.1), transformOrigin: '80px 104px' }}>
              {/* Cuff */}
              <rect x="65" y="96" width="30" height="18" rx="6" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
              {/* Palm & fingers */}
              <path
                d="M 66 96 L 60 66 Q 58 58 63 57 Q 67 57 68 65 L 68 44 Q 68 38 73 38 Q 77 38 77 44 L 78 39 Q 78 33 83 33 Q 87 33 87 39 L 89 43 Q 90 38 94 38 Q 98 39 98 45 L 97 68 Q 103 60 107 63 Q 110 67 104 77 L 95 96 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </g>
        );

      case 'clap':
        return (
          <g>
            {/* Sparkle */}
            <g style={{ ...anim('hand-clap-spark', 0.95), transformOrigin: '80px 30px' }}>
              <path d="M 80 18 L 80 28 M 68 24 L 74 30 M 92 24 L 86 30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Left hand */}
            <g style={{ ...anim('hand-clap-left', 0.95), transformOrigin: '60px 96px' }}>
              <rect x="48" y="95" width="24" height="18" rx="5" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 52 95 L 48 58 Q 48 44 58 44 L 66 44 Q 74 44 74 56 L 74 95 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <line x1="60" y1="45" x2="60" y2="68" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
            </g>
            {/* Right hand */}
            <g style={{ ...anim('hand-clap-right', 0.95), transformOrigin: '100px 96px' }}>
              <rect x="88" y="95" width="24" height="18" rx="5" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 86 95 L 86 56 Q 86 44 94 44 L 102 44 Q 112 44 112 58 L 108 95 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <line x1="100" y1="45" x2="100" y2="68" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'point':
        return (
          <g>
            {/* Target cute star */}
            <g style={{ ...anim('hand-star-pulse', 1.3), transformOrigin: '122px 62px' }}>
              <path
                d="M 122 44 L 127 55 L 139 57 L 130 65 L 132 77 L 122 71 L 112 77 L 114 65 L 105 57 L 117 55 Z"
                fill="#FDE047"
                stroke={STROKE}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            </g>
            {/* Pointing hand */}
            <g style={anim('hand-point-nudge', 1.3)}>
              <rect x="18" y="54" width="18" height="28" rx="5" fill="#34D399" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 36 56 L 64 56 L 94 56 Q 101 56 101 61 Q 101 66 94 66 L 74 66 L 74 82 Q 74 86 64 86 L 36 86 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M 58 66 L 70 66 M 58 74 L 70 74" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'knock':
        return (
          <g>
            {/* Door */}
            <rect x="96" y="22" width="42" height="92" rx="6" fill="#D99B66" stroke={STROKE} strokeWidth="3" />
            <rect x="104" y="32" width="26" height="32" rx="3" fill="#E6B282" stroke={STROKE} strokeWidth="2.2" />
            <circle cx="105" cy="74" r="4" fill="#FDE047" stroke={STROKE} strokeWidth="2.2" />
            {/* Knock ring */}
            <g style={{ ...anim('hand-knock-ring', 1.1), transformOrigin: '94px 62px' }}>
              <path d="M 88 46 L 82 40 M 88 78 L 82 84" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Fist */}
            <g style={{ ...anim('hand-knock', 1.1), transformOrigin: '52px 76px' }}>
              <rect x="20" y="54" width="18" height="28" rx="5" fill="#A78BFA" stroke={STROKE} strokeWidth="3" />
              <rect x="38" y="48" width="44" height="36" rx="14" fill={SKIN} stroke={STROKE} strokeWidth="3" />
              <path d="M 62 54 L 62 80 M 72 52 L 72 80" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'tap':
        return (
          <g>
            {/* Tablet / Phone */}
            <path d="M 22 92 L 54 74 L 138 74 L 108 92 Z" fill="#CBD5E1" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M 34 89 L 58 77 L 124 77 L 102 89 Z" fill="#93C5FD" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            {/* Ripple */}
            <ellipse
              cx="80"
              cy="83"
              rx="14"
              ry="5"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2.5"
              style={{ ...anim('hand-tap-ripple', 1.25), transformOrigin: '80px 83px' }}
            />
            {/* Hand tapping */}
            <g style={{ ...anim('hand-tap', 1.25), transformOrigin: '104px 48px' }}>
              <rect x="116" y="34" width="20" height="26" rx="5" fill="#818CF8" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 116 36 L 86 36 Q 74 36 74 52 L 74 75 Q 74 81 80 81 Q 85 81 86 74 L 88 56 L 116 58 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </g>
        );

      case 'press':
        return (
          <g>
            {/* Button base */}
            <rect x="38" y="92" width="84" height="18" rx="7" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
            {/* Red dome button */}
            <g style={{ ...anim('hand-press-btn', 1.3), transformOrigin: '80px 92px' }}>
              <path d="M 52 92 L 56 76 Q 80 70 104 76 L 108 92 Z" fill="#EF4444" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            </g>
            {/* Hand pressing down */}
            <g style={anim('hand-press-hand', 1.3)}>
              <rect x="116" y="32" width="20" height="26" rx="5" fill="#FBBF24" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 116 34 L 80 34 Q 68 34 68 48 L 68 68 Q 68 74 76 74 Q 84 74 84 68 L 86 56 L 116 56 Z"
                fill={SKIN_ALT}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </g>
        );

      case 'pinch':
        return (
          <g>
            {/* Cute squishy dumpling */}
            <g style={{ ...anim('hand-pinch-squish', 1.25), transformOrigin: '80px 108px' }}>
              <path
                d="M 44 106 Q 48 80 80 76 Q 112 80 116 106 Q 80 114 44 106 Z"
                fill="#FDE68A"
                stroke={STROKE}
                strokeWidth="3"
              />
              <circle cx="72" cy="96" r="2" fill={STROKE} />
              <circle cx="88" cy="96" r="2" fill={STROKE} />
              <path d="M 77 100 Q 80 103 83 100" fill="none" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
            </g>
            {/* Pinching hand */}
            <g style={{ ...anim('hand-pinch-top', 1.25), transformOrigin: '80px 50px' }}>
              <rect x="64" y="18" width="32" height="16" rx="5" fill="#34D399" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 66 34 Q 52 48 64 70 L 72 74 Q 66 56 76 48 L 84 48 Q 94 56 88 74 L 96 70 Q 108 48 94 34 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </g>
        );

      case 'squeeze':
        return (
          <g>
            {/* Water drops */}
            <path d="M 62 96 Q 62 106 58 106 Q 54 106 58 96 Z" fill="#38BDF8" stroke={STROKE} strokeWidth="2" style={anim('hand-drop-water', 1.1)} />
            <path d="M 80 100 Q 80 112 76 112 Q 72 112 76 100 Z" fill="#38BDF8" stroke={STROKE} strokeWidth="2" style={anim('hand-drop-water', 1.1)} />
            <path d="M 98 96 Q 98 106 94 106 Q 90 106 94 96 Z" fill="#38BDF8" stroke={STROKE} strokeWidth="2" style={anim('hand-drop-water', 1.1)} />
            {/* Sponge + squeezing hand */}
            <g style={{ ...anim('hand-squeeze', 1.1), transformOrigin: '80px 64px' }}>
              <rect x="52" y="34" width="56" height="54" rx="12" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
              <circle cx="64" cy="48" r="2.5" fill="#F59E0B" />
              <circle cx="94" cy="46" r="2" fill="#F59E0B" />
              <circle cx="88" cy="76" r="2.5" fill="#F59E0B" />
              {/* Hand gripping */}
              <rect x="22" y="48" width="18" height="28" rx="5" fill="#F87171" stroke={STROKE} strokeWidth="3" />
              <path
                d="M 40 44 L 86 44 Q 94 44 94 52 L 94 74 Q 94 82 84 82 L 40 82 Z"
                fill={SKIN}
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M 56 54 L 88 54 M 56 64 L 88 64 M 56 74 L 86 74" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'push':
        return (
          <g>
            {/* Arrow right */}
            <path d="M 62 28 L 106 28 M 98 20 L 108 28 L 98 36" fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <g style={anim('hand-push', 1.4)}>
              {/* Cardboard box */}
              <rect x="74" y="46" width="52" height="56" rx="6" fill="#E6B282" stroke={STROKE} strokeWidth="3" />
              <path d="M 100 46 L 100 62" stroke={STROKE} strokeWidth="3" />
              <path d="M 96 76 Q 100 71 104 76 Q 104 82 100 85 Q 96 82 96 76 Z" fill="#EF4444" />
              {/* Pushing palm */}
              <rect x="20" y="66" width="18" height="26" rx="5" fill="#34D399" stroke={STROKE} strokeWidth="3" />
              <path d="M 38 66 L 56 66 L 62 48 Q 66 44 70 48 L 72 88 L 38 88 Z" fill={SKIN} stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            </g>
          </g>
        );

      case 'pull':
        return (
          <g>
            {/* Arrow left */}
            <path d="M 96 28 L 52 28 M 60 20 L 50 28 L 60 36" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <g style={anim('hand-pull', 1.4)}>
              {/* Rope */}
              <line x1="72" y1="68" x2="138" y2="68" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <line x1="72" y1="68" x2="138" y2="68" stroke={STROKE} strokeWidth="2" strokeDasharray="6 6" />
              {/* Pulling fist */}
              <rect x="22" y="54" width="18" height="28" rx="5" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
              <rect x="40" y="50" width="38" height="36" rx="12" fill={SKIN} stroke={STROKE} strokeWidth="3" />
              <path d="M 52 54 L 52 82 M 62 54 L 62 82" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'lift':
        return (
          <g>
            {/* Up arrow */}
            <path d="M 28 84 L 28 42 M 20 50 L 28 40 L 36 50" fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <g style={anim('hand-lift', 1.4)}>
              {/* Tote bag */}
              <path d="M 62 56 Q 80 34 98 56" fill="none" stroke={STROKE} strokeWidth="4" />
              <rect x="48" y="56" width="64" height="48" rx="8" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
              <path d="M 74 75 Q 80 68 86 75 Q 86 83 80 88 Q 74 83 74 75 Z" fill="#FFF" />
              {/* Lifting hand */}
              <rect x="108" y="28" width="22" height="22" rx="5" fill="#A78BFA" stroke={STROKE} strokeWidth="3" />
              <rect x="64" y="28" width="44" height="24" rx="10" fill={SKIN_ALT} stroke={STROKE} strokeWidth="3" />
            </g>
          </g>
        );

      case 'drop':
        return (
          <g>
            {/* Ground */}
            <line x1="34" y1="114" x2="126" y2="114" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Open hand releasing */}
            <rect x="108" y="24" width="22" height="22" rx="5" fill="#A78BFA" stroke={STROKE} strokeWidth="3" />
            <path d="M 108 26 L 64 26 Q 46 26 42 44 L 54 46 Q 64 38 78 44 L 108 44 Z" fill={SKIN_ALT} stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            {/* Falling arrows */}
            <path d="M 52 54 L 52 78 M 106 54 L 106 78" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
            {/* Dropping ball */}
            <g style={anim('hand-drop-ball', 1.45, 'cubic-bezier(0.3, 0, 0.7, 1)')}>
              <circle cx="80" cy="84" r="14" fill="#F87171" stroke={STROKE} strokeWidth="3" />
              <path d="M 67 84 L 93 84" stroke="#FFF" strokeWidth="5" />
              <circle cx="80" cy="84" r="14" fill="none" stroke={STROKE} strokeWidth="3" />
            </g>
          </g>
        );

      case 'twist':
        return (
          <g>
            {/* Jam jar */}
            <rect x="46" y="54" width="68" height="58" rx="12" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            <rect x="52" y="64" width="56" height="42" rx="8" fill="#FB7185" />
            <path d="M 80 74 L 84 82 L 92 83 L 86 88 L 87 96 L 80 92 L 73 96 L 74 88 L 68 83 L 76 82 Z" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
            {/* Lid + twisting hand */}
            <g style={{ ...anim('hand-twist', 1.3), transformOrigin: '80px 44px' }}>
              <rect x="52" y="38" width="56" height="16" rx="5" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
              <rect x="114" y="20" width="20" height="24" rx="5" fill="#F87171" stroke={STROKE} strokeWidth="3" />
              <rect x="54" y="20" width="60" height="22" rx="10" fill={SKIN} stroke={STROKE} strokeWidth="3" />
            </g>
            <path d="M 32 46 Q 36 30 50 28" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      case 'stir':
        return (
          <g>
            {/* Steam */}
            <path d="M 48 44 Q 44 36 48 28 M 62 40 Q 58 32 62 24" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
            {/* Spoon & hand stirring */}
            <g style={anim('hand-stir', 1.25, 'linear')}>
              <line x1="82" y1="30" x2="72" y2="80" stroke="#A16207" strokeWidth="6" strokeLinecap="round" />
              <rect x="108" y="24" width="20" height="24" rx="5" fill="#34D399" stroke={STROKE} strokeWidth="3" />
              <rect x="74" y="24" width="34" height="24" rx="10" fill={SKIN_ALT} stroke={STROKE} strokeWidth="3" />
            </g>
            {/* Soup bowl */}
            <path d="M 34 68 L 126 68 Q 124 110 80 110 Q 36 110 34 68 Z" fill="#A78BFA" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="80" cy="68" rx="46" ry="11" fill="#FBBF24" stroke={STROKE} strokeWidth="3" />
            <circle cx="72" cy="88" r="2.2" fill={STROKE} />
            <circle cx="88" cy="88" r="2.2" fill={STROKE} />
            <path d="M 76 94 Q 80 98 84 94" fill="none" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          </g>
        );

      case 'pour':
        return (
          <g>
            {/* Glass */}
            <path d="M 88 68 L 122 68 L 116 112 L 94 112 Z" fill="#E0F2FE" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            {/* Water inside glass */}
            <path
              d="M 92 78 L 118 78 L 114 110 L 96 110 Z"
              fill="#60A5FA"
              style={{ ...anim('hand-pour-fill', 1.8), transformOrigin: '105px 110px' }}
            />
            <path d="M 88 68 L 122 68 L 116 112 L 94 112 Z" fill="none" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            {/* Pouring stream */}
            <path
              d="M 82 54 Q 98 58 104 92"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ ...anim('hand-pour-stream', 1.8), transformOrigin: '82px 54px' }}
            />
            {/* Pitcher & hand */}
            <g style={{ ...anim('hand-pour-jug', 1.8), transformOrigin: '62px 52px' }}>
              <path d="M 38 34 L 78 34 L 84 44 L 74 74 L 42 74 Z" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
              <rect x="20" y="42" width="18" height="22" rx="5" fill="#34D399" stroke={STROKE} strokeWidth="3" />
            </g>
          </g>
        );

      case 'draw':
      default:
        return (
          <g>
            {/* Heart path being drawn */}
            <path
              d="M 64 78 C 44 64 42 40 60 40 C 70 40 76 48 76 52 C 76 48 82 40 92 40 C 110 40 108 64 88 78 L 76 88 Z"
              fill="none"
              stroke="#F43F5E"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="165"
              style={anim('hand-draw-path', 2.1, 'linear')}
            />
            {/* Pencil + hand */}
            <g style={anim('hand-draw-pencil', 2.1, 'linear')}>
              <path d="M 76 86 L 96 62 L 104 70 L 84 92 L 74 94 Z" fill="#FBBF24" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <rect x="108" y="64" width="20" height="22" rx="5" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
              <circle cx="102" cy="75" r="10" fill={SKIN} stroke={STROKE} strokeWidth="3" />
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
