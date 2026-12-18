import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const PhysicsAnimator: React.FC<AnimatorProps> = ({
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
      case 'float':
        return (
          <g>
            {/* Bobbing boat / duck on water */}
            <g style={anim('phys-float', 2.0)}>
              <path d="M 54 64 L 106 64 L 96 80 L 64 80 Z" fill="#FDE047" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
              <path d="M 80 38 L 80 64 L 98 56 Z" fill="#FB7185" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
            </g>
            {/* Water */}
            <rect x="24" y="72" width="112" height="40" rx="10" fill="#7DD3FC" fillOpacity="0.82" stroke={STROKE} strokeWidth="3" />
          </g>
        );

      case 'sink':
        return (
          <g>
            {/* Water tank */}
            <rect x="26" y="42" width="108" height="70" rx="10" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            {/* Sinking stone + bubbles */}
            <g style={anim('phys-sink', 2.0, 'ease-in')}>
              <circle cx="80" cy="54" r="14" fill="#64748B" stroke={STROKE} strokeWidth="3" />
              <circle cx="70" cy="36" r="3" fill="#FFF" />
              <circle cx="90" cy="30" r="2.5" fill="#FFF" />
            </g>
          </g>
        );

      case 'roll':
        return (
          <g>
            <line x1="20" y1="106" x2="140" y2="106" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <g style={anim('phys-roll-x', 2.0, 'linear')}>
              <g style={{ ...anim('phys-roll-spin', 1.0, 'linear'), transformOrigin: '80px 88px' }}>
                <circle cx="80" cy="88" r="16" fill="#FB923C" stroke={STROKE} strokeWidth="3" />
                <line x1="80" y1="72" x2="80" y2="104" stroke="#FFF" strokeWidth="3" />
                <line x1="64" y1="88" x2="96" y2="88" stroke="#FFF" strokeWidth="3" />
                <circle cx="80" cy="88" r="16" fill="none" stroke={STROKE} strokeWidth="3" />
              </g>
            </g>
          </g>
        );

      case 'bounce':
        return (
          <g>
            <line x1="28" y1="110" x2="132" y2="110" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="110" rx="18" ry="4" fill="#E6DFD3" />
            <g style={{ ...anim('phys-bounce', 1.1, 'ease-in-out'), transformOrigin: '80px 94px' }}>
              <circle cx="80" cy="94" r="16" fill="#F43F5E" stroke={STROKE} strokeWidth="3" />
              <path d="M 67 90 Q 80 96 93 90" fill="none" stroke="#FFF" strokeWidth="2.8" />
            </g>
          </g>
        );

      case 'bend':
        return (
          <g>
            {/* Flexible ruler bending into an arc */}
            <path
              d="M 38 92 Q 80 92 122 92"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="12"
              strokeLinecap="round"
              style={anim('phys-bend', 1.8)}
            />
            <path
              d="M 38 92 Q 80 34 122 92"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="12"
              strokeLinecap="round"
              style={anim('phys-bend-arc', 1.8)}
            />
            <circle cx="38" cy="92" r="5" fill={STROKE} />
            <circle cx="122" cy="92" r="5" fill={STROKE} />
          </g>
        );

      case 'fold':
        return (
          <g>
            {/* Left stationary paper half */}
            <rect x="40" y="34" width="40" height="66" rx="4" fill="#FEF08A" stroke={STROKE} strokeWidth="3" />
            {/* Right half folding over */}
            <rect
              x="80"
              y="34"
              width="40"
              height="66"
              rx="4"
              fill="#FDE047"
              stroke={STROKE}
              strokeWidth="3"
              style={{ ...anim('phys-fold', 2.0), transformOrigin: '80px 67px' }}
            />
          </g>
        );

      case 'tear':
        return (
          <g>
            {/* Left torn paper */}
            <polygon
              points="36,34 78,34 74,54 82,72 74,98 36,98"
              fill="#E0F2FE"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
              style={anim('phys-tear-left', 1.8)}
            />
            {/* Right torn paper */}
            <polygon
              points="82,34 124,34 124,98 78,98 86,72 78,54"
              fill="#BAE6FD"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
              style={anim('phys-tear-right', 1.8)}
            />
          </g>
        );

      case 'slice':
        return (
          <g>
            {/* Bread loaf */}
            <rect x="34" y="64" width="58" height="38" rx="10" fill="#FDBA74" stroke={STROKE} strokeWidth="3" />
            {/* Sliced piece sliding slightly */}
            <rect x="96" y="66" width="16" height="36" rx="5" fill="#FED7AA" stroke={STROKE} strokeWidth="3" style={anim('phys-slice-piece', 1.6)} />
            {/* Knife cutting down */}
            <g style={anim('phys-slice-knife', 1.6)}>
              <polygon points="88,24 102,24 102,68 88,60" fill="#CBD5E1" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <rect x="92" y="12" width="10" height="14" rx="3" fill="#EF4444" stroke={STROKE} strokeWidth="2.6" />
            </g>
          </g>
        );

      case 'crack':
        return (
          <g>
            {/* Egg / block */}
            <ellipse cx="80" cy="68" rx="28" ry="34" fill="#FEF3C7" stroke={STROKE} strokeWidth="3" />
            {/* Crack line appearing */}
            <polyline
              points="76,38 84,52 73,66 86,80 78,94"
              fill="none"
              stroke={STROKE}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="90"
              style={anim('phys-crack', 1.9, 'linear')}
            />
          </g>
        );

      case 'smash':
        return (
          <g>
            {/* Impact block */}
            <g style={anim('phys-smash-hammer', 1.3)}>
              <rect x="64" y="20" width="32" height="24" rx="6" fill="#EF4444" stroke={STROKE} strokeWidth="3" />
              <line x1="80" y1="10" x2="80" y2="20" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
            </g>
            {/* Crushed pot */}
            <path d="M 48 84 L 74 74 L 84 86 L 112 80 L 104 108 L 54 108 Z" fill="#FDBA74" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M 38 72 L 48 78 M 122 72 L 112 78" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" style={anim('expr-roar-burst', 1.3)} />
          </g>
        );

      case 'shatter':
        return (
          <g>
            {/* Center glass shards exploding outward */}
            <polygon points="62,48 78,56 66,68" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.6" style={anim('phys-shard-1', 1.4)} />
            <polygon points="84,42 102,52 88,64" fill="#E0F2FE" stroke={STROKE} strokeWidth="2.6" style={anim('phys-shard-2', 1.4)} />
            <polygon points="56,74 74,72 68,90" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.6" style={anim('phys-shard-3', 1.4)} />
            <polygon points="86,70 106,78 92,92" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.6" style={anim('phys-shard-4', 1.4)} />
            <path d="M 80 24 L 80 34 M 34 66 L 44 66 M 116 66 L 126 66" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" style={anim('expr-roar-burst', 1.4)} />
          </g>
        );

      case 'melt':
      default:
        return (
          <g>
            {/* Puddle */}
            <ellipse
              cx="80"
              cy="104"
              rx="42"
              ry="8"
              fill="#7DD3FC"
              stroke={STROKE}
              strokeWidth="2.8"
              style={{ ...anim('phys-puddle', 2.4), transformOrigin: '80px 104px' }}
            />
            {/* Ice cube shrinking & melting down */}
            <rect
              x="56"
              y="46"
              width="48"
              height="54"
              rx="10"
              fill="#BAE6FD"
              stroke={STROKE}
              strokeWidth="3"
              style={{ ...anim('phys-melt', 2.4), transformOrigin: '80px 104px' }}
            />
            {/* Warm sun */}
            <circle cx="126" cy="28" r="10" fill="#FDE047" stroke={STROKE} strokeWidth="2.5" />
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
