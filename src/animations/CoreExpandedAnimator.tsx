import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const OUTLINE = '#2C2825';

export const CORE_EXPANDED_WORD_IDS = new Set<string>([
  // walking (+4)
  'crawl', 'stumble', 'pace', 'trudge',
  // hands (+4)
  'grab', 'pat', 'scratch', 'snap',
  // looking (+6)
  'watch', 'spot', 'glimpse', 'observe', 'browse', 'overlook',
  // prepositions (+6)
  'above', 'below', 'between', 'among', 'toward', 'off',
  // expressions (+6)
  'sigh', 'gasp', 'sneer', 'scowl', 'beam', 'grimace',
  // weather (+6)
  'breeze', 'gale', 'frost', 'mist', 'sparkle', 'splash',
  // eating (+6)
  'taste', 'gobble', 'gnaw', 'choke', 'gargle', 'spit',
  // speaking (+6)
  'murmur', 'blurt', 'scold', 'praise', 'interrupt', 'boast',
  // postures (+6)
  'slouch', 'squat', 'lie', 'hunch', 'duck', 'balance',
  // physics (+6)
  'expand', 'shrink', 'dissolve', 'freeze', 'spill', 'dent',
]);

export const CoreExpandedAnimator: React.FC<AnimatorProps> = ({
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

  const ground = (y = 108) => (
    <line x1="18" y1={y} x2="142" y2={y} stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
  );

  const face = (content: React.ReactNode, color = '#FFE0C2', animStyle?: React.CSSProperties) => (
    <g style={animStyle}>
      <circle cx="80" cy="66" r="30" fill={color} stroke={OUTLINE} strokeWidth="3" />
      {content}
    </g>
  );

  const renderScene = () => {
    switch (wordId) {
      // WALKING (+4)
      case 'crawl':
        return (
          <g>
            {ground(104)}
            <g style={anim('ew-slide-x', 2.4)}>
              <ellipse cx="78" cy="84" rx="22" ry="12" fill="#63C7A4" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="102" cy="76" r="11" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" />
              <circle cx="106" cy="74" r="2" fill={OUTLINE} />
              <line x1="94" y1="92" x2="98" y2="104" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
              <line x1="62" y1="92" x2="54" y2="104" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'stumble':
        return (
          <g>
            {ground(108)}
            <rect x="76" y="96" width="16" height="12" rx="4" fill="#9E9890" stroke={OUTLINE} strokeWidth="2.6" />
            <g style={{ transformOrigin: '78px 104px', ...anim('ew-tilt-right', 1.2) }}>
              <circle cx="70" cy="54" r="20" fill="#F27D42" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="78" cy="50" r="2.5" fill={OUTLINE} />
              <path d="M62 72 L52 104 M78 72 L84 96" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
            </g>
            <path d="M98 44 L110 38 M102 56 L116 56" stroke="#E53935" strokeWidth="3" strokeLinecap="round" style={anim('ew-pop', 1.0)} />
          </g>
        );
      case 'pace':
        return (
          <g>
            {ground(108)}
            <g style={anim('ew-slide-x', 1.8)}>
              <circle cx="80" cy="56" r="20" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="86" cy="52" r="2.5" fill={OUTLINE} />
              <path d="M74 74 L68 106 M86 74 L92 106" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
            </g>
            <line x1="42" y1="116" x2="118" y2="116" stroke="#8A6BE8" strokeWidth="2.5" strokeDasharray="4 4" />
          </g>
        );
      case 'trudge':
        return (
          <g>
            {ground(108)}
            <g style={{ transformOrigin: '80px 104px', ...anim('ew-slide-x', 3.4) }}>
              <circle cx="78" cy="60" r="20" fill="#9E9EA6" stroke={OUTLINE} strokeWidth="3" />
              <path d="M70 62 L84 62" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
              <path d="M72 78 L66 106 M84 78 L92 106" stroke={OUTLINE} strokeWidth="5.5" strokeLinecap="round" />
            </g>
            <path d="M52 38 L52 50 M108 38 L108 50" stroke="#8A96A3" strokeWidth="2.5" strokeLinecap="round" style={anim('ew-drip', 1.6)} />
          </g>
        );

      // HANDS (+4)
      case 'grab':
        return (
          <g>
            <circle cx="80" cy="70" r="18" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" style={anim('ew-pulse', 1.1)} />
            <path d="M36 52 Q52 44 62 60 M124 52 Q108 44 98 60" fill="none" stroke={OUTLINE} strokeWidth="6" strokeLinecap="round" style={anim('ew-slide-x', 0.9)} />
            <path d="M36 86 Q52 94 62 80 M124 86 Q108 94 98 80" fill="none" stroke="#F8C8A0" strokeWidth="6" strokeLinecap="round" />
          </g>
        );
      case 'pat':
        return (
          <g>
            <circle cx="80" cy="84" r="22" fill="#8CD3FA" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="73" cy="82" r="2.5" fill={OUTLINE} />
            <circle cx="87" cy="82" r="2.5" fill={OUTLINE} />
            <path d="M74 92 Q80 96 86 92" fill="none" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
            <g style={anim('ew-press-down', 0.95)}>
              <ellipse cx="80" cy="48" rx="18" ry="10" fill="#F8C8A0" stroke={OUTLINE} strokeWidth="2.8" />
            </g>
          </g>
        );
      case 'scratch':
        return (
          <g>
            <rect x="44" y="54" width="72" height="44" rx="18" fill="#F8C8A0" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="72" cy="76" r="9" fill="#FF8A95" opacity="0.6" style={anim('ew-pulse', 0.9)} />
            <g style={anim('ew-shake-x', 0.35)}>
              <path d="M88 38 L70 64 M98 42 L80 68 M108 46 L90 72" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'snap':
        return (
          <g>
            <rect x="60" y="58" width="38" height="42" rx="12" fill="#F8C8A0" stroke={OUTLINE} strokeWidth="3" />
            <line x1="72" y1="58" x2="72" y2="38" stroke={OUTLINE} strokeWidth="6" strokeLinecap="round" />
            <path d="M40 36 L52 46 M36 58 L50 56 M54 24 L60 38" stroke="#F29F38" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.65)} />
          </g>
        );

      // LOOKING (+6)
      case 'watch':
        return (
          <g>
            <rect x="34" y="28" width="92" height="58" rx="8" fill="#E6F4FF" stroke={OUTLINE} strokeWidth="3" />
            <polygon points="72,46 96,57 72,68" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" style={anim('ew-pulse', 1.4)} />
            <ellipse cx="64" cy="102" rx="12" ry="9" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" />
            <ellipse cx="96" cy="102" rx="12" ry="9" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" />
            <circle cx="64" cy="98" r="4.5" fill={OUTLINE} />
            <circle cx="96" cy="98" r="4.5" fill={OUTLINE} />
          </g>
        );
      case 'spot':
        return (
          <g>
            <circle cx="80" cy="68" r="32" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" strokeDasharray="6 4" />
            <circle cx="80" cy="68" r="14" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.6" style={anim('ew-pop', 1.1)} />
            <path d="M80 22 L80 34 M80 102 L80 114 M34 68 L46 68 M114 68 L126 68" stroke="#E85A4F" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'glimpse':
        return (
          <g>
            <rect x="28" y="34" width="104" height="64" rx="10" fill="#BFE0FA" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="66" r="14" fill="#EC6B92" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-slide-right', 0.9)} />
          </g>
        );
      case 'observe':
        return (
          <g>
            <circle cx="72" cy="64" r="24" fill="#E8F6FF" stroke={OUTLINE} strokeWidth="3.5" />
            <line x1="90" y1="82" x2="118" y2="110" stroke="#8C5A3C" strokeWidth="7" strokeLinecap="round" />
            <path d="M62 64 Q72 52 82 64 Q72 76 62 64 Z" fill="#52C46E" stroke={OUTLINE} strokeWidth="2" style={anim('ew-pulse', 1.6)} />
          </g>
        );
      case 'browse':
        return (
          <g>
            {[36, 68, 100].map((x, i) => (
              <rect key={x} x={x} y="38" width="24" height="58" rx="4" fill={['#BFE0FA', '#FAD2BD', '#C2E8CA'][i]} stroke={OUTLINE} strokeWidth="2.6" />
            ))}
            <circle cx="80" cy="68" r="12" fill="none" stroke="#3B9EE8" strokeWidth="3.5" style={anim('ew-slide-x', 1.8)} />
          </g>
        );
      case 'overlook':
        return (
          <g>
            <rect x="44" y="42" width="72" height="56" rx="8" fill="#F6EFE6" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="70" r="12" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-pulse', 1.4)} />
            <path d="M24 28 Q80 18 136 28" fill="none" stroke="#3B9EE8" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 4" style={anim('ew-slide-right', 1.5)} />
          </g>
        );

      // PREPOSITIONS (+6)
      case 'above':
        return (
          <g>
            <rect x="52" y="76" width="56" height="32" rx="6" fill="#D7C9FA" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="40" r="15" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.4)} />
          </g>
        );
      case 'below':
        return (
          <g>
            <rect x="44" y="34" width="72" height="22" rx="6" fill="#D7C9FA" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="88" r="15" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.4)} />
          </g>
        );
      case 'between':
        return (
          <g>
            <rect x="24" y="48" width="28" height="56" rx="6" fill="#D7C9FA" stroke={OUTLINE} strokeWidth="3" />
            <rect x="108" y="48" width="28" height="56" rx="6" fill="#D7C9FA" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="76" r="15" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.4)} />
          </g>
        );
      case 'among':
        return (
          <g>
            <circle cx="52" cy="54" r="13" fill="#B6EAEF" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="108" cy="54" r="13" fill="#B6EAEF" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="48" cy="88" r="13" fill="#B6EAEF" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="112" cy="88" r="13" fill="#B6EAEF" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="80" cy="70" r="15" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" style={anim('ew-pulse', 1.4)} />
          </g>
        );
      case 'toward':
        return (
          <g>
            <rect x="114" y="44" width="24" height="58" rx="6" fill="#D7C9FA" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="62" cy="74" r="15" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" style={anim('ew-slide-right', 1.4)} />
            <path d="M24 74 L40 74" stroke="#8A6BE8" strokeWidth="3" strokeDasharray="4 4" strokeLinecap="round" />
          </g>
        );
      case 'off':
        return (
          <g>
            <rect x="28" y="64" width="54" height="40" rx="6" fill="#D7C9FA" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-dip', 1.3)}>
              <circle cx="104" cy="58" r="15" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" />
            </g>
            <path d="M84 48 Q98 40 106 46" fill="none" stroke="#8A6BE8" strokeWidth="2.5" strokeDasharray="3 3" />
          </g>
        );

      // EXPRESSIONS (+6)
      case 'sigh':
        return face(
          <>
            <path d="M64 62 Q70 66 74 62 M86 62 Q90 66 96 62" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="80" cy="78" rx="6" ry="4" fill="#EC6B92" stroke={OUTLINE} strokeWidth="2.2" />
            <path d="M92 80 Q114 82 126 90" fill="none" stroke="#9BD7F5" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-slide-right', 1.5)} />
          </>
        );
      case 'gasp':
        return face(
          <>
            <circle cx="68" cy="58" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="92" cy="58" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
            <ellipse cx="80" cy="80" rx="10" ry="12" fill="#E6536C" stroke={OUTLINE} strokeWidth="2.6" style={{ transformOrigin: '80px 80px', ...anim('ew-pulse', 0.9) }} />
          </>,
          '#FFE0C2',
          anim('ew-bob', 0.9)
        );
      case 'sneer':
        return face(
          <>
            <path d="M62 60 L74 64 M86 64 L98 58" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <path d="M66 80 Q80 82 96 72" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          </>,
          '#F8D4C2'
        );
      case 'scowl':
        return face(
          <>
            <path d="M60 54 L76 62 M100 54 L84 62" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="68" cy="64" r="3" fill={OUTLINE} />
            <circle cx="92" cy="64" r="3" fill={OUTLINE} />
            <path d="M66 84 Q80 74 94 84" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          </>,
          '#F6B5B0',
          anim('ew-shake-x', 1.2)
        );
      case 'beam':
        return face(
          <>
            <path d="M62 60 Q68 52 74 60 M86 60 Q92 52 98 60" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <path d="M62 74 Q80 94 98 74 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M36 44 L44 50 M124 44 L116 50 M80 22 L80 30" stroke="#FFCA3A" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-spark', 0.9)} />
          </>,
          '#FFE9A8'
        );
      case 'grimace':
        return face(
          <>
            <path d="M62 56 L72 62 L62 66 M98 56 L88 62 L98 66" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="62" y="74" width="36" height="12" rx="4" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="62" y1="80" x2="98" y2="80" stroke={OUTLINE} strokeWidth="2" />
          </>,
          '#F9C9B8',
          anim('ew-shake-x', 0.6)
        );

      // WEATHER (+6)
      case 'breeze':
        return (
          <g>
            <path d="M24 54 Q64 42 104 54 Q118 58 112 44" fill="none" stroke="#52C46E" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-slide-right', 2.0)} />
            <path d="M30 78 Q72 68 116 78" fill="none" stroke="#8CD3FA" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-slide-right', 2.4)} />
            <ellipse cx="118" cy="64" rx="8" ry="4" fill="#68D391" stroke={OUTLINE} strokeWidth="2" style={anim('ew-bob', 1.6)} />
          </g>
        );
      case 'gale':
        return (
          <g>
            <path d="M18 46 L132 46 M22 68 L138 68 M18 90 L128 90" stroke="#3B9EE8" strokeWidth="4.5" strokeLinecap="round" style={anim('ew-slide-right', 0.6)} />
            <circle cx="108" cy="40" r="14" fill="#52C46E" stroke={OUTLINE} strokeWidth="2.6" style={{ transformOrigin: '96px 104px', ...anim('ew-wiggle', 0.5) }} />
          </g>
        );
      case 'frost':
        return (
          <g>
            <circle cx="80" cy="66" r="28" fill="#E3F5FF" stroke="#3B9EE8" strokeWidth="3" />
            <path d="M80 38 L80 94 M52 66 L108 66 M60 46 L100 86 M100 46 L60 86" stroke="#5BB5F5" strokeWidth="3" strokeLinecap="round" style={anim('ew-pulse', 2.0)} />
          </g>
        );
      case 'mist':
        return (
          <g style={anim('ew-slide-x', 3.0)}>
            <rect x="26" y="42" width="90" height="14" rx="7" fill="#DCE5EC" />
            <rect x="44" y="64" width="92" height="14" rx="7" fill="#E8EEF2" />
            <rect x="30" y="86" width="84" height="14" rx="7" fill="#DCE5EC" />
          </g>
        );
      case 'sparkle':
        return (
          <g>
            <path d="M56 38 L62 24 L68 38 L82 44 L68 50 L62 64 L56 50 L42 44 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" style={anim('ew-spark', 0.9)} />
            <path d="M104 68 L108 58 L112 68 L122 72 L112 76 L108 86 L104 76 L94 72 Z" fill="#FFE680" stroke={OUTLINE} strokeWidth="2" style={anim('ew-spark', 1.2)} />
            <circle cx="48" cy="88" r="5" fill="#FFCA3A" style={anim('ew-pop', 1.0)} />
          </g>
        );
      case 'splash':
        return (
          <g>
            <line x1="22" y1="92" x2="138" y2="92" stroke="#3B9EE8" strokeWidth="6" strokeLinecap="round" />
            <circle cx="80" cy="84" r="10" fill="#3B9EE8" style={anim('ew-bob-big', 0.9)} />
            <path d="M62 84 L48 56 M98 84 L112 56 M80 76 L80 42" stroke="#8CD3FA" strokeWidth="4" strokeLinecap="round" style={anim('ew-pop', 0.7)} />
          </g>
        );

      // EATING (+6)
      case 'taste':
        return (
          <g>
            <g style={anim('ew-bob', 1.6)}>
              <line x1="120" y1="36" x2="72" y2="72" stroke="#BFC7D1" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="64" cy="76" rx="14" ry="7" fill="#F29F38" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <path d="M62 50 L62 40 M76 46 L82 36" stroke="#FFCA3A" strokeWidth="3" strokeLinecap="round" style={anim('ew-spark', 1.2)} />
          </g>
        );
      case 'gobble':
        return (
          <g>
            <circle cx="62" cy="68" r="24" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <path d="M62 68 L84 54 L84 82 Z" fill="#E6536C" stroke={OUTLINE} strokeWidth="2.4" style={{ transformOrigin: '62px 68px', ...anim('ew-pulse', 0.45) }} />
            <circle cx="104" cy="68" r="10" fill="#F29F38" stroke={OUTLINE} strokeWidth="2.4" style={anim('ew-swipe-left', 0.7)} />
          </g>
        );
      case 'gnaw':
        return (
          <g>
            <rect x="44" y="54" width="72" height="24" rx="10" fill="#F5E6D3" stroke={OUTLINE} strokeWidth="3" style={anim('ew-shake-x', 0.55)} />
            <circle cx="44" cy="54" r="9" fill="#F5E6D3" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="44" cy="78" r="9" fill="#F5E6D3" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="116" cy="54" r="9" fill="#F5E6D3" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="116" cy="78" r="9" fill="#F5E6D3" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        );
      case 'choke':
        return face(
          <>
            <path d="M62 56 L72 62 M98 56 L88 62" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="80" r="8" fill="#E53935" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M56 96 L46 106 M104 96 L114 106" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          </>,
          '#F8B4B4',
          anim('ew-shake-x', 0.4)
        );
      case 'gargle':
        return face(
          <>
            <path d="M66 56 L74 56 M86 56 L94 56" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <circle cx="72" cy="80" r="5" fill="#8CD3FA" stroke={OUTLINE} strokeWidth="2" style={anim('ew-pop', 0.55)} />
            <circle cx="84" cy="78" r="6" fill="#B5ECFF" stroke={OUTLINE} strokeWidth="2" style={anim('ew-pop', 0.7)} />
            <circle cx="92" cy="83" r="4" fill="#8CD3FA" stroke={OUTLINE} strokeWidth="2" style={anim('ew-pop', 0.5)} />
          </>
        );
      case 'spit':
        return face(
          <>
            <circle cx="68" cy="58" r="2.8" fill={OUTLINE} />
            <circle cx="92" cy="58" r="2.8" fill={OUTLINE} />
            <circle cx="90" cy="78" r="4" fill="#E6536C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="112" cy="78" r="4" fill="#3B9EE8" style={anim('ew-slide-right', 0.75)} />
            <circle cx="122" cy="84" r="3" fill="#8CD3FA" style={anim('ew-slide-right', 0.85)} />
          </>
        );

      // SPEAKING (+6)
      case 'murmur':
        return (
          <g>
            <circle cx="62" cy="68" r="22" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <path d="M92 64 Q100 58 106 64 Q112 70 118 64" fill="none" stroke="#8C9EFF" strokeWidth="3" strokeLinecap="round" style={anim('ew-slide-right', 1.8)} />
            <path d="M92 76 Q100 72 106 76" fill="none" stroke="#8C9EFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          </g>
        );
      case 'blurt':
        return (
          <g>
            <circle cx="58" cy="68" r="22" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <polygon points="84,56 126,38 118,68 130,86 88,78" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" style={anim('ew-pop', 0.8)} />
          </g>
        );
      case 'scold':
        return (
          <g>
            <circle cx="58" cy="68" r="22" fill="#F9B4B0" stroke={OUTLINE} strokeWidth="3" />
            <path d="M46 60 L58 64 M66 64 L74 60" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M88 60 L124 46 M90 72 L126 72 M88 82 L122 92" stroke="#E53935" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.65)} />
          </g>
        );
      case 'praise':
        return (
          <g>
            <circle cx="62" cy="70" r="22" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <path d="M52 72 Q62 82 72 72" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M108 42 L114 54 L126 56 L116 64 L118 76 L108 70 L98 76 L100 64 L90 56 L102 54 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.2" style={anim('ew-pulse', 1.1)} />
          </g>
        );
      case 'interrupt':
        return (
          <g>
            <rect x="28" y="42" width="56" height="32" rx="10" fill="#BFE0FA" stroke={OUTLINE} strokeWidth="2.8" />
            <rect x="74" y="56" width="58" height="34" rx="10" fill="#F27D42" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 0.9)} />
            <line x1="92" y1="73" x2="114" y2="73" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'boast':
        return (
          <g>
            <circle cx="62" cy="72" r="20" fill="#FFE9A8" stroke={OUTLINE} strokeWidth="3" />
            <polygon points="88,46 132,30 132,78 88,62" fill="#4F7DF3" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" style={anim('ew-pulse', 1.0)} />
          </g>
        );

      // POSTURES (+6)
      case 'slouch':
        return (
          <g>
            {ground(108)}
            <path d="M54 106 Q50 62 78 50" fill="none" stroke="#2CB1BC" strokeWidth="14" strokeLinecap="round" />
            <circle cx="90" cy="46" r="14" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" style={anim('ew-bob', 2.0)} />
          </g>
        );
      case 'squat':
        return (
          <g>
            {ground(108)}
            <g style={{ transformOrigin: '80px 106px', ...anim('ew-squish-y', 1.6) }}>
              <circle cx="80" cy="42" r="14" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" />
              <rect x="64" y="56" width="32" height="28" rx="10" fill="#2CB1BC" stroke={OUTLINE} strokeWidth="2.8" />
              <path d="M68 84 L54 96 L64 106 M92 84 L106 96 L96 106" fill="none" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      case 'lie':
        return (
          <g>
            {ground(100)}
            <rect x="34" y="72" width="68" height="22" rx="11" fill="#2CB1BC" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="114" cy="76" r="15" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" />
            <text x="122" y="48" fontSize="14" fontWeight="800" fill="#2CB1BC" style={anim('ew-rise-fade', 2.0)}>Z</text>
          </g>
        );
      case 'hunch':
        return (
          <g>
            {ground(108)}
            <path d="M56 104 Q62 48 102 60" fill="none" stroke="#68727D" strokeWidth="14" strokeLinecap="round" />
            <circle cx="106" cy="64" r="14" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" style={anim('ew-bob', 2.2)} />
          </g>
        );
      case 'duck':
        return (
          <g>
            {ground(108)}
            <rect x="34" y="34" width="92" height="12" rx="6" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.6" style={anim('ew-slide-x', 1.5)} />
            <g style={anim('ew-press-down', 1.5)}>
              <circle cx="80" cy="64" r="15" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" />
              <rect x="64" y="78" width="32" height="24" rx="8" fill="#2CB1BC" stroke={OUTLINE} strokeWidth="2.8" />
            </g>
          </g>
        );
      case 'balance':
        return (
          <g>
            <line x1="22" y1="98" x2="138" y2="98" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            <g style={{ transformOrigin: '80px 96px', ...anim('ew-wiggle', 1.8) }}>
              <circle cx="80" cy="36" r="13" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.8" />
              <line x1="48" y1="58" x2="112" y2="58" stroke="#2CB1BC" strokeWidth="6" strokeLinecap="round" />
              <line x1="80" y1="49" x2="80" y2="96" stroke={OUTLINE} strokeWidth="6" strokeLinecap="round" />
            </g>
          </g>
        );

      // PHYSICS (+6)
      case 'expand':
        return (
          <g>
            <circle cx="80" cy="66" r="26" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 1.4) }} />
            <path d="M80 20 L80 30 M80 102 L80 112 M34 66 L44 66 M116 66 L126 66" stroke="#E06458" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'shrink':
        return (
          <g>
            <rect x="52" y="38" width="56" height="56" rx="10" fill="none" stroke="#CBD3DC" strokeWidth="2.5" strokeDasharray="5 4" />
            <rect x="62" y="48" width="36" height="36" rx="8" fill="#8A6BE8" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 1.4) }} />
          </g>
        );
      case 'dissolve':
        return (
          <g>
            <path d="M40 52 L120 52 L112 104 L48 104 Z" fill="#BCE9FA" stroke={OUTLINE} strokeWidth="3" />
            <rect x="64" y="64" width="32" height="26" rx="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.4" opacity="0.85" style={{ transformOrigin: '80px 77px', ...anim('ew-pulse', 2.0) }} />
            <circle cx="62" cy="70" r="3" fill="#FFFFFF" style={anim('ew-rise-fade', 1.4)} />
            <circle cx="96" cy="74" r="2.5" fill="#FFFFFF" style={anim('ew-rise-fade', 1.7)} />
          </g>
        );
      case 'freeze':
        return (
          <g>
            <rect x="50" y="36" width="60" height="60" rx="10" fill="#BFE8FF" stroke="#3B9EE8" strokeWidth="3.5" style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 2.0) }} />
            <path d="M80 46 L80 86 M60 66 L100 66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'spill':
        return (
          <g>
            <g style={{ transformOrigin: '60px 64px', ...anim('ew-tilt-right', 1.8) }}>
              <path d="M38 44 L76 44 L72 86 L42 86 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" />
              <rect x="44" y="60" width="26" height="22" fill="#3B9EE8" />
            </g>
            <ellipse cx="102" cy="100" rx="34" ry="9" fill="#8CD3FA" stroke="#3B9EE8" strokeWidth="2.4" style={{ transformOrigin: '102px 100px', ...anim('ew-pulse', 1.8) }} />
          </g>
        );
      case 'dent':
      default:
        return (
          <g>
            <path d="M40 50 L120 50 L120 96 L40 96 Z" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <path d="M60 50 Q80 74 100 50 Z" fill="#8A96A3" stroke={OUTLINE} strokeWidth="2.6" />
            <circle cx="80" cy="34" r="10" fill="#E06458" stroke={OUTLINE} strokeWidth="2.6" style={anim('ew-dip', 1.2)} />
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
