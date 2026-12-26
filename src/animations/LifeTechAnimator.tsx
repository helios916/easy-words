import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const OUTLINE = '#2C2825';

export const LifeTechAnimator: React.FC<AnimatorProps> = ({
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

  const buddyHead = (face: React.ReactNode, animStyle?: React.CSSProperties) => (
    <g style={animStyle}>
      <circle cx="80" cy="68" r="28" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
      {face}
    </g>
  );

  const phoneFrame = (content: React.ReactNode) => (
    <g>
      <rect x="46" y="20" width="68" height="92" rx="12" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" />
      <rect x="52" y="30" width="56" height="72" rx="6" fill="#F0F4FA" stroke={OUTLINE} strokeWidth="2" />
      {content}
    </g>
  );

  const carTop = (color: string, animStyle?: React.CSSProperties, origin = '80px 68px') => (
    <g style={{ transformOrigin: origin, ...animStyle }}>
      <rect x="64" y="48" width="32" height="44" rx="8" fill={color} stroke={OUTLINE} strokeWidth="3" />
      <rect x="69" y="56" width="22" height="12" rx="3" fill="#BCE9FA" stroke={OUTLINE} strokeWidth="2" />
    </g>
  );

  const renderScene = () => {
    switch (wordId) {
      // HEALTH (14)
      case 'numb':
        return (
          <g>
            <rect x="58" y="46" width="44" height="48" rx="14" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" opacity="0.75" style={anim('ew-pulse', 2.0)} />
            <circle cx="68" cy="62" r="2.5" fill="#8A96A3" />
            <circle cx="80" cy="72" r="2.5" fill="#8A96A3" />
            <circle cx="92" cy="62" r="2.5" fill="#8A96A3" />
            <circle cx="74" cy="82" r="2.5" fill="#8A96A3" />
          </g>
        );
      case 'tingle':
        return (
          <g>
            <circle cx="80" cy="68" r="24" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <path d="M58 50 L50 42 M102 50 L110 42 M80 34 L80 26 M58 86 L50 94 M102 86 L110 94" stroke="#FFCA3A" strokeWidth="3" strokeLinecap="round" style={anim('ew-spark', 0.7)} />
          </g>
        );
      case 'itch':
        return (
          <g>
            <circle cx="80" cy="72" r="24" fill="#F8C8A0" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="74" cy="70" r="8" fill="#FF7B89" opacity="0.75" style={anim('ew-pulse', 0.9)} />
            <path d="M98 46 L82 64 M104 52 L88 70" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" style={anim('ew-shake-x', 0.5)} />
          </g>
        );
      case 'ache':
        return buddyHead(
          <>
            <path d="M66 64 L74 68 M94 64 L86 68" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <path d="M72 82 Q80 76 88 82" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="68" r="34" fill="none" stroke="#E6536C" strokeWidth="2.5" strokeDasharray="6 4" style={anim('ew-pulse', 1.8)} />
          </>
        );
      case 'dizzy':
        return buddyHead(
          <>
            <circle cx="70" cy="64" r="6" fill="none" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="90" cy="64" r="6" fill="none" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M72 82 Q80 78 88 82" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          </>,
          { transformOrigin: '80px 68px', ...anim('ew-wiggle', 1.1) }
        );
      case 'sweat':
        return buddyHead(
          <>
            <circle cx="70" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="90" cy="64" r="2.5" fill={OUTLINE} />
            <path d="M74 78 Q80 82 86 78" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="102" cy="58" r="4.5" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.1)} />
            <circle cx="58" cy="64" r="4" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.4)} />
          </>
        );
      case 'shiver':
        return buddyHead(
          <>
            <circle cx="70" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="90" cy="64" r="2.5" fill={OUTLINE} strokeWidth="2.5" />
            <path d="M68 80 L74 76 L80 80 L86 76 L92 80" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          </>,
          anim('ew-shake-x', 0.35)
        );
      case 'hiccup':
        return buddyHead(
          <>
            <circle cx="70" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="90" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="80" cy="80" r="5" fill="#E6536C" stroke={OUTLINE} strokeWidth="2" />
          </>,
          anim('ew-bob-big', 0.85)
        );
      case 'bruise':
        return (
          <g>
            <rect x="48" y="48" width="64" height="44" rx="18" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="70" rx="14" ry="10" fill="#8A6BE8" opacity="0.72" style={anim('ew-pulse', 1.6)} />
          </g>
        );
      case 'swell':
        return (
          <g>
            <circle cx="80" cy="68" r="24" fill="#FFC4CC" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 68px', ...anim('ew-pulse', 1.3) }} />
          </g>
        );
      case 'cough':
        return buddyHead(
          <>
            <path d="M66 64 L74 64 M86 64 L94 64" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="80" rx="8" ry="6" fill="#E6536C" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M98 76 L118 70 M100 84 L120 84" stroke="#E6536C" strokeWidth="3" strokeLinecap="round" style={anim('ew-slide-right', 0.8)} />
          </>
        );
      case 'sneeze':
        return buddyHead(
          <>
            <path d="M66 62 L74 66 M94 62 L86 66" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="80" rx="9" ry="7" fill="#E6536C" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M102 76 L124 64 M102 84 L126 84 M102 92 L122 100" stroke="#3B9EE8" strokeWidth="3" strokeLinecap="round" style={anim('ew-pop', 0.65)} />
          </>,
          { transformOrigin: '80px 68px', ...anim('ew-chop', 0.9) }
        );
      case 'sting':
        return (
          <g>
            <circle cx="80" cy="70" r="24" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            <path d="M74 64 L86 76 M86 64 L74 76" stroke="#E53935" strokeWidth="4" strokeLinecap="round" style={anim('ew-pop', 0.7)} />
          </g>
        );
      case 'throb':
        return (
          <g>
            <circle cx="80" cy="68" r="22" fill="#FF6B81" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 68px', ...anim('ew-pop', 0.75) }} />
            <circle cx="80" cy="68" r="32" fill="none" stroke="#E6536C" strokeWidth="3" style={{ transformOrigin: '80px 68px', ...anim('ew-ripple', 0.75) }} />
          </g>
        );
      // HEALTH (+4)
      case 'cramp':
        return (
          <g>
            <path d="M40 68 Q60 44 80 68 Q100 92 120 68" fill="none" stroke="#E6536C" strokeWidth="14" strokeLinecap="round" style={anim('ew-shake-x', 0.45)} />
            <path d="M62 42 L74 52 M98 42 L86 52" stroke="#E53935" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'nausea':
        return buddyHead(
          <>
            <path d="M66 64 Q72 58 76 64 M84 64 Q88 58 94 64" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M66 80 Q73 74 80 80 Q87 86 94 80" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="80" cy="68" r="34" fill="none" stroke="#7DC95E" strokeWidth="3" strokeDasharray="5 5" style={anim('ew-spin', 3.5, 'linear')} />
          </>
        );
      case 'rash':
        return (
          <g>
            <rect x="44" y="44" width="72" height="48" rx="18" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
            {[[64, 62], [78, 56], [92, 68], [72, 78], [86, 76]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#E6536C" style={anim('ew-pulse', 1.1 + i * 0.15)} />
            ))}
          </g>
        );
      case 'sprain':
        return (
          <g>
            <path d="M72 28 L72 78 Q72 96 106 96" fill="none" stroke="#FFE0C2" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M72 28 L72 78 Q72 96 106 96" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="72" cy="84" r="14" fill="#FF6B81" opacity="0.6" style={anim('ew-pulse', 1.0)} />
          </g>
        );

      // DRIVING (12)
      case 'yield':
        return (
          <g>
            <polygon points="80,96 46,36 114,36" fill="#FFFFFF" stroke="#E53935" strokeWidth="7" strokeLinejoin="round" style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 1.6) }} />
          </g>
        );
      case 'brake':
        return (
          <g>
            <line x1="20" y1="100" x2="140" y2="100" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <g style={anim('ew-slide-x', 1.4)}>
              <rect x="46" y="66" width="60" height="26" rx="8" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="46" cy="78" r="6" fill="#FF3B30" style={anim('ew-pop', 0.7)} />
              <circle cx="62" cy="94" r="8" fill="#464D57" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="92" cy="94" r="8" fill="#464D57" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'reverse':
        return (
          <g>
            <path d="M52 44 L36 52 L52 60" fill="none" stroke="#3A7BD5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="38" y1="52" x2="72" y2="52" stroke="#3A7BD5" strokeWidth="3.5" strokeLinecap="round" />
            <g style={anim('ew-swipe-left', 1.4)}>
              <rect x="58" y="68" width="56" height="26" rx="8" fill="#F29F38" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="70" cy="96" r="7" fill="#464D57" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="102" cy="96" r="7" fill="#464D57" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'parallel-park':
        return (
          <g>
            <rect x="26" y="24" width="24" height="34" rx="6" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="110" y="24" width="24" height="34" rx="6" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="64" y="24" width="32" height="36" rx="6" fill="none" stroke="#3A7BD5" strokeWidth="2.5" strokeDasharray="4 4" />
            <g style={anim('ew-bob-big', 1.8)}>
              <rect x="64" y="70" width="32" height="36" rx="6" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'steer':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-wiggle', 1.2) }}>
            <circle cx="80" cy="66" r="34" fill="none" stroke={OUTLINE} strokeWidth="7" />
            <circle cx="80" cy="66" r="9" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" />
            <line x1="48" y1="66" x2="112" y2="66" stroke={OUTLINE} strokeWidth="5" />
            <line x1="80" y1="75" x2="80" y2="98" stroke={OUTLINE} strokeWidth="5" />
          </g>
        );
      case 'merge':
        return (
          <g>
            <line x1="30" y1="46" x2="130" y2="46" stroke="#CBD3DC" strokeWidth="4" strokeDasharray="6 6" />
            <line x1="30" y1="92" x2="130" y2="92" stroke="#CBD3DC" strokeWidth="4" strokeDasharray="6 6" />
            <rect x="52" y="54" width="52" height="24" rx="8" fill="#34B37E" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob-big', 1.6)} />
          </g>
        );
      case 'honk':
        return (
          <g>
            <circle cx="64" cy="68" r="24" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '64px 68px', ...anim('ew-pulse', 0.65) }} />
            <path d="M98 54 Q108 68 98 82 M110 46 Q124 68 110 90" fill="none" stroke="#E85A4F" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.65)} />
          </g>
        );
      case 'u-turn':
        return (
          <g>
            <path d="M52 96 L52 54 Q52 32 80 32 Q108 32 108 54 L108 92" fill="none" stroke="#3A7BD5" strokeWidth="6" strokeLinecap="round" />
            <polyline points="96,82 108,96 120,82" fill="none" stroke="#3A7BD5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" style={anim('ew-bob', 1.2)} />
          </g>
        );
      case 'overtake':
        return (
          <g>
            <rect x="54" y="72" width="44" height="24" rx="7" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <rect x="56" y="34" width="44" height="24" rx="7" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" style={anim('ew-slide-right', 1.3)} />
          </g>
        );
      case 'accelerate':
        return (
          <g>
            <g style={anim('ew-slide-right', 0.9)}>
              <rect x="46" y="64" width="56" height="26" rx="8" fill="#E85A4F" stroke={OUTLINE} strokeWidth="3" />
              <line x1="20" y1="72" x2="38" y2="72" stroke="#FFCA3A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="16" y1="82" x2="36" y2="82" stroke="#FFCA3A" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'swerve':
        return carTop('#F27D42', anim('ew-swerve', 1.4));
      case 'skid':
        return (
          <g>
            <path d="M36 96 Q70 92 110 80" fill="none" stroke={OUTLINE} strokeWidth="4" strokeDasharray="6 4" />
            {carTop('#E85A4F', anim('ew-skid', 1.2))}
          </g>
        );
      // DRIVING (+6)
      case 'pull-over':
        return (
          <g>
            <line x1="20" y1="98" x2="140" y2="98" stroke="#CBD3DC" strokeWidth="4" />
            <rect x="46" y="64" width="54" height="24" rx="7" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob-big', 1.8)} />
          </g>
        );
      case 'tailgate':
        return (
          <g>
            <rect x="86" y="64" width="44" height="24" rx="7" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <rect x="36" y="64" width="44" height="24" rx="7" fill="#E85A4F" stroke={OUTLINE} strokeWidth="3" style={anim('ew-slide-right', 0.9)} />
          </g>
        );
      case 'stall':
        return (
          <g>
            <rect x="48" y="66" width="60" height="26" rx="8" fill="#68727D" stroke={OUTLINE} strokeWidth="3" style={anim('ew-shake-x', 0.5)} />
            <circle cx="94" cy="48" r="7" fill="#CBD3DC" style={anim('ew-rise-fade', 1.3)} />
            <circle cx="106" cy="40" r="5" fill="#DCE2E8" style={anim('ew-rise-fade', 1.6)} />
          </g>
        );
      case 'signal':
        return (
          <g>
            <rect x="46" y="56" width="68" height="32" rx="9" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="110" cy="72" r="8" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.4" style={anim('ew-pop', 0.7)} />
          </g>
        );
      case 'carpool':
        return (
          <g>
            <rect x="40" y="58" width="80" height="34" rx="10" fill="#34B37E" stroke={OUTLINE} strokeWidth="3" />
            {[58, 80, 102].map((cx) => (
              <circle key={cx} cx={cx} cy="50" r="8" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="2.4" />
            ))}
          </g>
        );
      case 'detour':
        return (
          <g>
            <polygon points="80,22 128,70 80,118 32,70" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M58 70 L98 70 M86 58 L100 70 L86 82" fill="none" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" style={anim('ew-bob', 1.2)} />
          </g>
        );

      // GESTURES (12)
      case 'hover':
        return phoneFrame(
          <g style={anim('ew-bob', 1.2)}>
            <rect x="64" y="54" width="32" height="20" rx="6" fill="#C7D6FC" stroke={OUTLINE} strokeWidth="2.5" />
            <polygon points="84,70 98,78 90,82 88,90" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        );
      case 'long-press':
        return phoneFrame(
          <g>
            <circle cx="80" cy="66" r="18" fill="none" stroke="#5C6BC0" strokeWidth="3" style={{ transformOrigin: '80px 66px', ...anim('ew-ripple', 1.6) }} />
            <circle cx="80" cy="66" r="9" fill="#5C6BC0" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        );
      case 'toggle':
        return (
          <g>
            <rect x="44" y="48" width="72" height="36" rx="18" fill="#52C46E" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="66" r="13" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" style={anim('ew-slide-x', 1.2)} />
          </g>
        );
      case 'mute':
        return (
          <g>
            <polygon points="48,58 64,58 84,42 84,90 64,74 48,74" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <line x1="94" y1="54" x2="114" y2="78" stroke="#E53935" strokeWidth="4" strokeLinecap="round" style={anim('ew-pulse', 1.4)} />
            <line x1="114" y1="54" x2="94" y2="78" stroke="#E53935" strokeWidth="4" strokeLinecap="round" style={anim('ew-pulse', 1.4)} />
          </g>
        );
      case 'pin':
        return (
          <g style={anim('ew-dip', 1.4)}>
            <path d="M66 36 L94 36 L88 58 L98 68 L62 68 L72 58 Z" fill="#E85A4F" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <line x1="80" y1="68" x2="80" y2="96" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'archive':
        return (
          <g>
            <rect x="44" y="54" width="72" height="44" rx="8" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <rect x="40" y="42" width="80" height="16" rx="4" fill="#DCE2E8" stroke={OUTLINE} strokeWidth="3" />
            <rect x="66" y="70" width="28" height="8" rx="3" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-dip', 1.4)} />
          </g>
        );
      case 'crop':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 1.5) }}>
            <path d="M52 34 L52 88 L108 88" fill="none" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            <path d="M38 48 L96 48 L96 102" fill="none" stroke="#5C6BC0" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'refresh':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-spin', 1.6, 'linear') }}>
            <path d="M56 66 A24 24 0 1 1 80 90" fill="none" stroke="#5C6BC0" strokeWidth="5" strokeLinecap="round" />
            <polygon points="74,90 86,82 86,98" fill="#5C6BC0" />
          </g>
        );
      case 'scroll':
        return phoneFrame(
          <g style={anim('ew-scroll-up', 1.6)}>
            <rect x="60" y="44" width="40" height="14" rx="4" fill="#5C6BC0" />
            <rect x="60" y="64" width="40" height="14" rx="4" fill="#8C9EFF" />
          </g>
        );
      case 'swipe':
        return phoneFrame(
          <rect x="58" y="48" width="44" height="36" rx="8" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-swipe-left', 1.2)} />
        );
      case 'drag':
        return phoneFrame(
          <rect x="66" y="54" width="28" height="24" rx="6" fill="#34B37E" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-slide-x', 1.4)} />
        );
      case 'zoom':
        return phoneFrame(
          <rect x="64" y="50" width="32" height="32" rx="6" fill="#EC6B92" stroke={OUTLINE} strokeWidth="2.5" style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 1.2) }} />
        );
      // GESTURES (+6)
      case 'double-tap':
        return phoneFrame(
          <g>
            <circle cx="80" cy="66" r="20" fill="none" stroke="#5C6BC0" strokeWidth="3" style={{ transformOrigin: '80px 66px', ...anim('ew-ripple', 0.9) }} />
            <circle cx="80" cy="66" r="10" fill="#EC6B92" stroke={OUTLINE} strokeWidth="2.4" style={{ transformOrigin: '80px 66px', ...anim('ew-pop', 0.9) }} />
          </g>
        );
      case 'bookmark':
        return (
          <g style={anim('ew-bob', 1.6)}>
            <path d="M56 26 L104 26 L104 106 L80 86 L56 106 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          </g>
        );
      case 'paste':
        return (
          <g>
            <rect x="48" y="34" width="64" height="72" rx="8" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" />
            <rect x="62" y="24" width="36" height="16" rx="4" fill="#5C6BC0" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="60" y="54" width="40" height="34" rx="4" fill="#C7D6FC" stroke={OUTLINE} strokeWidth="2.2" style={anim('ew-pop', 1.3)} />
          </g>
        );
      case 'undo':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-wiggle', 1.4) }}>
            <path d="M52 54 L94 54 A22 22 0 1 1 94 98 L68 98" fill="none" stroke="#5C6BC0" strokeWidth="6" strokeLinecap="round" />
            <polyline points="66,40 48,54 66,68" fill="none" stroke="#5C6BC0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case 'filter':
        return (
          <g>
            <polygon points="36,34 124,34 92,74 92,106 68,94 68,74" fill="#8C9EFF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="80" cy="48" r="5" fill="#FFCA3A" style={anim('ew-drip', 1.2)} />
          </g>
        );
      case 'fullscreen':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-pulse', 1.5) }}>
            <path d="M40 52 L40 34 L58 34 M102 34 L120 34 L120 52 M40 80 L40 98 L58 98 M102 98 L120 98 L120 80" fill="none" stroke="#5C6BC0" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      // DIY (12)
      case 'measure':
        return (
          <g>
            <rect x="28" y="54" width="104" height="24" rx="4" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 66px', ...anim('ew-stretch-x', 1.6) }} />
            {[42, 56, 70, 84, 98, 112].map((x) => (
              <line key={x} x1={x} y1="54" x2={x} y2="66" stroke={OUTLINE} strokeWidth="2.5" />
            ))}
          </g>
        );
      case 'level':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-wiggle', 2.0) }}>
            <rect x="28" y="54" width="104" height="24" rx="6" fill="#F29F38" stroke={OUTLINE} strokeWidth="3" />
            <rect x="64" y="58" width="32" height="16" rx="4" fill="#D5F4E6" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="80" cy="66" r="5" fill="#34B37E" stroke={OUTLINE} strokeWidth="2" />
          </g>
        );
      case 'tape':
        return (
          <g>
            <rect x="44" y="68" width="72" height="28" rx="6" fill="#E8E4DC" stroke={OUTLINE} strokeWidth="3" />
            <rect x="58" y="52" width="44" height="22" rx="3" fill="#FFCA3A" fillOpacity="0.85" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-dip', 1.3)} />
          </g>
        );
      case 'glue':
        return (
          <g>
            <path d="M64 42 L96 42 L92 94 L68 94 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
            <polygon points="74,42 86,42 80,26" fill="#F27D42" stroke={OUTLINE} strokeWidth="2.5" />
            <ellipse cx="80" cy="102" rx="18" ry="6" fill="#FFF2BA" stroke={OUTLINE} strokeWidth="2" style={{ transformOrigin: '80px 102px', ...anim('ew-pulse', 1.5) }} />
          </g>
        );
      case 'patch':
        return (
          <g>
            <rect x="40" y="42" width="80" height="54" rx="8" fill="#8CD3FA" stroke={OUTLINE} strokeWidth="3" />
            <rect x="60" y="54" width="40" height="30" rx="6" fill="#F2B880" stroke={OUTLINE} strokeWidth="3" strokeDasharray="4 3" style={anim('ew-press-down', 1.4)} />
          </g>
        );
      case 'sand':
        return (
          <g>
            <rect x="30" y="84" width="100" height="20" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            <rect x="56" y="62" width="48" height="22" rx="5" fill="#C97B2E" stroke={OUTLINE} strokeWidth="3" style={anim('ew-slide-x', 0.9)} />
          </g>
        );
      case 'clamp':
        return (
          <g>
            <path d="M52 34 L104 34 L104 98 L52 98" fill="none" stroke="#E85A4F" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="64" y="56" width="32" height="22" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="68" y1="34" x2="68" y2="56" stroke={OUTLINE} strokeWidth="4" style={anim('ew-dip', 1.2)} />
          </g>
        );
      case 'screw':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-wiggle', 0.8) }}>
            <ellipse cx="80" cy="40" rx="20" ry="8" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <rect x="74" y="48" width="12" height="48" rx="3" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <line x1="72" y1="60" x2="88" y2="56" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="72" y1="72" x2="88" y2="68" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="72" y1="84" x2="88" y2="80" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        );
      case 'pry':
        return (
          <g>
            <rect x="34" y="84" width="92" height="18" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            <path d="M62 84 L112 38" stroke="#E85A4F" strokeWidth="7" strokeLinecap="round" style={{ transformOrigin: '64px 84px', ...anim('ew-wiggle', 1.2) }} />
          </g>
        );
      case 'saw':
        return (
          <g>
            <rect x="32" y="84" width="96" height="18" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-saw', 0.8)}>
              <polygon points="38,52 96,52 96,72 38,64" fill="#CBD3DC" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <rect x="96" y="46" width="22" height="26" rx="6" fill="#F27D42" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'drill':
        return (
          <g>
            <g style={anim('ew-shake-x', 0.25)}>
              <rect x="36" y="42" width="54" height="26" rx="8" fill="#F29F38" stroke={OUTLINE} strokeWidth="3" />
              <rect x="44" y="68" width="18" height="28" rx="5" fill="#464D57" stroke={OUTLINE} strokeWidth="3" />
              <line x1="90" y1="55" x2="128" y2="55" stroke="#BFC7D1" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'hammer':
        return (
          <g>
            <rect x="34" y="88" width="92" height="16" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            <line x1="80" y1="64" x2="80" y2="88" stroke="#8A96A3" strokeWidth="4" />
            <g style={{ transformOrigin: '112px 68px', ...anim('ew-hammer', 0.9) }}>
              <line x1="74" y1="42" x2="114" y2="72" stroke="#8C5A3C" strokeWidth="6" strokeLinecap="round" />
              <rect x="58" y="30" width="34" height="18" rx="4" fill="#5A636E" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      // DIY (+6)
      case 'wrench':
        return (
          <g style={{ transformOrigin: '80px 66px', ...anim('ew-wiggle', 1.1) }}>
            <path d="M52 94 L102 44" stroke="#BFC7D1" strokeWidth="14" strokeLinecap="round" />
            <path d="M52 94 L102 44" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <circle cx="108" cy="38" r="14" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <rect x="104" y="26" width="12" height="14" fill="#FDF5EC" transform="rotate(45 110 33)" />
          </g>
        );
      case 'bolt':
        return (
          <g>
            <polygon points="80,28 106,42 106,58 80,72 54,58 54,42" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <rect x="70" y="68" width="20" height="36" rx="4" fill="#8A96A3" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.4)} />
          </g>
        );
      case 'paint':
        return (
          <g>
            <rect x="44" y="68" width="72" height="34" rx="6" fill="#E85A4F" opacity="0.25" />
            <g style={anim('ew-slide-x', 1.3)}>
              <rect x="54" y="36" width="52" height="24" rx="8" fill="#E85A4F" stroke={OUTLINE} strokeWidth="3" />
              <line x1="80" y1="60" x2="80" y2="96" stroke="#8C5A3C" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'caulk':
        return (
          <g>
            <line x1="28" y1="92" x2="132" y2="92" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <line x1="28" y1="92" x2="132" y2="92" stroke="#CBD3DC" strokeWidth="2.5" />
            <g style={{ transformOrigin: '60px 44px', ...anim('ew-slide-x', 1.6) }}>
              <rect x="40" y="36" width="48" height="22" rx="6" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="2.8" />
              <polygon points="88,42 108,58 88,54" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
          </g>
        );
      case 'file':
        return (
          <g>
            <rect x="30" y="84" width="100" height="18" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-slide-x', 0.8)}>
              <rect x="44" y="66" width="64" height="14" rx="3" fill="#8A96A3" stroke={OUTLINE} strokeWidth="2.6" />
              <rect x="108" y="62" width="22" height="22" rx="6" fill="#F27D42" stroke={OUTLINE} strokeWidth="2.6" />
            </g>
          </g>
        );
      case 'solder':
      default:
        return (
          <g>
            <rect x="34" y="84" width="92" height="18" rx="4" fill="#52C46E" stroke={OUTLINE} strokeWidth="3" />
            <line x1="118" y1="28" x2="80" y2="76" stroke="#BFC7D1" strokeWidth="5" strokeLinecap="round" />
            <circle cx="78" cy="78" r="7" fill="#FFCA3A" stroke="#E85A4F" strokeWidth="2.5" style={anim('ew-spark', 0.6)} />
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
