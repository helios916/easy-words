import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const LookingAnimator: React.FC<AnimatorProps> = ({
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

  const renderFace = () => {
    switch (wordId) {
      case 'peek':
        return (
          <g>
            {/* Peeking face rising behind a fence/wall */}
            <g style={anim('look-peek', 1.8)}>
              <circle cx="80" cy="66" r="30" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
              <ellipse cx="69" cy="62" rx="6" ry="7" fill="#FFF" stroke={STROKE} strokeWidth="2.5" />
              <ellipse cx="91" cy="62" rx="6" ry="7" fill="#FFF" stroke={STROKE} strokeWidth="2.5" />
              <circle cx="71" cy="62" r="3" fill={STROKE} />
              <circle cx="93" cy="62" r="3" fill={STROKE} />
              {/* Tiny hands gripping wall */}
              <circle cx="52" cy="76" r="7" fill="#FAD2B4" stroke={STROKE} strokeWidth="2.5" />
              <circle cx="108" cy="76" r="7" fill="#FAD2B4" stroke={STROKE} strokeWidth="2.5" />
            </g>
            {/* Brick/wood wall */}
            <rect x="26" y="76" width="108" height="38" rx="8" fill="#93C5FD" stroke={STROKE} strokeWidth="3" />
            <line x1="26" y1="95" x2="134" y2="95" stroke={STROKE} strokeWidth="2" opacity="0.3" />
          </g>
        );

      case 'peer':
        return (
          <g>
            {/* Faint fog/mystery lines on right */}
            <path d="M 118 44 Q 126 52 118 60 M 126 52 Q 134 60 126 68" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            {/* Leaning face + magnifying glass */}
            <g style={{ ...anim('look-peer', 1.7), transformOrigin: '70px 70px' }}>
              <circle cx="70" cy="68" r="32" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
              {/* Squinting focused eyes */}
              <path d="M 55 62 Q 62 59 68 62" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <path d="M 76 62 Q 83 59 89 62" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <circle cx="63" cy="65" r="2.8" fill={STROKE} />
              <circle cx="83" cy="65" r="2.8" fill={STROKE} />
              <path d="M 69 78 Q 74 76 79 78" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
              {/* Magnifying glass */}
              <circle cx="100" cy="65" r="14" fill="#E0F2FE" fillOpacity="0.65" stroke={STROKE} strokeWidth="3" />
              <line x1="110" y1="75" x2="122" y2="88" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'squint':
        return (
          <g>
            {/* Bright sun in corner */}
            <circle cx="126" cy="30" r="10" fill="#FDE047" stroke={STROKE} strokeWidth="2.5" />
            <path d="M 110 38 L 100 44 M 114 48 L 106 56" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            {/* Face squinting */}
            <circle cx="74" cy="68" r="34" fill="#FDE0C6" stroke={STROKE} strokeWidth="3" />
            <g style={anim('look-glare-brows', 1.4)}>
              {/* Slit squinting eyes */}
              <path d="M 54 63 L 68 65 L 54 68" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 94 63 L 80 65 L 94 68" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="62" cy="65" r="2.2" fill={STROKE} />
              <circle cx="86" cy="65" r="2.2" fill={STROKE} />
            </g>
            <path d="M 68 82 Q 74 79 80 82" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'glare':
        return (
          <g>
            {/* Angry spark */}
            <path d="M 114 26 L 122 34 M 122 26 L 114 34" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="68" r="34" fill="#FCA5A5" stroke={STROKE} strokeWidth="3" />
            {/* Eyes */}
            <ellipse cx="66" cy="66" rx="8" ry="8" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <ellipse cx="94" cy="66" rx="8" ry="8" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <circle cx="68" cy="66" r="3.6" fill={STROKE} />
            <circle cx="96" cy="66" r="3.6" fill={STROKE} />
            {/* Furrowed angry brows */}
            <g style={anim('look-glare-brows', 1.1)}>
              <path d="M 55 52 L 73 59" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
              <path d="M 105 52 L 87 59" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* Frown */}
            <path d="M 70 86 Q 80 79 90 86" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      case 'gaze':
        return (
          <g>
            {/* Twinkling stars */}
            <path d="M 122 22 L 124 28 L 130 30 L 124 32 L 122 38 L 120 32 L 114 30 L 120 28 Z" fill="#FDE047" stroke={STROKE} strokeWidth="1.5" />
            <circle cx="38" cy="34" r="3" fill="#FDE047" />
            <circle cx="80" cy="68" r="34" fill="#DDD6FE" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="66" cy="63" rx="9" ry="10" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <ellipse cx="94" cy="63" rx="9" ry="10" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <g style={anim('look-gaze-pupils', 2.4)}>
              <circle cx="66" cy="63" r="4.2" fill={STROKE} />
              <circle cx="94" cy="63" r="4.2" fill={STROKE} />
              <circle cx="68" cy="61" r="1.5" fill="#FFF" />
              <circle cx="96" cy="61" r="1.5" fill="#FFF" />
            </g>
            {/* Gentle dreamy smile & rosy cheeks */}
            <ellipse cx="56" cy="76" rx="5" ry="3" fill="#F9A8D4" opacity="0.7" />
            <ellipse cx="104" cy="76" rx="5" ry="3" fill="#F9A8D4" opacity="0.7" />
            <path d="M 73 82 Q 80 88 87 82" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'gape':
        return (
          <g>
            {/* Shock lines */}
            <path d="M 30 36 L 40 44 M 130 36 L 120 44 M 80 18 L 80 28" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="68" r="34" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="66" cy="59" rx="9" ry="10" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <ellipse cx="94" cy="59" rx="9" ry="10" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <circle cx="66" cy="59" r="3.5" fill={STROKE} />
            <circle cx="94" cy="59" r="3.5" fill={STROKE} />
            {/* High raised brows */}
            <path d="M 58 44 Q 66 40 74 44 M 86 44 Q 94 40 102 44" fill="none" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
            {/* Wide open O mouth */}
            <ellipse
              cx="80"
              cy="83"
              rx="8"
              ry="10"
              fill="#FB7185"
              stroke={STROKE}
              strokeWidth="2.8"
              style={{ ...anim('look-gape-mouth', 1.5), transformOrigin: '80px 83px' }}
            />
          </g>
        );

      case 'blink':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#A7F3D0" stroke={STROKE} strokeWidth="3" />
            <g style={{ ...anim('look-blink', 1.9), transformOrigin: '80px 62px' }}>
              <ellipse cx="66" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
              <ellipse cx="94" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
              <circle cx="66" cy="62" r="4" fill={STROKE} />
              <circle cx="94" cy="62" r="4" fill={STROKE} />
            </g>
            <path d="M 72 82 Q 80 87 88 82" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'wink':
        return (
          <g>
            {/* Cheerful sparkle */}
            <path d="M 122 36 L 124 42 L 130 44 L 124 46 L 122 52 L 120 46 L 114 44 L 120 42 Z" fill="#FDE047" stroke={STROKE} strokeWidth="1.5" />
            <circle cx="80" cy="68" r="34" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
            {/* Left eye open */}
            <ellipse cx="66" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <circle cx="66" cy="62" r="4" fill={STROKE} />
            <circle cx="68" cy="60" r="1.4" fill="#FFF" />
            {/* Right eye winking */}
            <g style={{ ...anim('look-wink', 1.6), transformOrigin: '94px 62px' }}>
              <ellipse cx="94" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
              <circle cx="94" cy="62" r="4" fill={STROKE} />
            </g>
            <path d="M 70 81 Q 80 89 91 81" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'glance':
        return (
          <g>
            {/* Watch/target icon on right */}
            <circle cx="128" cy="62" r="9" fill="#E0F2FE" stroke={STROKE} strokeWidth="2.4" />
            <path d="M 128 57 L 128 62 L 132 64" fill="none" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
            <circle cx="74" cy="68" r="34" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="60" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <ellipse cx="88" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <g style={anim('look-glance', 1.6)}>
              <circle cx="60" cy="62" r="3.8" fill={STROKE} />
              <circle cx="88" cy="62" r="3.8" fill={STROKE} />
            </g>
            <path d="M 68 82 L 80 82" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'scan':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#C7D2FE" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="66" cy="62" rx="9" ry="8" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <ellipse cx="94" cy="62" rx="9" ry="8" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <g style={anim('look-scan', 1.6, 'linear')}>
              <circle cx="66" cy="62" r="3.6" fill="#3B82F6" />
              <circle cx="94" cy="62" r="3.6" fill="#3B82F6" />
            </g>
            <path d="M 71 82 Q 80 82 89 82" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'stare':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <g style={{ ...anim('look-stare', 2.0), transformOrigin: '80px 62px' }}>
              <circle cx="65" cy="62" r="10.5" fill="#FFF" stroke={STROKE} strokeWidth="3" />
              <circle cx="95" cy="62" r="10.5" fill="#FFF" stroke={STROKE} strokeWidth="3" />
              <circle cx="65" cy="62" r="4.5" fill={STROKE} />
              <circle cx="95" cy="62" r="4.5" fill={STROKE} />
              <circle cx="67" cy="60" r="1.4" fill="#FFF" />
              <circle cx="97" cy="60" r="1.4" fill="#FFF" />
            </g>
            <line x1="73" y1="83" x2="87" y2="83" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'look':
      default:
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#E0F2FE" stroke={STROKE} strokeWidth="3" />
            <ellipse cx="66" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <ellipse cx="94" cy="62" rx="8.5" ry="9.5" fill="#FFF" stroke={STROKE} strokeWidth="2.8" />
            <g style={anim('look-pupils-sweep', 2.2)}>
              <circle cx="66" cy="62" r="4" fill={STROKE} />
              <circle cx="94" cy="62" r="4" fill={STROKE} />
              <circle cx="68" cy="60" r="1.4" fill="#FFF" />
              <circle cx="96" cy="60" r="1.4" fill="#FFF" />
            </g>
            <path d="M 72 82 Q 80 87 88 82" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 160 132" className={`w-full h-full select-none ${className}`} aria-hidden="true">
      {renderFace()}
    </svg>
  );
};
