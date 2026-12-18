import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const OUTLINE = '#2C2825';

export const HomeStyleAnimator: React.FC<AnimatorProps> = ({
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

  const shirtBase = (color: string, children?: React.ReactNode) => (
    <g>
      <path
        d="M52 38 L34 52 L42 66 L54 58 L54 104 L106 104 L106 58 L118 66 L126 52 L108 38 Q80 48 52 38 Z"
        fill={color}
        stroke={OUTLINE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {children}
    </g>
  );

  const headOutline = (hair: React.ReactNode) => (
    <g>
      <circle cx="80" cy="68" r="26" fill="#FFE0C2" stroke={OUTLINE} strokeWidth="3" />
      <circle cx="71" cy="70" r="2.5" fill={OUTLINE} />
      <circle cx="89" cy="70" r="2.5" fill={OUTLINE} />
      <path d="M74 80 Q80 85 86 80" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      {hair}
    </g>
  );

  const renderScene = () => {
    switch (wordId) {
      // CLEANING (14)
      case 'dust':
        return (
          <g>
            <line x1="24" y1="98" x2="136" y2="98" stroke="#D5C8B8" strokeWidth="4" strokeLinecap="round" />
            <g style={{ transformOrigin: '116px 68px', ...anim('ew-wiggle', 1.1) }}>
              <line x1="92" y1="74" x2="130" y2="66" stroke="#8C5A3C" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="72" cy="76" rx="22" ry="12" fill="#8CD3FA" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <circle cx="48" cy="66" r="3" fill="#B5AFA6" style={anim('ew-rise-fade', 1.2)} />
            <circle cx="62" cy="58" r="2.5" fill="#B5AFA6" style={anim('ew-rise-fade', 1.5)} />
          </g>
        );
      case 'wipe':
        return (
          <g>
            <rect x="28" y="88" width="104" height="12" rx="4" fill="#E5DDD2" stroke={OUTLINE} strokeWidth="3" />
            <rect x="56" y="68" width="44" height="20" rx="6" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" style={anim('ew-slide-x', 1.2)} />
          </g>
        );
      case 'soak':
        return (
          <g>
            <path d="M36 52 L124 52 L116 104 L44 104 Z" fill="#BCE9FA" stroke={OUTLINE} strokeWidth="3" />
            <rect x="56" y="72" width="48" height="22" rx="6" fill="#EC6B92" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-bob', 2.0)} />
            <circle cx="64" cy="58" r="4" fill="#FFFFFF" style={anim('ew-rise-fade', 1.8)} />
            <circle cx="96" cy="58" r="4" fill="#FFFFFF" style={anim('ew-rise-fade', 2.2)} />
          </g>
        );
      case 'rinse':
        return (
          <g>
            <path d="M52 28 L108 28 L100 44 L60 44 Z" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-drip', 0.8)}>
              <line x1="66" y1="48" x2="66" y2="74" stroke="#3B9EE8" strokeWidth="3" strokeLinecap="round" />
              <line x1="80" y1="50" x2="80" y2="78" stroke="#3B9EE8" strokeWidth="3" strokeLinecap="round" />
              <line x1="94" y1="48" x2="94" y2="74" stroke="#3B9EE8" strokeWidth="3" strokeLinecap="round" />
            </g>
            <ellipse cx="80" cy="94" rx="28" ry="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          </g>
        );
      case 'sweep':
        return (
          <g>
            <line x1="24" y1="106" x2="136" y2="106" stroke="#D5C8B8" strokeWidth="4" strokeLinecap="round" />
            <g style={{ transformOrigin: '80px 30px', ...anim('ew-wiggle', 1.0) }}>
              <line x1="80" y1="26" x2="80" y2="82" stroke="#8C5A3C" strokeWidth="4" strokeLinecap="round" />
              <polygon points="62,82 98,82 106,104 54,104" fill="#F2B84B" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            </g>
          </g>
        );
      case 'hang':
        return (
          <g>
            <line x1="20" y1="36" x2="140" y2="36" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <g style={{ transformOrigin: '80px 36px', ...anim('ew-wiggle', 1.8) }}>
              <path d="M80 36 L60 48 L100 48 Z" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <rect x="60" y="48" width="40" height="48" rx="6" fill="#7FD1AE" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'sort':
        return (
          <g>
            <rect x="36" y="76" width="34" height="28" rx="6" fill="#BFE0FA" stroke={OUTLINE} strokeWidth="3" />
            <rect x="90" y="76" width="34" height="28" rx="6" fill="#FAD2BD" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="53" cy="54" r="9" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-bob', 1.2)} />
            <circle cx="107" cy="54" r="9" fill="#F27D42" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-bob', 1.4)} />
          </g>
        );
      case 'declutter':
        return (
          <g>
            <rect x="38" y="42" width="84" height="62" rx="10" fill="#F6EFE6" stroke={OUTLINE} strokeWidth="3" />
            <rect x="52" y="58" width="22" height="28" rx="4" fill="#34B37E" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="86" y="58" width="22" height="28" rx="4" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="80" cy="40" r="6" fill="#FFCA3A" style={anim('ew-spark', 1.2)} />
          </g>
        );
      case 'polish':
        return (
          <g>
            <ellipse cx="80" cy="76" rx="34" ry="20" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" />
            <path d="M56 54 L62 42 L68 54 L80 60 L68 66 L62 78 L56 66 L44 60 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" style={anim('ew-spark', 0.9)} />
            <path d="M98 48 L102 40 L106 48 L114 52 L106 56 L102 64 L98 56 L90 52 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" style={anim('ew-spark', 1.2)} />
          </g>
        );
      case 'mop':
        return (
          <g>
            <ellipse cx="80" cy="102" rx="42" ry="8" fill="#BCE9FA" />
            <g style={anim('ew-slide-x', 1.1)}>
              <line x1="80" y1="26" x2="80" y2="86" stroke="#3B9EE8" strokeWidth="4" strokeLinecap="round" />
              <rect x="58" y="84" width="44" height="16" rx="6" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'vacuum':
        return (
          <g>
            <line x1="24" y1="104" x2="136" y2="104" stroke="#E5DDD2" strokeWidth="4" strokeLinecap="round" />
            <g style={anim('ew-slide-x', 1.2)}>
              <line x1="94" y1="30" x2="72" y2="90" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
              <rect x="52" y="88" width="40" height="14" rx="4" fill="#E85A4F" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'iron':
        return (
          <g>
            <rect x="30" y="92" width="100" height="14" rx="6" fill="#F0E6D8" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-slide-x', 1.1)}>
              <path d="M52 70 L102 70 L114 88 L48 88 Z" fill="#3B9EE8" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <path d="M64 70 L64 58 L96 58 L96 70" fill="none" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      case 'wring':
        return (
          <g>
            <g style={{ transformOrigin: '80px 66px', ...anim('ew-wiggle', 0.8) }}>
              <path d="M40 56 Q60 72 80 56 Q100 72 120 56 Q100 84 80 68 Q60 84 40 56 Z" fill="#8CD3FA" stroke={OUTLINE} strokeWidth="3" />
            </g>
            <circle cx="72" cy="96" r="4" fill="#3B9EE8" style={anim('ew-drip', 0.9)} />
            <circle cx="88" cy="100" r="4" fill="#3B9EE8" style={anim('ew-drip', 1.1)} />
          </g>
        );
      case 'scrub':
        return (
          <g>
            <rect x="30" y="88" width="100" height="14" rx="4" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-shake-x', 0.45)}>
              <rect x="54" y="64" width="52" height="14" rx="6" fill="#F27D42" stroke={OUTLINE} strokeWidth="3" />
              <line x1="62" y1="78" x2="62" y2="88" stroke={OUTLINE} strokeWidth="3" />
              <line x1="74" y1="78" x2="74" y2="88" stroke={OUTLINE} strokeWidth="3" />
              <line x1="86" y1="78" x2="86" y2="88" stroke={OUTLINE} strokeWidth="3" />
              <line x1="98" y1="78" x2="98" y2="88" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );

      // CLOTHES (14)
      case 'slip-on':
        return (
          <g>
            <path d="M44 74 L96 74 L112 96 L40 96 Z" fill="#7A68EE" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M48 44 L68 44 L68 74 L48 74 Z" fill="#F8C8A0" stroke={OUTLINE} strokeWidth="3" style={anim('ew-dip', 1.2)} />
          </g>
        );
      case 'zip':
        return (
          <g>
            <rect x="46" y="34" width="68" height="72" rx="10" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <line x1="80" y1="36" x2="80" y2="104" stroke={OUTLINE} strokeWidth="3" strokeDasharray="4 4" />
            <rect x="74" y="54" width="12" height="16" rx="3" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-dip', 1.2)} />
          </g>
        );
      case 'button':
        return shirtBase('#8FC9F9', (
          <>
            <circle cx="80" cy="58" r="5" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-pulse', 1.3)} />
            <circle cx="80" cy="74" r="5" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-pulse', 1.5)} />
            <circle cx="80" cy="90" r="5" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-pulse', 1.7)} />
          </>
        ));
      case 'tie':
        return (
          <g>
            <ellipse cx="80" cy="84" rx="22" ry="12" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
            <g style={{ transformOrigin: '80px 72px', ...anim('ew-stretch-x', 1.2) }}>
              <path d="M80 72 Q58 54 64 46 Q74 44 80 72 Q86 44 96 46 Q102 54 80 72 Z" fill="#EC6B92" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );
      case 'tuck':
        return (
          <g>
            <rect x="56" y="42" width="48" height="40" rx="6" fill="#BFE0FA" stroke={OUTLINE} strokeWidth="3" style={anim('ew-dip', 1.4)} />
            <rect x="52" y="76" width="56" height="32" rx="6" fill="#3A7BD5" stroke={OUTLINE} strokeWidth="3" />
          </g>
        );
      case 'roll-up':
        return (
          <g>
            <rect x="54" y="34" width="52" height="58" rx="8" fill="#7FD1AE" stroke={OUTLINE} strokeWidth="3" />
            <rect x="52" y="74" width="56" height="14" rx="5" fill="#D5F4E6" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.1)} />
          </g>
        );
      case 'baggy':
        return (
          <g style={{ transformOrigin: '80px 72px', ...anim('ew-wiggle', 1.6) }}>
            <path d="M40 36 L22 58 L38 72 L46 60 L44 106 L116 106 L114 60 L122 72 L138 58 L120 36 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          </g>
        );
      case 'snug':
        return (
          <g style={{ transformOrigin: '80px 72px', ...anim('ew-pulse', 1.4) }}>
            <path d="M60 38 L100 38 L96 104 L64 104 Z" fill="#EC6B92" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          </g>
        );
      case 'striped':
        return shirtBase('#FFFFFF', (
          <>
            {[54, 68, 82, 94].map((y) => (
              <line key={y} x1="56" y1={y} x2="104" y2={y} stroke="#3B9EE8" strokeWidth="5" />
            ))}
          </>
        ));
      case 'plaid':
        return shirtBase('#F27D42', (
          <>
            <line x1="68" y1="42" x2="68" y2="102" stroke={OUTLINE} strokeWidth="3" opacity="0.55" />
            <line x1="92" y1="42" x2="92" y2="102" stroke={OUTLINE} strokeWidth="3" opacity="0.55" />
            <line x1="56" y1="64" x2="104" y2="64" stroke={OUTLINE} strokeWidth="3" opacity="0.55" />
            <line x1="56" y1="86" x2="104" y2="86" stroke={OUTLINE} strokeWidth="3" opacity="0.55" />
          </>
        ));
      case 'polka-dot':
        return shirtBase('#FAD2E1', (
          <>
            <circle cx="68" cy="60" r="4.5" fill="#EC407A" />
            <circle cx="90" cy="62" r="4.5" fill="#EC407A" />
            <circle cx="78" cy="78" r="4.5" fill="#EC407A" />
            <circle cx="66" cy="92" r="4.5" fill="#EC407A" />
            <circle cx="92" cy="92" r="4.5" fill="#EC407A" />
          </>
        ));
      case 'wrinkled':
        return shirtBase('#E8E4DC', (
          <g style={anim('ew-shake-x', 1.4)}>
            <path d="M62 62 L72 68 L64 76 L76 82" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M96 58 L86 66 L94 74 L84 84" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ));
      case 'faded':
        return shirtBase('#A4B8D8', (
          <ellipse cx="80" cy="72" rx="16" ry="20" fill="#E3EBF6" opacity="0.8" style={anim('ew-pulse', 2.0)} />
        ));
      case 'frayed':
        return (
          <g>
            <rect x="50" y="42" width="60" height="52" rx="6" fill="#6D9DC5" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-wiggle', 1.0)}>
              <line x1="56" y1="94" x2="54" y2="108" stroke={OUTLINE} strokeWidth="2.5" />
              <line x1="68" y1="94" x2="72" y2="108" stroke={OUTLINE} strokeWidth="2.5" />
              <line x1="82" y1="94" x2="80" y2="110" stroke={OUTLINE} strokeWidth="2.5" />
              <line x1="96" y1="94" x2="100" y2="108" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );

      // HAIRCUTS (12)
      case 'trim':
        return (
          <g>
            {headOutline(
              <path d="M52 66 Q52 34 80 34 Q108 34 108 66 L104 92 L56 92 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" />
            )}
            <g style={anim('ew-slide-x', 1.3)}>
              <line x1="100" y1="88" x2="128" y2="96" stroke="#BFC7D1" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="100" y1="98" x2="128" y2="88" stroke="#BFC7D1" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'part':
        return headOutline(
          <g>
            <path d="M52 64 Q54 34 80 38 Q106 34 108 64 Q94 48 80 48 Q66 48 52 64 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" />
            <line x1="80" y1="34" x2="80" y2="48" stroke="#FFF2EB" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'bangs':
        return headOutline(
          <path d="M52 64 Q52 34 80 34 Q108 34 108 64 L100 56 L90 62 L80 56 L70 62 L60 56 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.6)} />
        );
      case 'ponytail':
        return (
          <g>
            <path d="M104 54 Q130 48 122 88 Q108 82 104 62 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '104px 56px', ...anim('ew-wiggle', 1.1) }} />
            {headOutline(<path d="M54 64 Q54 36 80 36 Q106 36 106 64 Q90 48 80 48 Q66 48 54 64 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" />)}
          </g>
        );
      case 'bun':
        return (
          <g>
            <circle cx="80" cy="30" r="14" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" style={anim('ew-pulse', 1.8)} />
            {headOutline(<path d="M54 64 Q54 36 80 36 Q106 36 106 64 Q90 48 80 48 Q66 48 54 64 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" />)}
          </g>
        );
      case 'braid':
        return (
          <g>
            {headOutline(<path d="M54 62 Q54 36 80 36 Q106 36 106 62 Q90 48 80 48 Q66 48 54 62 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" />)}
            <g style={{ transformOrigin: '104px 68px', ...anim('ew-wiggle', 1.4) }}>
              <circle cx="106" cy="76" r="7" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="108" cy="88" r="6" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="108" cy="99" r="5" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );
      case 'blow-dry':
        return (
          <g>
            {headOutline(<path d="M52 64 Q52 34 80 34 Q108 34 108 64 Q90 48 80 48 Q66 48 52 64 Z" fill="#6B442A" stroke={OUTLINE} strokeWidth="3" />)}
            <path d="M24 56 L46 56 L46 68 L24 68 Z" fill="#EC6B92" stroke={OUTLINE} strokeWidth="3" />
            <line x1="50" y1="58" x2="64" y2="54" stroke="#8CD3FA" strokeWidth="3" strokeLinecap="round" style={anim('ew-slide-right', 0.8)} />
          </g>
        );
      case 'layer':
        return headOutline(
          <g>
            <path d="M48 88 Q48 34 80 34 Q112 34 112 88 L102 82 L106 68 L54 68 L58 82 Z" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="3" />
          </g>
        );
      case 'fade':
        return headOutline(
          <g>
            <path d="M54 58 Q54 34 80 34 Q106 34 106 58 Z" fill="#2C2825" />
            <path d="M54 58 L54 70 M106 58 L106 70" stroke="#9E9890" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'perm':
        return headOutline(
          <g style={anim('ew-bob', 1.4)}>
            <circle cx="58" cy="48" r="10" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="72" cy="40" r="10" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="88" cy="40" r="10" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="102" cy="48" r="10" fill="#6B442A" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        );
      case 'dye':
        return (
          <g>
            {headOutline(<path d="M52 62 Q52 34 80 34 Q108 34 108 62 Q90 48 80 48 Q66 48 52 62 Z" fill="#D8648C" stroke={OUTLINE} strokeWidth="3" />)}
            <line x1="108" y1="26" x2="90" y2="44" stroke="#FFCA3A" strokeWidth="4" strokeLinecap="round" style={anim('ew-wiggle', 1.0)} />
          </g>
        );
      case 'buzz':
      default:
        return headOutline(
          <path d="M54 60 Q54 36 80 36 Q106 36 106 60 Q92 48 80 48 Q68 48 54 60 Z" fill="#4E4A47" stroke={OUTLINE} strokeWidth="3" />
        );
    }
  };

  return (
    <svg viewBox="0 0 160 132" className={`w-full h-full select-none ${className}`} aria-hidden="true">
      {renderScene()}
    </svg>
  );
};
