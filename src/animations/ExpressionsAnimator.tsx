import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const STROKE = '#2C2825';

export const ExpressionsAnimator: React.FC<AnimatorProps> = ({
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
      case 'smile':
        return (
          <g style={{ ...anim('expr-bob-gentle', 2.0), transformOrigin: '80px 68px' }}>
            <circle cx="80" cy="68" r="34" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
            <circle cx="66" cy="61" r="4" fill={STROKE} />
            <circle cx="94" cy="61" r="4" fill={STROKE} />
            <ellipse cx="56" cy="72" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75" />
            <ellipse cx="104" cy="72" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75" />
            <path d="M 67 77 Q 80 88 93 77" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
          </g>
        );

      case 'grin':
        return (
          <g style={{ ...anim('expr-bob-gentle', 1.5), transformOrigin: '80px 68px' }}>
            <path d="M 32 34 L 38 40 M 128 34 L 122 40" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="68" r="34" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
            {/* Happy curved eyes */}
            <path d="M 59 58 Q 66 51 73 58" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 87 58 Q 94 51 101 58" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
            {/* Wide toothy grin */}
            <path
              d="M 59 73 Q 80 73 101 73 Q 100 92 80 92 Q 60 92 59 73 Z"
              fill="#FFF"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line x1="72" y1="74" x2="72" y2="90" stroke={STROKE} strokeWidth="1.8" opacity="0.35" />
            <line x1="88" y1="74" x2="88" y2="90" stroke={STROKE} strokeWidth="1.8" opacity="0.35" />
          </g>
        );

      case 'smirk':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#E9D5FF" stroke={STROKE} strokeWidth="3" />
            {/* One raised brow */}
            <g style={anim('expr-smirk-brow', 1.8)}>
              <path d="M 58 52 Q 66 49 73 52" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <path d="M 87 47 Q 95 43 103 48" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            </g>
            <circle cx="66" cy="62" r="3.8" fill={STROKE} />
            <circle cx="94" cy="62" r="3.8" fill={STROKE} />
            {/* Asymmetric smirk */}
            <path
              d="M 69 81 Q 86 84 96 74"
              fill="none"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinecap="round"
              style={{ ...anim('expr-smirk-mouth', 1.8), transformOrigin: '80px 80px' }}
            />
          </g>
        );

      case 'giggle':
        return (
          <g>
            {/* Playful music/laugh notes */}
            <path d="M 32 42 Q 36 34 42 38" fill="none" stroke="#EC4899" strokeWidth="2.8" strokeLinecap="round" style={anim('expr-giggle', 0.75)} />
            <path d="M 122 36 Q 128 32 126 42" fill="none" stroke="#EC4899" strokeWidth="2.8" strokeLinecap="round" style={anim('expr-giggle', 0.75)} />
            <g style={{ ...anim('expr-giggle', 0.65), transformOrigin: '80px 72px' }}>
              <circle cx="80" cy="68" r="34" fill="#FBCFE8" stroke={STROKE} strokeWidth="3" />
              <path d="M 59 58 Q 66 51 73 58" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 87 58 Q 94 51 101 58" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 70 76 Q 80 86 90 76 Z" fill="#FB7185" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              {/* Cute hand covering mouth slightly */}
              <ellipse cx="90" cy="86" rx="11" ry="8" fill="#FAD2B4" stroke={STROKE} strokeWidth="2.8" />
            </g>
          </g>
        );

      case 'chuckle':
        return (
          <g>
            {/* Soft "he he" arc */}
            <path d="M 118 40 Q 124 34 128 40" fill="none" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" style={anim('expr-chuckle', 1.2)} />
            <g style={{ ...anim('expr-chuckle', 1.2), transformOrigin: '80px 72px' }}>
              <circle cx="80" cy="68" r="34" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
              <path d="M 59 61 Q 66 57 73 61" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <path d="M 87 61 Q 94 57 101 61" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="56" cy="73" rx="5" ry="3" fill="#FDA4AF" opacity="0.65" />
              <ellipse cx="104" cy="73" rx="5" ry="3" fill="#FDA4AF" opacity="0.65" />
              <path d="M 70 78 Q 80 84 90 78" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'roar':
        return (
          <g>
            {/* Burst lines */}
            <path d="M 28 36 L 38 44 M 132 36 L 122 44 M 80 14 L 80 24" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" style={anim('expr-roar-burst', 0.8)} />
            <g style={{ ...anim('expr-roar', 0.7), transformOrigin: '80px 70px' }}>
              <circle cx="80" cy="68" r="34" fill="#FCA5A5" stroke={STROKE} strokeWidth="3" />
              {/* Squeezed laughing eyes > < */}
              <path d="M 58 52 L 71 58 L 58 63" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 102 52 L 89 58 L 102 63" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              {/* Huge open laughing mouth */}
              <path
                d="M 60 72 Q 80 72 100 72 Q 98 96 80 96 Q 62 96 60 72 Z"
                fill="#EF4444"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <ellipse cx="80" cy="90" rx="10" ry="4.5" fill="#FDA4AF" />
            </g>
          </g>
        );

      case 'blush':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#FFE4E6" stroke={STROKE} strokeWidth="3" />
            {/* Shy eyes */}
            <circle cx="66" cy="62" r="4" fill={STROKE} />
            <circle cx="94" cy="62" r="4" fill={STROKE} />
            <circle cx="67.5" cy="60.5" r="1.4" fill="#FFF" />
            <circle cx="95.5" cy="60.5" r="1.4" fill="#FFF" />
            {/* Glowing pink cheeks */}
            <g style={anim('expr-blush', 1.8)}>
              <ellipse cx="55" cy="73" rx="8.5" ry="5.5" fill="#FB7185" />
              <ellipse cx="105" cy="73" rx="8.5" ry="5.5" fill="#FB7185" />
              <line x1="51" y1="74" x2="54" y2="71" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="101" y1="74" x2="104" y2="71" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" />
            </g>
            <path d="M 74 81 Q 80 85 86 81" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'yawn':
        return (
          <g>
            <text x="118" y="34" fontSize="13" fontWeight="800" fill="#8B5CF6" style={anim('expr-blush', 2.2)}>
              zZ
            </text>
            <circle cx="80" cy="68" r="34" fill="#DDD6FE" stroke={STROKE} strokeWidth="3" />
            {/* Droopy sleepy eyes */}
            <path d="M 59 58 Q 66 63 73 58" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            <path d="M 87 58 Q 94 63 101 58" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            {/* Expanding yawn mouth */}
            <ellipse
              cx="80"
              cy="81"
              rx="8.5"
              ry="11"
              fill="#FB7185"
              stroke={STROKE}
              strokeWidth="3"
              style={{ ...anim('expr-yawn', 2.4), transformOrigin: '80px 81px' }}
            />
          </g>
        );

      case 'frown':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
            <g style={anim('look-glare-brows', 1.6)}>
              <path d="M 57 52 L 73 58" stroke={STROKE} strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 103 52 L 87 58" stroke={STROKE} strokeWidth="3.6" strokeLinecap="round" />
            </g>
            <circle cx="66" cy="65" r="3.8" fill={STROKE} />
            <circle cx="94" cy="65" r="3.8" fill={STROKE} />
            <path d="M 69 85 Q 80 78 91 85" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
          </g>
        );

      case 'pout':
        return (
          <g style={{ ...anim('expr-pout', 1.8), transformOrigin: '80px 68px' }}>
            <circle cx="80" cy="68" r="34" fill="#FDBA74" stroke={STROKE} strokeWidth="3" />
            <path d="M 58 55 L 72 58" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            <path d="M 102 55 L 88 58" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            <circle cx="66" cy="63" r="3.8" fill={STROKE} />
            <circle cx="94" cy="63" r="3.8" fill={STROKE} />
            {/* Puffed cheeks */}
            <path d="M 50 74 Q 55 70 59 74" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 101 74 Q 105 70 110 74" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
            {/* Pouting pushed-out lips */}
            <path d="M 73 82 Q 80 77 87 82" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 76 86 Q 80 88 84 86" fill="none" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        );

      case 'weep':
        return (
          <g>
            <circle cx="80" cy="68" r="34" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
            {/* Sad eyebrows */}
            <path d="M 58 57 Q 66 53 72 50" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 102 57 Q 94 53 88 50" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 59 62 Q 66 65 73 62" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            <path d="M 87 62 Q 94 65 101 62" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
            {/* Quiet falling tears */}
            <path d="M 65 66 Q 62 76 65 76 Q 68 76 65 66 Z" fill="#38BDF8" stroke={STROKE} strokeWidth="1.8" style={anim('expr-tear', 1.6, 'linear')} />
            <path d="M 95 66 Q 92 76 95 76 Q 98 76 95 66 Z" fill="#38BDF8" stroke={STROKE} strokeWidth="1.8" style={anim('expr-tear', 1.6, 'linear')} />
            <path d="M 72 84 Q 80 80 88 84" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'sob':
      default:
        return (
          <g style={{ ...anim('expr-sob', 0.55), transformOrigin: '80px 68px' }}>
            <circle cx="80" cy="68" r="34" fill="#93C5FD" stroke={STROKE} strokeWidth="3" />
            {/* Squeezed crying eyes */}
            <path d="M 58 55 L 71 60 L 58 64" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 102 55 L 89 60 L 102 64" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            {/* Streaming tears */}
            <path d="M 64 65 L 60 88" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" style={anim('expr-tear', 0.85, 'linear')} />
            <path d="M 96 65 L 100 88" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" style={anim('expr-tear', 0.85, 'linear')} />
            {/* Open wailing mouth */}
            <path d="M 68 86 Q 80 72 92 86 Q 80 93 68 86 Z" fill="#FB7185" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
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
