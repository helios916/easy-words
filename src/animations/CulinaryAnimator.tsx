import React from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

const OUTLINE = '#2C2825';

export const CulinaryAnimator: React.FC<AnimatorProps> = ({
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

  const potBase = (liquidColor: string, lid = false) => (
    <>
      <line x1="20" y1="112" x2="140" y2="112" stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
      <rect x="40" y="64" width="80" height="42" rx="10" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
      <path d="M34 72 L40 72 M120 72 L126 72" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
      <path d="M43 68 Q80 73 117 68 L117 98 Q117 103 112 103 L48 103 Q43 103 43 98 Z" fill={liquidColor} opacity="0.88" />
      {lid && (
        <g style={anim('ew-bob', 1.2)}>
          <path d="M38 62 Q80 48 122 62 Z" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="80" cy="49" r="5" fill="#E86C3A" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      )}
    </>
  );

  const renderScene = () => {
    switch (wordId) {
      case 'steam':
        return (
          <g>
            <line x1="20" y1="114" x2="140" y2="114" stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
            <rect x="46" y="76" width="68" height="34" rx="8" fill="#D6A86E" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="76" rx="34" ry="8" fill="#F2D09B" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="72" cy="74" r="9" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="90" cy="74" r="9" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2.5" />
            <g style={anim('ew-rise-fade', 1.6, 'ease-out')}>
              <path d="M62 56 Q56 44 64 34" fill="none" stroke="#98A6B5" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M80 52 Q86 40 78 28" fill="none" stroke="#98A6B5" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M98 56 Q92 44 100 34" fill="none" stroke="#98A6B5" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'poach':
        return (
          <g>
            {potBase('#D8F0FA')}
            <g style={anim('ew-bob', 2.2)}>
              <ellipse cx="80" cy="84" rx="18" ry="11" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="80" cy="83" r="7" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <circle cx="62" cy="95" r="2.5" fill="#FFFFFF" style={anim('ew-rise-fade', 2.1)} />
            <circle cx="98" cy="94" r="2.5" fill="#FFFFFF" style={anim('ew-rise-fade', 2.4)} />
          </g>
        );
      case 'simmer':
        return (
          <g>
            {potBase('#F9C478')}
            <circle cx="60" cy="88" r="4" fill="#FFF6DE" stroke={OUTLINE} strokeWidth="2" style={anim('ew-rise-fade', 1.6)} />
            <circle cx="82" cy="92" r="3.5" fill="#FFF6DE" stroke={OUTLINE} strokeWidth="2" style={anim('ew-rise-fade', 1.9)} />
            <circle cx="100" cy="87" r="4" fill="#FFF6DE" stroke={OUTLINE} strokeWidth="2" style={anim('ew-rise-fade', 1.5)} />
            <ellipse cx="80" cy="68" rx="34" ry="4" fill="none" stroke="#FFE7BA" strokeWidth="2.5" />
          </g>
        );
      case 'blanch':
        return (
          <g>
            {potBase('#BCE9FA')}
            <g style={anim('ew-dip', 2.0)}>
              <line x1="108" y1="22" x2="94" y2="54" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M58 54 L102 54 L96 76 Q80 80 64 76 Z" fill="#E8EEF2" fillOpacity="0.5" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="74" cy="65" r="6" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="87" cy="66" r="6" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );
      case 'boil':
        return (
          <g>
            {potBase('#93DBFA')}
            <circle cx="56" cy="88" r="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-rise-fade', 0.8)} />
            <circle cx="73" cy="84" r="7" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-rise-fade', 0.7)} />
            <circle cx="90" cy="90" r="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-rise-fade', 0.85)} />
            <circle cx="104" cy="85" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-rise-fade', 0.75)} />
            <path d="M58 110 Q64 102 70 110 Q76 102 82 110 Q88 102 94 110 Q100 102 106 110" fill="none" stroke="#F26B3A" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'stew':
        return (
          <g>
            {potBase('#D67B3E', true)}
            <circle cx="64" cy="86" r="6" fill="#F29F38" stroke={OUTLINE} strokeWidth="2" />
            <rect x="76" y="80" width="12" height="10" rx="3" fill="#A65E38" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="98" cy="86" r="5" fill="#E3D29C" stroke={OUTLINE} strokeWidth="2" />
          </g>
        );
      case 'braise':
        return (
          <g>
            <line x1="20" y1="112" x2="140" y2="112" stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
            <rect x="34" y="72" width="92" height="34" rx="10" fill="#B84B14" stroke={OUTLINE} strokeWidth="3" />
            <path d="M37 86 L123 86 L123 99 Q123 103 118 103 L42 103 Q37 103 37 99 Z" fill="#8C3D19" />
            <rect x="58" y="68" width="44" height="24" rx="8" fill="#C97343" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 2.0)} />
            <circle cx="50" cy="90" r="3" fill="#FFCA3A" style={anim('ew-rise-fade', 1.8)} />
            <circle cx="110" cy="92" r="2.5" fill="#FFCA3A" style={anim('ew-rise-fade', 2.1)} />
            <path d="M40 58 Q80 46 120 58 Z" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" style={anim('ew-bob', 1.5)} />
            <path d="M62 42 Q58 32 64 24 M98 42 Q102 32 96 24" fill="none" stroke="#9EA7B0" strokeWidth="2.6" strokeLinecap="round" style={anim('ew-rise-fade', 1.7)} />
          </g>
        );
      case 'bake':
        return (
          <g>
            <rect x="32" y="34" width="96" height="78" rx="10" fill="#EAECEF" stroke={OUTLINE} strokeWidth="3" />
            <rect x="44" y="48" width="72" height="44" rx="6" fill="#FFE0A3" stroke={OUTLINE} strokeWidth="3" />
            <g style={{ transformOrigin: '80px 88px', ...anim('ew-pulse', 1.8) }}>
              <path d="M56 86 Q80 56 104 86 Z" fill="#E89A4B" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <circle cx="52" cy="102" r="4" fill="#E86C3A" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="68" cy="102" r="4" fill="#E86C3A" stroke={OUTLINE} strokeWidth="2" />
          </g>
        );
      case 'toast':
        return (
          <g>
            <rect x="38" y="64" width="84" height="46" rx="10" fill="#DCE2E8" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-bob-big', 1.5)}>
              <path d="M52 64 L52 38 Q52 28 65 28 Q80 34 95 28 Q108 28 108 38 L108 64 Z" fill="#E5A963" stroke={OUTLINE} strokeWidth="3" />
              <path d="M62 42 L98 42 M62 52 L98 52" stroke="#B66B2C" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <rect x="38" y="64" width="84" height="46" rx="10" fill="#DCE2E8" stroke={OUTLINE} strokeWidth="3" />
            <rect x="122" y="76" width="8" height="14" rx="3" fill="#E86C3A" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        );
      case 'roast':
        return (
          <g>
            <rect x="34" y="84" width="92" height="18" rx="6" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="70" rx="28" ry="18" fill="#D4743B" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="52" cy="78" r="6" fill="#F29F38" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="108" cy="78" r="6" fill="#F29F38" stroke={OUTLINE} strokeWidth="2" />
            <g style={anim('ew-rise-fade', 1.5)}>
              <path d="M68 42 Q64 32 70 24 M92 42 Q96 32 90 24" fill="none" stroke="#F2854E" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'fry':
        return (
          <g>
            <path d="M36 84 L124 84 L114 102 L46 102 Z" fill="#5A636E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <line x1="120" y1="86" x2="146" y2="78" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
            <g style={anim('ew-bob', 0.9)}>
              <ellipse cx="80" cy="78" rx="18" ry="10" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="80" cy="77" r="7" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <circle cx="54" cy="64" r="3" fill="#FFCA3A" style={anim('ew-pop', 0.8)} />
            <circle cx="106" cy="62" r="3" fill="#FFCA3A" style={anim('ew-pop', 0.9)} />
          </g>
        );
      case 'saute':
        return (
          <g>
            <g style={{ transformOrigin: '132px 86px', ...anim('ew-wiggle', 1.0) }}>
              <path d="M34 80 L114 80 L104 98 L44 98 Z" fill="#68727D" stroke={OUTLINE} strokeWidth="3" />
              <line x1="112" y1="82" x2="144" y2="72" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
              <g style={anim('ew-bob-big', 0.9)}>
                <circle cx="60" cy="64" r="6" fill="#F29F38" stroke={OUTLINE} strokeWidth="2.5" />
                <circle cx="76" cy="56" r="6" fill="#52C46E" stroke={OUTLINE} strokeWidth="2.5" />
                <circle cx="92" cy="66" r="5" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.5" />
              </g>
            </g>
          </g>
        );
      case 'stir-fry':
        return (
          <g>
            <path d="M30 74 Q80 120 130 74 Z" fill="#4E5660" stroke={OUTLINE} strokeWidth="3" />
            <line x1="128" y1="74" x2="146" y2="62" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
            <g style={anim('ew-bob-big', 0.65)}>
              <circle cx="62" cy="60" r="6" fill="#F29F38" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="80" cy="52" r="6" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="98" cy="60" r="6" fill="#E86C3A" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <path d="M56 104 Q66 94 74 104 Q82 94 90 104 Q98 94 106 104" fill="none" stroke="#F26B3A" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'grill':
        return (
          <g>
            <line x1="28" y1="86" x2="132" y2="86" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
            {[40, 56, 72, 88, 104, 120].map((x) => (
              <line key={x} x1={x} y1="82" x2={x} y2="92" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            ))}
            <rect x="52" y="58" width="56" height="24" rx="8" fill="#B85334" stroke={OUTLINE} strokeWidth="3" />
            <line x1="62" y1="62" x2="72" y2="78" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="78" y1="62" x2="88" y2="78" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="94" y1="62" x2="104" y2="78" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M60 106 Q70 92 80 106 Q90 92 100 106" fill="#FF8C42" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-pulse', 0.9)} />
          </g>
        );
      case 'deep-fry':
        return (
          <g>
            <rect x="38" y="54" width="84" height="54" rx="10" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" />
            <rect x="42" y="68" width="76" height="36" rx="6" fill="#FFCE47" />
            <g style={anim('ew-dip', 1.8)}>
              <rect x="54" y="42" width="52" height="36" rx="4" fill="none" stroke={OUTLINE} strokeWidth="3" strokeDasharray="5 3" />
              <rect x="64" y="50" width="8" height="24" rx="2" fill="#F29F38" stroke={OUTLINE} strokeWidth="2" />
              <rect x="76" y="48" width="8" height="26" rx="2" fill="#F29F38" stroke={OUTLINE} strokeWidth="2" />
              <rect x="88" y="52" width="8" height="22" rx="2" fill="#F29F38" stroke={OUTLINE} strokeWidth="2" />
            </g>
          </g>
        );
      case 'sear':
        return (
          <g>
            <path d="M34 86 L126 86 L118 102 L42 102 Z" fill="#464D57" stroke={OUTLINE} strokeWidth="3" />
            <rect x="52" y="64" width="56" height="22" rx="7" fill="#9E422B" stroke={OUTLINE} strokeWidth="3" />
            <path d="M52 78 L108 78" stroke="#462015" strokeWidth="4" />
            <g style={anim('ew-rise-fade', 0.85)}>
              <path d="M56 54 L48 42 M80 50 L80 34 M104 54 L112 42" stroke="#F26B3A" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'peel':
        return (
          <g>
            <circle cx="78" cy="74" r="24" fill="#F68B33" stroke={OUTLINE} strokeWidth="3" />
            <g style={{ transformOrigin: '94px 66px', ...anim('ew-wiggle', 1.4) }}>
              <path d="M78 50 Q114 48 112 88 Q98 76 86 64 Z" fill="#FFD166" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            </g>
          </g>
        );
      case 'sift':
        return (
          <g>
            <g style={anim('ew-shake-x', 0.65)}>
              <path d="M46 42 L114 42 L104 68 L56 68 Z" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <line x1="112" y1="48" x2="136" y2="44" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            </g>
            <g style={anim('ew-drip', 0.9)}>
              <circle cx="66" cy="78" r="2.5" fill="#D8C9B5" />
              <circle cx="80" cy="82" r="2.5" fill="#D8C9B5" />
              <circle cx="94" cy="78" r="2.5" fill="#D8C9B5" />
            </g>
            <path d="M54 108 Q80 86 106 108 Z" fill="#FFF7EB" stroke={OUTLINE} strokeWidth="3" />
          </g>
        );
      case 'marinate':
        return (
          <g>
            <path d="M36 62 Q80 116 124 62 Z" fill="#E8EEF2" stroke={OUTLINE} strokeWidth="3" />
            <path d="M42 70 Q80 108 118 70 Z" fill="#C96B3B" opacity="0.85" />
            <rect x="64" y="68" width="32" height="18" rx="6" fill="#F2B880" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="56" cy="54" r="4" fill="#A64B2A" style={anim('ew-drip', 1.5)} />
            <circle cx="102" cy="52" r="4" fill="#A64B2A" style={anim('ew-drip', 1.8)} />
          </g>
        );
      case 'toss':
        return (
          <g>
            <path d="M38 78 Q80 116 122 78 Z" fill="#FFF0D6" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-bob-big', 1.0)}>
              <circle cx="62" cy="54" r="8" fill="#52C46E" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="82" cy="44" r="7" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="98" cy="56" r="8" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );
      case 'whisk':
        return (
          <g>
            <path d="M38 74 Q80 116 122 74 Z" fill="#FFE6B3" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-stir', 0.7)}>
              <line x1="80" y1="24" x2="80" y2="54" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="80" cy="68" rx="12" ry="16" fill="none" stroke={OUTLINE} strokeWidth="2.5" />
              <ellipse cx="80" cy="68" rx="6" ry="16" fill="none" stroke={OUTLINE} strokeWidth="2" />
            </g>
          </g>
        );
      case 'knead':
        return (
          <g>
            <line x1="22" y1="104" x2="138" y2="104" stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="88" rx="34" ry="16" fill="#F6DFB0" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 102px', ...anim('ew-squish-y', 1.1) }} />
            <path d="M62 42 Q80 34 98 42 L94 64 L66 64 Z" fill="#F8C8A0" stroke={OUTLINE} strokeWidth="3" style={anim('ew-press-down', 1.1)} />
          </g>
        );
      case 'chop':
        return (
          <g>
            <rect x="30" y="92" width="100" height="14" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            <rect x="52" y="76" width="22" height="16" rx="4" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="80" y="76" width="22" height="16" rx="4" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.5" />
            <g style={{ transformOrigin: '112px 44px', ...anim('ew-chop', 0.85) }}>
              <rect x="64" y="34" width="38" height="22" rx="3" fill="#CBD3DC" stroke={OUTLINE} strokeWidth="3" />
              <line x1="102" y1="42" x2="124" y2="42" stroke="#8C5A3C" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'dice':
        return (
          <g>
            <rect x="30" y="92" width="100" height="14" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            {[
              [52, 76], [70, 76], [88, 76],
              [60, 60], [78, 60],
            ].map(([x, y], i) => (
              <rect
                key={i}
                x={x}
                y={y}
                width="14"
                height="14"
                rx="3"
                fill="#F29F38"
                stroke={OUTLINE}
                strokeWidth="2.5"
                style={anim('ew-bob', 1.2 + i * 0.15)}
              />
            ))}
          </g>
        );
      case 'julienne':
        return (
          <g>
            <rect x="30" y="92" width="100" height="14" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            {[50, 62, 74, 86, 98].map((x, i) => (
              <rect
                key={x}
                x={x}
                y="54"
                width="7"
                height="36"
                rx="3"
                fill="#F28538"
                stroke={OUTLINE}
                strokeWidth="2.5"
                style={anim('ew-bob', 1.1 + i * 0.1)}
              />
            ))}
          </g>
        );
      case 'shred':
        return (
          <g>
            <rect x="44" y="64" width="72" height="36" rx="8" fill="#F29B7B" stroke={OUTLINE} strokeWidth="3" />
            <g style={anim('ew-shake-x', 0.9)}>
              <path d="M52 54 Q66 44 76 54 M84 54 Q96 42 108 54" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            </g>
            <path d="M48 92 Q66 84 82 92 Q96 84 110 92" fill="none" stroke="#FFF2EB" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'grate':
        return (
          <g>
            <path d="M54 46 L106 46 L112 98 L48 98 Z" fill="#CBD3DC" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="70" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="80" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="90" cy="64" r="2.5" fill={OUTLINE} />
            <circle cx="70" cy="78" r="2.5" fill={OUTLINE} />
            <circle cx="80" cy="78" r="2.5" fill={OUTLINE} />
            <circle cx="90" cy="78" r="2.5" fill={OUTLINE} />
            <rect x="64" y="28" width="32" height="20" rx="4" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-dip', 0.9)} />
            <path d="M62 106 L74 106 M78 106 L90 106 M94 106 L104 106" stroke="#FFCA3A" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'mince':
        return (
          <g>
            <rect x="30" y="92" width="100" height="14" rx="4" fill="#D9A875" stroke={OUTLINE} strokeWidth="3" />
            {[50, 58, 66, 74, 82, 90, 98, 106].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={84 - (i % 2) * 5}
                r="4"
                fill="#E8D7B2"
                stroke={OUTLINE}
                strokeWidth="2"
                style={anim('ew-pop', 0.7 + (i % 3) * 0.15)}
              />
            ))}
          </g>
        );
      case 'mash':
        return (
          <g>
            <path d="M36 74 Q80 116 124 74 Z" fill="#EFE8DC" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="78" rx="28" ry="12" fill="#FFE082" stroke={OUTLINE} strokeWidth="2.5" style={{ transformOrigin: '80px 88px', ...anim('ew-squish-y', 1.1) }} />
            <g style={anim('ew-press-down', 1.1)}>
              <line x1="80" y1="24" x2="80" y2="62" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
              <line x1="64" y1="62" x2="96" y2="62" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        );
      case 'crush':
        return (
          <g>
            <path d="M40 76 Q80 116 120 76 Z" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="72" cy="78" r="6" fill="#E8D7B2" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="88" cy="78" r="6" fill="#E8D7B2" stroke={OUTLINE} strokeWidth="2" />
            <g style={{ transformOrigin: '88px 66px', ...anim('ew-hammer', 1.0) }}>
              <rect x="74" y="24" width="14" height="44" rx="7" fill="#9E7B56" stroke={OUTLINE} strokeWidth="3" />
            </g>
          </g>
        );
      // COOKING (+4)
      case 'defrost':
        return (
          <g>
            <line x1="22" y1="108" x2="138" y2="108" stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
            <rect x="46" y="54" width="68" height="44" rx="10" fill="#D8F3FF" stroke="#3B9EE8" strokeWidth="3" />
            <ellipse cx="80" cy="76" rx="22" ry="12" fill="#F29B7B" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-pulse', 2.0)} />
            <circle cx="56" cy="100" r="4" fill="#8CD3FA" style={anim('ew-drip', 1.4)} />
            <circle cx="102" cy="100" r="4" fill="#8CD3FA" style={anim('ew-drip', 1.7)} />
          </g>
        );
      case 'preheat':
        return (
          <g>
            <rect x="32" y="34" width="96" height="74" rx="10" fill="#EAECEF" stroke={OUTLINE} strokeWidth="3" />
            <rect x="44" y="46" width="72" height="46" rx="6" fill="#FFE0A3" stroke="#E86C3A" strokeWidth="3" style={anim('ew-pulse', 1.3)} />
            <path d="M58 68 Q70 54 80 68 Q90 54 102 68" fill="none" stroke="#E53935" strokeWidth="4" strokeLinecap="round" />
            <text x="80" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#A62828" fontFamily="ui-sans-serif, system-ui, sans-serif">200°C</text>
          </g>
        );
      case 'broil':
        return (
          <g>
            <rect x="32" y="30" width="96" height="78" rx="10" fill="#4E5660" stroke={OUTLINE} strokeWidth="3" />
            <line x1="42" y1="42" x2="118" y2="42" stroke="#FF6B2B" strokeWidth="6" strokeLinecap="round" style={anim('ew-pulse', 0.8)} />
            <path d="M56 50 L56 64 M80 50 L80 66 M104 50 L104 64" stroke="#FFCA3A" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-drip', 0.8)} />
            <rect x="48" y="76" width="64" height="18" rx="6" fill="#B85334" stroke={OUTLINE} strokeWidth="2.8" />
          </g>
        );
      case 'baste':
        return (
          <g>
            <line x1="22" y1="108" x2="138" y2="108" stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="86" rx="34" ry="18" fill="#D4743B" stroke={OUTLINE} strokeWidth="3" />
            <g style={{ transformOrigin: '108px 28px', ...anim('ew-wiggle', 1.3) }}>
              <line x1="112" y1="22" x2="78" y2="54" stroke="#8C5A3C" strokeWidth="5" strokeLinecap="round" />
              <rect x="66" y="48" width="18" height="14" rx="3" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.4" />
            </g>
            <circle cx="72" cy="68" r="4" fill="#FFCA3A" style={anim('ew-drip', 1.1)} />
            <circle cx="92" cy="70" r="3.5" fill="#FFCA3A" style={anim('ew-drip', 1.4)} />
          </g>
        );
      // PREP (+4)
      case 'core':
        return (
          <g>
            <circle cx="80" cy="74" r="28" fill="#E85A4F" stroke={OUTLINE} strokeWidth="3" />
            <path d="M80 46 Q86 34 94 36" fill="none" stroke="#52C46E" strokeWidth="4" strokeLinecap="round" />
            <rect x="73" y="24" width="14" height="58" rx="5" fill="#CBD3DC" stroke={OUTLINE} strokeWidth="2.5" style={anim('ew-dip', 1.3)} />
          </g>
        );
      case 'skewer':
        return (
          <g>
            <line x1="20" y1="90" x2="140" y2="42" stroke="#D9A86C" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="44" y="66" width="18" height="18" rx="4" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.5" transform="rotate(-22 53 75)" style={anim('ew-bob', 1.4)} />
            <rect x="70" y="56" width="18" height="18" rx="4" fill="#52C46E" stroke={OUTLINE} strokeWidth="2.5" transform="rotate(-22 79 65)" style={anim('ew-bob', 1.6)} />
            <rect x="96" y="46" width="18" height="18" rx="4" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" transform="rotate(-22 105 55)" style={anim('ew-bob', 1.8)} />
          </g>
        );
      case 'stuff':
        return (
          <g>
            <path d="M48 64 Q80 56 112 64 L106 102 Q80 112 54 102 Z" fill="#52C46E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <g style={anim('ew-press-down', 1.3)}>
              <circle cx="70" cy="48" r="8" fill="#F29F38" stroke={OUTLINE} strokeWidth="2.2" />
              <circle cx="88" cy="44" r="8" fill="#FFE082" stroke={OUTLINE} strokeWidth="2.2" />
              <circle cx="80" cy="54" r="7" fill="#E85A4F" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
          </g>
        );
      case 'coat':
      default:
        return (
          <g>
            <path d="M32 66 Q80 114 128 66 Z" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="68" rx="46" ry="12" fill="#F2D09B" stroke={OUTLINE} strokeWidth="2.6" />
            <g style={anim('ew-bob', 1.3)}>
              <rect x="54" y="44" width="52" height="24" rx="10" fill="#E8A44B" stroke={OUTLINE} strokeWidth="2.8" />
              <circle cx="66" cy="54" r="2.2" fill="#FFF6DE" />
              <circle cx="84" cy="58" r="2.5" fill="#FFF6DE" />
              <circle cx="94" cy="52" r="2" fill="#FFF6DE" />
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
