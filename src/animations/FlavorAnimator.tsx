import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const OUTLINE = '#2C2825';

export const FlavorAnimator: React.FC<AnimatorProps> = ({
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

  const sauceBowl = (color: string, specks?: string) => (
    <>
      <path d="M40 72 Q80 116 120 72 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
      <ellipse cx="80" cy="72" rx="40" ry="12" fill={color} stroke={OUTLINE} strokeWidth="3" />
      {specks && (
        <>
          <circle cx="64" cy="71" r="2.5" fill={specks} />
          <circle cx="84" cy="74" r="2.5" fill={specks} />
          <circle cx="96" cy="70" r="2.5" fill={specks} />
        </>
      )}
    </>
  );

  const cupBase = (layers: Array<{ h: number; color: string }>, iced = false, foam = false) => {
    let curY = 104;
    return (
      <g>
        <path d="M52 44 L108 44 L100 106 L60 106 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
        {layers.map((layer, idx) => {
          curY -= layer.h;
          return (
            <rect
              key={idx}
              x="58"
              y={curY}
              width="44"
              height={layer.h}
              rx="2"
              fill={layer.color}
            />
          );
        })}
        <path d="M52 44 L108 44 L100 106 L60 106 Z" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
        <path d="M106 58 Q122 58 122 72 Q122 86 104 86" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
        {iced && (
          <g style={anim('ew-bob', 1.6)}>
            <rect x="66" y="50" width="12" height="12" rx="2" fill="#D8F3FF" stroke={OUTLINE} strokeWidth="2" />
            <rect x="82" y="54" width="12" height="12" rx="2" fill="#D8F3FF" stroke={OUTLINE} strokeWidth="2" />
          </g>
        )}
        {foam && (
          <g style={anim('ew-bob', 1.5)}>
            <ellipse cx="80" cy="44" rx="26" ry="8" fill="#FFF7EB" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        )}
      </g>
    );
  };

  const renderScene = () => {
    switch (wordId) {
      // SAUCES (16)
      case 'sauce':
        return (
          <g>
            {sauceBowl('#D9483B')}
            <g style={{ transformOrigin: '104px 40px', ...anim('ew-wiggle', 1.4) }}>
              <line x1="106" y1="24" x2="82" y2="68" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="80" cy="68" rx="9" ry="5" fill="#D9483B" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );
      case 'vinaigrette':
        return (
          <g>
            <rect x="58" y="42" width="44" height="64" rx="10" fill="#FFF9E6" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 74px', ...anim('ew-wiggle', 1.2) }} />
            <rect x="61" y="56" width="38" height="22" fill="#F9D54C" />
            <rect x="61" y="78" width="38" height="24" rx="6" fill="#7D4E2D" />
            <rect x="70" y="30" width="20" height="12" rx="3" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        );
      case 'dressing':
        return (
          <g>
            <circle cx="80" cy="84" r="24" fill="#63C76A" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-drip', 1.4)}>
              <path d="M58 40 Q80 48 102 40" fill="none" stroke="#FFF4C8" strokeWidth="7" strokeLinecap="round" />
              <circle cx="80" cy="54" r="5" fill="#FFF4C8" stroke={OUTLINE} strokeWidth="2" />
            </g>
          </g>
        );
      case 'marinade':
        return (
          <g>
            <rect x="40" y="60" width="80" height="44" rx="10" fill="#FFF0E5" stroke={OUTLINE} strokeWidth="3" />
            <rect x="44" y="72" width="72" height="28" rx="6" fill="#A64B2A" />
            <rect x="60" y="76" width="40" height="18" rx="6" fill="#F2B880" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-bob', 1.6)} />
          </g>
        );
      case 'gravy':
        return (
          <g>
            <path d="M38 72 L114 72 Q112 98 80 98 Q44 98 38 72 Z" fill="#EFE8DC" stroke={OUTLINE} strokeWidth="3" />
            <path d="M112 76 Q128 70 124 88" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            <path d="M46 72 Q68 62 98 72" fill="#8C4F2B" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M62 46 Q68 34 62 24 M82 46 Q88 34 82 24" fill="none" stroke="#B8A99A" strokeWidth="3" strokeLinecap="round" style={anim('ew-rise-fade', 1.7)} />
          </g>
        );
      case 'glaze':
        return (
          <g>
            <circle cx="80" cy="76" r="28" fill="#E6A468" stroke={OUTLINE} strokeWidth="3" />
            <path d="M54 70 Q66 86 78 72 Q92 86 106 70 Q98 50 80 50 Q60 50 54 70 Z" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="68" cy="60" r="3.5" fill="#FFFFFF" style={anim('ew-spark', 1.2)} />
            <circle cx="90" cy="58" r="2.5" fill="#FFFFFF" style={anim('ew-spark', 1.5)} />
          </g>
        );
      case 'mayo':
        return sauceBowl('#FFF8DC');
      case 'ranch':
        return sauceBowl('#FFFDF5', '#4DC46E');
      case 'dip':
        return (
          <g>
            {sauceBowl('#FFF2D6', '#D9483B')}
            <polygon points="74,28 96,42 78,68" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" style={anim('ew-dip', 1.4)} />
          </g>
        );
      case 'ketchup':
        return (
          <g>
            <g style={{ transformOrigin: '80px 30px', ...anim('ew-tilt-pour', 1.5) }}>
              <rect x="64" y="24" width="32" height="52" rx="8" fill="#E53935" stroke={OUTLINE} strokeWidth="3" />
              <polygon points="74,76 86,76 80,90" fill="#E53935" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <circle cx="80" cy="100" r="6" fill="#E53935" style={anim('ew-drip', 1.5)} />
          </g>
        );
      case 'relish':
        return sauceBowl('#7DC95E', '#3A7D2C');
      case 'teriyaki':
        return (
          <g>
            {sauceBowl('#5A2E1A')}
            <path d="M58 68 Q80 62 102 68" fill="none" stroke="#FFF4DC" strokeWidth="2.5" strokeLinecap="round" style={anim('ew-spark', 1.4)} />
          </g>
        );
      case 'pesto':
        return sauceBowl('#3FA34D', '#F5E6B8');
      case 'salsa':
        return sauceBowl('#E64833', '#4DC46E');
      case 'mustard':
        return (
          <g>
            <path d="M46 92 Q64 76 80 92 Q96 106 114 90" fill="none" stroke="#F4B400" strokeWidth="9" strokeLinecap="round" style={anim('ew-stretch-x', 1.4)} />
            <rect x="64" y="28" width="32" height="44" rx="8" fill="#F4B400" stroke={OUTLINE} strokeWidth="3" />
          </g>
        );
      case 'chili-oil':
        return (
          <g>
            {sauceBowl('#D9381E', '#FFCA3A')}
            <path d="M62 48 L56 36 M80 44 L80 30 M98 48 L104 36" stroke="#D9381E" strokeWidth="3" strokeLinecap="round" style={anim('ew-pop', 0.9)} />
          </g>
        );

      // TEXTURES (14)
      case 'bland':
        return (
          <g>
            <ellipse cx="80" cy="80" rx="34" ry="18" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="70" cy="78" r="2.5" fill="#A6A096" />
            <circle cx="90" cy="78" r="2.5" fill="#A6A096" />
            <line x1="74" y1="86" x2="86" y2="86" stroke="#A6A096" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'soggy':
        return (
          <g>
            <path d="M44 74 Q80 96 116 74 Q112 96 80 96 Q48 96 44 74 Z" fill="#D4B483" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 88px', ...anim('ew-squish-y', 1.8) }} />
            <circle cx="64" cy="106" r="4" fill="#8CD3FA" style={anim('ew-drip', 1.5)} />
            <circle cx="96" cy="106" r="4" fill="#8CD3FA" style={anim('ew-drip', 1.8)} />
          </g>
        );
      case 'creamy':
        return (
          <g>
            <path d="M48 96 Q80 36 112 96 Z" fill="#FFF2D6" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 86px', ...anim('ew-pulse', 1.8) }} />
            <path d="M58 84 Q80 72 102 84" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'gooey':
        return (
          <g>
            <rect x="44" y="42" width="72" height="18" rx="6" fill="#E89A4B" stroke={OUTLINE} strokeWidth="3" />
            <path d="M58 60 Q70 86 80 60 Q92 94 102 60" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 60px', ...anim('ew-squish-y', 1.5) }} />
          </g>
        );
      case 'tender':
        return (
          <g>
            <ellipse cx="80" cy="82" rx="30" ry="16" fill="#D87D56" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 86px', ...anim('ew-squish-y', 1.4) }} />
            <path d="M80 30 L80 64 M73 56 L80 64 L87 56" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" style={anim('ew-bob', 1.4)} />
          </g>
        );
      case 'juicy':
        return (
          <g>
            <circle cx="80" cy="70" r="26" fill="#F29F38" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="62" cy="96" r="4.5" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.2)} />
            <circle cx="80" cy="100" r="4.5" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.4)} />
            <circle cx="98" cy="96" r="4.5" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.1)} />
          </g>
        );
      case 'greasy':
        return (
          <g>
            <rect x="48" y="54" width="64" height="40" rx="8" fill="#E89A4B" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="64" cy="68" r="5" fill="#FFF3B0" style={anim('ew-spark', 1.2)} />
            <circle cx="92" cy="78" r="6" fill="#FFF3B0" style={anim('ew-spark', 1.5)} />
            <circle cx="80" cy="104" r="4" fill="#F4C430" style={anim('ew-drip', 1.3)} />
          </g>
        );
      case 'chewy':
        return (
          <g>
            <ellipse cx="80" cy="70" rx="28" ry="18" fill="#EC6B92" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 70px', ...anim('ew-stretch-x', 1.1) }} />
          </g>
        );
      case 'flaky':
        return (
          <g>
            <ellipse cx="80" cy="72" rx="32" ry="16" fill="#E8A44B" stroke={OUTLINE} strokeWidth="3" />
            <path d="M54 68 Q80 62 106 68 M56 76 Q80 70 104 76" fill="none" stroke={OUTLINE} strokeWidth="2" />
            <polygon points="56,96 64,92 62,102" fill="#E8A44B" stroke={OUTLINE} strokeWidth="1.5" style={anim('ew-drip', 1.3)} />
            <polygon points="96,94 104,98 98,104" fill="#E8A44B" stroke={OUTLINE} strokeWidth="1.5" style={anim('ew-drip', 1.6)} />
          </g>
        );
      case 'crispy':
        return (
          <g>
            <rect x="48" y="54" width="64" height="36" rx="10" fill="#F4A236" stroke={OUTLINE} strokeWidth="3" />
            <path d="M36 46 L44 52 M124 46 L116 52 M80 34 L80 44" stroke="#E86C3A" strokeWidth="3" strokeLinecap="round" style={anim('ew-spark', 0.9)} />
          </g>
        );
      case 'crunchy':
        return (
          <g>
            <polygon points="80,40 112,90 48,90" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" style={anim('ew-shake-x', 0.6)} />
            <path d="M32 54 L44 60 M128 54 L116 60 M80 24 L80 34" stroke="#E85A4F" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.7)} />
          </g>
        );
      case 'savory':
        return (
          <g>
            <ellipse cx="80" cy="82" rx="32" ry="18" fill="#A65336" stroke={OUTLINE} strokeWidth="3" />
            <path d="M62 56 Q68 42 62 32 M80 54 Q86 40 80 30 M98 56 Q92 42 98 32" fill="none" stroke="#E07A5F" strokeWidth="3" strokeLinecap="round" style={anim('ew-rise-fade', 1.5)} />
          </g>
        );
      case 'tangy':
        return (
          <g>
            <circle cx="80" cy="72" r="26" fill="#FFE14D" stroke={OUTLINE} strokeWidth="3" />
            <path d="M40 50 L48 56 M120 50 L112 56 M40 94 L48 88 M120 94 L112 88" stroke="#52C46E" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.9)} />
          </g>
        );
      case 'spicy':
        return (
          <g>
            <path d="M58 58 Q74 98 106 86 Q88 64 74 52 Z" fill="#E53935" stroke={OUTLINE} strokeWidth="3" style={anim('ew-shake-x', 0.5)} />
            <path d="M74 52 Q68 40 76 34" fill="none" stroke="#4DC46E" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M98 46 Q104 34 112 46 Q116 58 102 58 Z" fill="#FF8C42" stroke={OUTLINE} strokeWidth="2" style={anim('ew-pop', 0.8)} />
          </g>
        );

      // COFFEE (12)
      case 'espresso':
        return cupBase([{ h: 18, color: '#4A2B18' }, { h: 5, color: '#C68B59' }]);
      case 'macchiato':
        return cupBase([{ h: 18, color: '#4A2B18' }, { h: 9, color: '#FFF6E8' }]);
      case 'americano':
        return cupBase([{ h: 20, color: '#4A2B18' }, { h: 36, color: '#8C5A3C' }]);
      case 'cold-brew':
        return cupBase([{ h: 52, color: '#5A3620' }], true);
      case 'flat-white':
        return cupBase([{ h: 22, color: '#633B22' }, { h: 32, color: '#F5E6D3' }], false, false);
      case 'cappuccino':
        return cupBase([{ h: 18, color: '#5A3620' }, { h: 18, color: '#EFE0CC' }, { h: 20, color: '#FFF9F0' }], false, true);
      case 'latte':
        return cupBase([{ h: 14, color: '#5A3620' }, { h: 34, color: '#F5E6D3' }, { h: 10, color: '#FFF9F0' }], false, true);
      case 'mocha':
        return cupBase([{ h: 14, color: '#3E2112' }, { h: 14, color: '#6B3F24' }, { h: 26, color: '#F5E6D3' }], false, true);
      case 'matcha':
        return cupBase([{ h: 48, color: '#78C257' }], false, true);
      case 'smoothie':
        return (
          <g>
            {cupBase([{ h: 52, color: '#EC6B92' }])}
            <line x1="88" y1="22" x2="78" y2="56" stroke="#FFCA3A" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      case 'sparkling':
        return (
          <g>
            {cupBase([{ h: 52, color: '#B8ECFF' }])}
            <circle cx="72" cy="86" r="3" fill="#FFFFFF" style={anim('ew-rise-fade', 0.9)} />
            <circle cx="88" cy="80" r="3.5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.7)} />
            <circle cx="80" cy="70" r="2.5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.8)} />
          </g>
        );
      case 'on-the-rocks':
      default:
        return cupBase([{ h: 48, color: '#F4A236' }], true);
    }
  };

  return (
    <svg viewBox="0 0 160 132" className={`w-full h-full select-none ${className}`} aria-hidden="true">
      {renderScene()}
    </svg>
  );
};
