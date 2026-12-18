import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const WeatherAnimator: React.FC<AnimatorProps> = ({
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
      case 'drizzle':
        return (
          <g>
            {/* Soft light cloud */}
            <path
              d="M 46 54 Q 40 54 40 46 Q 40 36 52 36 Q 58 24 74 24 Q 90 24 96 36 Q 112 36 112 46 Q 112 54 104 54 Z"
              fill="#E0F2FE"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Tiny gentle drizzle dots/dashes */}
            <g style={anim('weather-fall', 1.4, 'linear')} stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 7">
              <line x1="54" y1="62" x2="52" y2="104" />
              <line x1="70" y1="66" x2="68" y2="108" />
              <line x1="86" y1="62" x2="84" y2="104" />
              <line x1="100" y1="66" x2="98" y2="108" />
            </g>
          </g>
        );

      case 'downpour':
        return (
          <g>
            {/* Dark heavy storm cloud */}
            <path
              d="M 42 52 Q 36 52 36 44 Q 36 33 49 33 Q 56 20 74 20 Q 92 20 98 33 Q 116 33 116 44 Q 116 52 108 52 Z"
              fill="#94A3B8"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Heavy fast rain sheets */}
            <g style={anim('weather-fall-fast', 0.65, 'linear')} stroke="#2563EB" strokeWidth="4" strokeLinecap="round">
              <line x1="48" y1="60" x2="42" y2="82" />
              <line x1="64" y1="64" x2="58" y2="88" />
              <line x1="80" y1="58" x2="74" y2="84" />
              <line x1="96" y1="64" x2="90" y2="88" />
              <line x1="56" y1="88" x2="50" y2="110" />
              <line x1="74" y1="90" x2="68" y2="112" />
              <line x1="92" y1="88" x2="86" y2="110" />
            </g>
          </g>
        );

      case 'hail':
        return (
          <g>
            <path
              d="M 44 50 Q 38 50 38 42 Q 38 32 50 32 Q 56 20 74 20 Q 90 20 96 32 Q 114 32 114 42 Q 114 50 106 50 Z"
              fill="#CBD5E1"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line x1="26" y1="112" x2="134" y2="112" stroke="#D8D0C3" strokeWidth="3" strokeLinecap="round" />
            {/* Bouncing ice pellets */}
            <g style={anim('weather-hail-1', 0.9, 'ease-in')}>
              <circle cx="56" cy="70" r="6" fill="#E0F2FE" stroke={STROKE} strokeWidth="2.5" />
              <circle cx="96" cy="64" r="5.5" fill="#E0F2FE" stroke={STROKE} strokeWidth="2.5" />
            </g>
            <g style={anim('weather-hail-2', 1.1, 'ease-in')}>
              <circle cx="76" cy="76" r="6.5" fill="#FFF" stroke={STROKE} strokeWidth="2.5" />
            </g>
          </g>
        );

      case 'gust':
        return (
          <g>
            {/* Swishing wind lines */}
            <g style={anim('weather-gust', 1.15)}>
              <path
                d="M 22 44 L 84 44 Q 98 44 98 34 Q 98 26 88 26 Q 81 26 81 33"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 18 66 L 106 66 Q 120 66 120 76 Q 120 84 110 84 Q 103 84 103 77"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
            {/* Blown leaves */}
            <g style={anim('weather-leaf', 1.15, 'ease-out')}>
              <path d="M 106 46 Q 118 38 126 48 Q 116 56 106 46 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="2.4" />
              <path d="M 118 92 Q 128 86 134 94 Q 126 100 118 92 Z" fill="#FBBF24" stroke={STROKE} strokeWidth="2.4" />
            </g>
          </g>
        );

      case 'glow':
        return (
          <g>
            {/* Soft warm halo */}
            <circle
              cx="80"
              cy="64"
              r="42"
              fill="#FDE68A"
              style={{ ...anim('weather-glow', 2.4), transformOrigin: '80px 64px' }}
            />
            <circle cx="80" cy="64" r="28" fill="#FDE047" opacity="0.65" />
            {/* Cozy lantern / bulb */}
            <circle cx="80" cy="60" r="18" fill="#FEF08A" stroke={STROKE} strokeWidth="3" />
            <rect x="71" y="77" width="18" height="12" rx="4" fill="#94A3B8" stroke={STROKE} strokeWidth="2.8" />
            <path d="M 74 62 Q 80 54 86 62" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'flicker':
        return (
          <g>
            {/* Candle body */}
            <rect x="66" y="70" width="28" height="42" rx="6" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <line x1="80" y1="62" x2="80" y2="70" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            {/* Unsteady flickering flame & aura */}
            <g style={{ ...anim('weather-flicker', 0.9, 'linear'), transformOrigin: '80px 62px' }}>
              <circle cx="80" cy="48" r="24" fill="#FEF08A" opacity="0.55" />
              <path
                d="M 80 28 Q 92 44 88 56 Q 80 62 72 56 Q 68 44 80 28 Z"
                fill="#FB923C"
                stroke={STROKE}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path d="M 80 39 Q 85 48 80 54 Q 75 48 80 39 Z" fill="#FEF08A" />
            </g>
          </g>
        );

      case 'flash':
        return (
          <g>
            {/* Dark night cloud */}
            <path
              d="M 44 48 Q 38 48 38 40 Q 38 30 50 30 Q 56 18 74 18 Q 92 18 98 30 Q 114 30 114 40 Q 114 48 106 48 Z"
              fill="#475569"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Sudden lightning flash */}
            <g style={{ ...anim('weather-flash', 1.4, 'linear'), transformOrigin: '80px 76px' }}>
              <circle cx="80" cy="76" r="34" fill="#FEF08A" opacity="0.5" />
              <polygon
                points="82,48 64,76 78,76 70,108 98,70 82,70"
                fill="#FDE047"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </g>
        );

      case 'shimmer':
        return (
          <g>
            {/* Calm shimmering water surface */}
            <rect x="24" y="64" width="112" height="44" rx="14" fill="#7DD3FC" stroke={STROKE} strokeWidth="3" />
            <path d="M 38 80 Q 54 74 70 80 Q 86 86 102 80 Q 112 76 122 80" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
            {/* Sparkling stars */}
            <path
              d="M 52 50 L 55 57 L 62 60 L 55 63 L 52 70 L 49 63 L 42 60 L 49 57 Z"
              fill="#FEF08A"
              stroke={STROKE}
              strokeWidth="2"
              style={{ ...anim('weather-shimmer-1', 1.5), transformOrigin: '52px 60px' }}
            />
            <path
              d="M 104 42 L 107 49 L 114 52 L 107 55 L 104 62 L 101 55 L 94 52 L 101 49 Z"
              fill="#FEF08A"
              stroke={STROKE}
              strokeWidth="2"
              style={{ ...anim('weather-shimmer-2', 1.8), transformOrigin: '104px 52px' }}
            />
            <path
              d="M 80 86 L 82 91 L 87 93 L 82 95 L 80 100 L 78 95 L 73 93 L 78 91 Z"
              fill="#FFF"
              style={{ ...anim('weather-shimmer-1', 1.3), transformOrigin: '80px 93px' }}
            />
          </g>
        );

      case 'drip':
        return (
          <g>
            {/* Faucet / leaf tip */}
            <path d="M 34 32 L 74 32 Q 86 32 86 44 L 86 52 L 72 52 L 72 44 L 34 44 Z" fill="#94A3B8" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
            {/* Falling single drop */}
            <path
              d="M 79 56 Q 87 68 87 72 A 8 8 0 1 1 71 72 Q 71 68 79 56 Z"
              fill="#38BDF8"
              stroke={STROKE}
              strokeWidth="2.8"
              style={anim('weather-drip', 1.5, 'ease-in')}
            />
            {/* Small puddle */}
            <ellipse cx="79" cy="110" rx="26" ry="5" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.5" />
          </g>
        );

      case 'ripple':
      default:
        return (
          <g>
            {/* Pond water ellipse */}
            <ellipse cx="80" cy="84" rx="56" ry="24" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            {/* Expanding concentric rings */}
            <ellipse
              cx="80"
              cy="84"
              rx="18"
              ry="8"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.8"
              style={{ ...anim('weather-ripple', 1.8, 'ease-out'), transformOrigin: '80px 84px' }}
            />
            <ellipse
              cx="80"
              cy="84"
              rx="18"
              ry="8"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.6"
              style={{ ...anim('weather-ripple-2', 1.8, 'ease-out'), transformOrigin: '80px 84px' }}
            />
            {/* Center drop splash */}
            <circle cx="80" cy="84" r="4" fill="#0284C7" />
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
