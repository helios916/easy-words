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

  const ground = (y = 114) => (
    <line x1="20" y1={y} x2="140" y2={y} stroke="#E5DDD2" strokeWidth="3" strokeLinecap="round" />
  );

  const badge = (text: string, x = 80, y = 123, bg = '#FFF8EE', color = '#633B22') => (
    <g>
      <rect x={x - 28} y={y - 9} width="56" height="13" rx="6.5" fill={bg} stroke="#DFD3C3" strokeWidth="1.2" />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        fontSize="7.8"
        fontWeight="800"
        fill={color}
        fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
      >
        {text}
      </text>
    </g>
  );

  const renderScene = () => {
    switch (wordId) {
      // ==================== SAUCES & CONDIMENTS (22) ====================
      case 'sauce':
        return (
          <g>
            {ground(112)}
            {/* Plate of spaghetti */}
            <ellipse cx="80" cy="100" rx="44" ry="12" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M52 96 Q68 82 82 95 Q96 82 108 96" fill="none" stroke="#F4C44E" strokeWidth="6" strokeLinecap="round" />
            <path d="M58 100 Q76 88 94 100" fill="none" stroke="#FFD972" strokeWidth="5" strokeLinecap="round" />
            {/* Marinara topping */}
            <ellipse cx="80" cy="91" rx="18" ry="6" fill="#D9483B" stroke={OUTLINE} strokeWidth="2" />
            {/* Copper ladle pouring tomato sauce */}
            <g style={{ transformOrigin: '108px 34px', ...anim('ew-wiggle', 1.5) }}>
              <line x1="126" y1="22" x2="86" y2="54" stroke="#B85D3B" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M72 54 Q80 68 92 54 Z" fill="#D97A54" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
              <ellipse cx="82" cy="54" rx="10" ry="3.5" fill="#D9483B" />
            </g>
            <path d="M80 62 L80 86" stroke="#D9483B" strokeWidth="4.5" strokeLinecap="round" style={anim('ew-drip', 1.1)} />
            <circle cx="72" cy="89" r="3" fill="#4DC46E" />
            <circle cx="88" cy="88" r="2.5" fill="#4DC46E" />
          </g>
        );

      case 'vinaigrette':
        return (
          <g>
            {ground(114)}
            {/* Shaking glass cruet showing oil & vinegar layers */}
            <g style={{ transformOrigin: '80px 70px', ...anim('ew-wiggle', 1.1) }}>
              {/* Bottle neck */}
              <path d="M68 24 L92 24 L89 44 L71 44 Z" fill="#EAF4F8" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
              <rect x="66" y="18" width="28" height="8" rx="3" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.5" />
              {/* Bottle body */}
              <path d="M71 44 Q52 54 52 80 L52 100 Q52 108 60 108 L100 108 Q108 108 108 100 L108 80 Q108 54 89 44 Z" fill="#FFFDF5" stroke={OUTLINE} strokeWidth="3" />
              {/* Golden olive oil top layer */}
              <path d="M55 68 L105 68 L105 84 L55 84 Z" fill="#F4CE46" />
              {/* Dark balsamic vinegar bottom layer */}
              <path d="M55 84 L105 84 L105 99 Q105 105 99 105 L61 105 Q55 105 55 99 Z" fill="#6F3F24" />
              {/* Floating herb flecks */}
              <circle cx="68" cy="75" r="2" fill="#3FA34D" />
              <circle cx="86" cy="78" r="1.8" fill="#3FA34D" />
              <circle cx="77" cy="72" r="1.5" fill="#C97B2E" />
              {/* Glass highlight */}
              <path d="M60 58 Q58 72 58 92" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
              <path d="M55 84 Q80 80 105 84" fill="none" stroke="#FFF4C2" strokeWidth="2" />
            </g>
            {/* Labels for oil vs vinegar */}
            <path d="M110 75 L122 75" stroke="#B68A12" strokeWidth="2" strokeLinecap="round" />
            <text x="125" y="78" fontSize="8" fontWeight="800" fill="#9A7208" fontFamily="ui-sans-serif, system-ui, sans-serif">OIL</text>
            <path d="M110 95 L122 95" stroke="#6F3F24" strokeWidth="2" strokeLinecap="round" />
            <text x="125" y="98" fontSize="8" fontWeight="800" fill="#6F3F24" fontFamily="ui-sans-serif, system-ui, sans-serif">VIN</text>
          </g>
        );

      case 'dressing':
        return (
          <g>
            {ground(114)}
            {/* Wooden salad bowl */}
            <path d="M34 74 Q80 122 126 74 Z" fill="#D49A62" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Fresh lettuce leaves */}
            <circle cx="58" cy="72" r="14" fill="#62C462" stroke={OUTLINE} strokeWidth="2.4" />
            <circle cx="80" cy="68" r="16" fill="#7CE06C" stroke={OUTLINE} strokeWidth="2.4" />
            <circle cx="102" cy="72" r="13" fill="#52B757" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Cherry tomatoes & cucumber */}
            <circle cx="67" cy="66" r="6" fill="#E84A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="94" cy="65" r="5.5" fill="#E84A3C" stroke={OUTLINE} strokeWidth="2" />
            <ellipse cx="81" cy="72" rx="7" ry="4" fill="#DDF5D2" stroke="#3FA34D" strokeWidth="2" />
            {/* Tilted glass salad dressing bottle pouring */}
            <g style={{ transformOrigin: '60px 26px', ...anim('ew-tilt-right', 1.6) }}>
              <path d="M38 14 L60 14 L66 36 L44 36 Z" fill="#FFF7D6" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
              <rect x="64" y="18" width="12" height="12" rx="3" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
            {/* Creamy dressing drizzle drops */}
            <circle cx="72" cy="44" r="3.8" fill="#FFF4C8" stroke={OUTLINE} strokeWidth="1.8" style={anim('ew-drip', 1.1)} />
            <circle cx="84" cy="48" r="4.2" fill="#FFF4C8" stroke={OUTLINE} strokeWidth="1.8" style={anim('ew-drip', 1.3)} />
            <circle cx="95" cy="42" r="3.5" fill="#FFF4C8" stroke={OUTLINE} strokeWidth="1.8" style={anim('ew-drip', 1.0)} />
          </g>
        );

      case 'marinade':
        return (
          <g>
            {ground(114)}
            {/* Glass baking tray */}
            <path d="M28 56 L132 56 L124 104 Q123 108 118 108 L42 108 Q37 108 36 104 Z" fill="#E9F5FB" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Rich amber soy-garlic bath */}
            <path d="M33 68 L127 68 L121 102 Q120 105 116 105 L44 105 Q40 105 39 102 Z" fill="#B55A2D" opacity="0.9" />
            {/* Chicken breast soaking */}
            <g style={anim('ew-bob', 2.0)}>
              <ellipse cx="78" cy="84" rx="30" ry="13" fill="#F6C99E" stroke={OUTLINE} strokeWidth="2.5" />
              {/* Rosemary sprig & garlic */}
              <path d="M62 82 L90 80" stroke="#3B7A3B" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M68 78 L72 82 M76 77 L80 81 M84 77 L86 81" stroke="#3B7A3B" strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle cx="52" cy="86" r="5" fill="#FFF3DC" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="110" cy="88" r="4" fill="#FFE6A3" stroke={OUTLINE} strokeWidth="1.8" />
            {/* Soaking bubbles */}
            <circle cx="58" cy="60" r="3" fill="#D98A5F" style={anim('ew-rise-fade', 1.7)} />
            <circle cx="96" cy="58" r="2.5" fill="#D98A5F" style={anim('ew-rise-fade', 2.0)} />
            {/* Little clock badge */}
            <circle cx="122" cy="36" r="12" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M122 30 L122 36 L127 38" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );

      case 'gravy':
        return (
          <g>
            {ground(114)}
            {/* Porcelain gravy boat pouring */}
            <g style={{ transformOrigin: '92px 48px', ...anim('ew-tilt-pour', 1.8) }}>
              <path d="M52 38 L108 38 Q112 60 88 64 L66 64 Q46 60 52 38 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M52 38 L40 44 L50 48" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M107 40 Q122 34 118 52 Q114 60 100 56" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
              <path d="M56 42 L104 42" stroke="#8C4F2B" strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* Warm gravy stream */}
            <path d="M46 56 Q44 74 62 86" fill="none" stroke="#8C4F2B" strokeWidth="5.5" strokeLinecap="round" style={anim('ew-drip', 1.2)} />
            {/* Mashed potato mound */}
            <path d="M46 108 Q50 82 82 80 Q112 82 118 108 Z" fill="#FFF0C4" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Gravy pool on top */}
            <path d="M62 84 Q80 76 98 86 Q88 94 74 92 Q66 96 62 84 Z" fill="#8C4F2B" />
            {/* Steam curls */}
            <path d="M72 72 Q68 62 74 54 M96 72 Q100 62 94 54" fill="none" stroke="#B8A99A" strokeWidth="2.6" strokeLinecap="round" style={anim('ew-rise-fade', 1.6)} />
          </g>
        );

      case 'glaze':
        return (
          <g>
            {ground(114)}
            {/* Golden glazed ham / roast */}
            <path d="M42 96 Q42 62 80 62 Q118 62 118 96 Q118 108 106 108 L54 108 Q42 108 42 96 Z" fill="#D4844E" stroke={OUTLINE} strokeWidth="3" />
            {/* Shiny glaze coat */}
            <path d="M46 82 Q60 94 72 82 Q84 96 96 80 Q106 90 114 80 Q106 64 80 64 Q54 64 46 82 Z" fill="#E84A3C" stroke={OUTLINE} strokeWidth="2.2" />
            {/* Sparkles emphasizing gloss */}
            <path d="M64 74 L67 68 L70 74 L76 77 L70 80 L67 86 L64 80 L58 77 Z" fill="#FFFFFF" style={anim('ew-spark', 1.1)} />
            <circle cx="96" cy="72" r="3" fill="#FFFFFF" style={anim('ew-spark', 1.4)} />
            {/* Pastry brush coating top */}
            <g style={{ transformOrigin: '112px 26px', ...anim('ew-slide-x', 1.4) }}>
              <rect x="66" y="42" width="22" height="16" rx="3" fill="#F4C462" stroke={OUTLINE} strokeWidth="2.4" />
              <line x1="70" y1="54" x2="70" y2="62" stroke={OUTLINE} strokeWidth="2" />
              <line x1="77" y1="54" x2="77" y2="62" stroke={OUTLINE} strokeWidth="2" />
              <line x1="84" y1="54" x2="84" y2="62" stroke={OUTLINE} strokeWidth="2" />
              <rect x="72" y="18" width="10" height="24" rx="4" fill="#9E6240" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
          </g>
        );

      case 'mayo':
        return (
          <g>
            {ground(114)}
            {/* Wide classic mayo jar */}
            <rect x="26" y="42" width="52" height="66" rx="12" fill="#FFFDF2" stroke={OUTLINE} strokeWidth="3" />
            <rect x="31" y="30" width="42" height="14" rx="4" fill="#3B82C4" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="30" y="58" width="44" height="28" rx="4" fill="#FFF4D0" stroke="#E5CFA0" strokeWidth="1.8" />
            <text x="52" y="75" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#2B5E94" fontFamily="ui-sans-serif, system-ui, sans-serif">MAYO</text>
            {/* Golden toast slice on right */}
            <path d="M90 106 L90 66 Q90 54 102 54 Q112 58 122 54 Q134 54 134 66 L134 106 Z" fill="#E8B46D" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M95 102 L95 68 Q95 61 103 61 Q112 64 121 61 Q129 61 129 68 L129 102 Z" fill="#F8DFB4" />
            {/* Creamy ivory mayo swirl + butter knife spreading */}
            <path d="M98 78 Q112 68 124 80 Q114 92 100 88 Z" fill="#FFFEF5" stroke="#DFD5BA" strokeWidth="2" />
            <g style={anim('ew-wiggle', 1.3)}>
              <path d="M88 46 L118 76" stroke="#CBD3DC" strokeWidth="6" strokeLinecap="round" />
              <path d="M88 46 L118 76" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <line x1="74" y1="32" x2="88" y2="46" stroke="#8C5A3C" strokeWidth="6" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'ranch':
        return (
          <g>
            {ground(114)}
            {/* Ramekin cup of creamy herby ranch */}
            <path d="M36 68 L108 68 L100 106 Q99 110 94 110 L50 110 Q45 110 44 106 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="72" cy="68" rx="36" ry="11" fill="#FFFDF4" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Green dill & herb flecks */}
            <circle cx="56" cy="67" r="2.2" fill="#49B35C" />
            <circle cx="72" cy="72" r="2" fill="#2E8540" />
            <circle cx="88" cy="66" r="2.2" fill="#49B35C" />
            <circle cx="64" cy="63" r="1.6" fill="#2E8540" />
            <circle cx="80" cy="64" r="1.6" fill="#49B35C" />
            {/* Carrot & celery sticks dipping in */}
            <g style={anim('ew-dip', 1.5)}>
              <rect x="76" y="22" width="13" height="48" rx="6" fill="#F2852E" stroke={OUTLINE} strokeWidth="2.5" transform="rotate(14 82 46)" />
              <rect x="94" y="26" width="11" height="42" rx="5" fill="#77C96A" stroke={OUTLINE} strokeWidth="2.5" transform="rotate(24 99 47)" />
            </g>
            {/* Tiny cream drip */}
            <circle cx="86" cy="67" r="5" fill="#FFFDF4" stroke="#E0D8C8" strokeWidth="1.5" />
          </g>
        );

      case 'dip':
        return (
          <g>
            {ground(114)}
            {/* Wide ceramic party bowl */}
            <path d="M30 72 Q80 120 130 72 Z" fill="#F4EFE6" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="72" rx="50" ry="14" fill="#FFE6B3" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M52 72 Q80 62 108 72" fill="none" stroke="#E5B965" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="62" cy="70" r="2.5" fill="#D9483B" />
            <circle cx="96" cy="71" r="2.5" fill="#4DC46E" />
            {/* Tortilla chip scooping thick dip */}
            <g style={anim('ew-dip', 1.3)}>
              <polygon points="80,68 58,28 106,34" fill="#F6C445" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M68 50 Q80 56 94 50 L80 68 Z" fill="#FFE6B3" stroke={OUTLINE} strokeWidth="1.8" />
              <circle cx="76" cy="39" r="1.8" fill="#C97B2E" />
              <circle cx="88" cy="43" r="1.8" fill="#C97B2E" />
            </g>
          </g>
        );

      case 'ketchup':
        return (
          <g>
            {ground(114)}
            {/* Red paper fries carton */}
            <polygon points="62,110 52,70 124,70 114,110" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            {[64, 76, 88, 100, 110].map((x, i) => (
              <rect key={x} x={x} y={46 + (i % 2) * 5} width="8" height="32" rx="2" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2" />
            ))}
            <polygon points="62,110 56,82 120,82 114,110" fill="#E53935" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
            {/* Tilted red ketchup squeeze bottle */}
            <g style={{ transformOrigin: '36px 26px', ...anim('ew-tilt-right', 1.4) }}>
              <rect x="20" y="18" width="28" height="44" rx="8" fill="#E53935" stroke={OUTLINE} strokeWidth="2.8" />
              <polygon points="30,62 38,62 34,74" fill="#E53935" stroke={OUTLINE} strokeWidth="2.2" />
              <rect x="25" y="34" width="18" height="14" rx="3" fill="#FFF6EC" />
            </g>
            {/* Bright red squirt drop */}
            <path d="M52 72 Q68 62 76 74" fill="none" stroke="#E53935" strokeWidth="4.5" strokeLinecap="round" style={anim('ew-spark', 1.2)} />
          </g>
        );

      case 'relish':
        return (
          <g>
            {ground(114)}
            {/* Classic hot dog bun + sausage */}
            <rect x="28" y="68" width="104" height="34" rx="17" fill="#F2C27B" stroke={OUTLINE} strokeWidth="3" />
            <rect x="34" y="56" width="92" height="22" rx="11" fill="#C9593B" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Bright green chunky pickle relish piled on top */}
            <g style={anim('ew-bob', 1.8)}>
              <rect x="48" y="48" width="12" height="10" rx="3" fill="#77C95A" stroke={OUTLINE} strokeWidth="2" />
              <rect x="62" y="45" width="13" height="11" rx="3" fill="#4BA344" stroke={OUTLINE} strokeWidth="2" />
              <rect x="77" y="47" width="12" height="10" rx="3" fill="#8CD867" stroke={OUTLINE} strokeWidth="2" />
              <rect x="91" y="46" width="12" height="10" rx="3" fill="#5CB84B" stroke={OUTLINE} strokeWidth="2" />
              <rect x="102" y="50" width="9" height="9" rx="2.5" fill="#77C95A" stroke={OUTLINE} strokeWidth="2" />
            </g>
            {/* Little spoon adding relish */}
            <g style={{ transformOrigin: '122px 26px', ...anim('ew-wiggle', 1.4) }}>
              <line x1="126" y1="22" x2="88" y2="34" stroke="#BFC7D1" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="82" cy="36" rx="11" ry="5" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
          </g>
        );

      case 'teriyaki':
        return (
          <g>
            {ground(114)}
            {/* Yakitori bamboo skewer */}
            <line x1="22" y1="90" x2="136" y2="42" stroke="#D9A86C" strokeWidth="4.5" strokeLinecap="round" />
            {/* Glossy glazed chicken & scallion pieces */}
            <rect x="42" y="66" width="22" height="22" rx="6" fill="#6E331A" stroke={OUTLINE} strokeWidth="2.6" transform="rotate(-22 53 77)" />
            <rect x="68" y="58" width="12" height="18" rx="3" fill="#4DC46E" stroke={OUTLINE} strokeWidth="2.2" transform="rotate(-22 74 67)" />
            <rect x="82" y="48" width="24" height="22" rx="6" fill="#7D3B1E" stroke={OUTLINE} strokeWidth="2.6" transform="rotate(-22 94 59)" />
            {/* White sesame seeds & gloss shine */}
            <circle cx="48" cy="73" r="1.8" fill="#FFF3D6" />
            <circle cx="57" cy="79" r="1.8" fill="#FFF3D6" />
            <circle cx="88" cy="56" r="1.8" fill="#FFF3D6" />
            <circle cx="99" cy="61" r="1.8" fill="#FFF3D6" />
            <path d="M44 68 Q56 62 64 66" fill="none" stroke="#FFCC80" strokeWidth="2.4" strokeLinecap="round" style={anim('ew-spark', 1.2)} />
            <path d="M84 48 Q96 42 104 48" fill="none" stroke="#FFCC80" strokeWidth="2.4" strokeLinecap="round" style={anim('ew-spark', 1.4)} />
            {/* Steam */}
            <path d="M62 42 Q58 32 64 24 M94 34 Q90 24 96 16" fill="none" stroke="#B8A99A" strokeWidth="2.5" strokeLinecap="round" style={anim('ew-rise-fade', 1.6)} />
            {/* Small glaze dish */}
            <path d="M98 98 L134 98 L128 110 L104 110 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.4" />
            <ellipse cx="116" cy="98" rx="18" ry="4" fill="#5A2814" stroke={OUTLINE} strokeWidth="1.8" />
          </g>
        );

      case 'pesto':
        return (
          <g>
            {ground(114)}
            {/* Stone mortar */}
            <path d="M40 62 L120 62 Q116 108 80 108 Q44 108 40 62 Z" fill="#C4C9CE" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="80" cy="62" rx="40" ry="11" fill="#3FA34D" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Fresh basil leaf on side */}
            <path d="M36 96 Q18 82 32 68 Q46 74 44 92 Z" fill="#52C46E" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Pine nuts inside */}
            <ellipse cx="64" cy="62" rx="5" ry="3" fill="#F5E6B8" stroke="#B89B5E" strokeWidth="1.2" />
            <ellipse cx="96" cy="63" rx="5" ry="3" fill="#F5E6B8" stroke="#B89B5E" strokeWidth="1.2" />
            {/* Stone pestle grinding */}
            <g style={{ transformOrigin: '80px 60px', ...anim('ew-wiggle', 1.1) }}>
              <path d="M92 22 L106 28 L86 64 L74 60 Z" fill="#9AA1A8" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            {/* Green herb splashes */}
            <circle cx="52" cy="48" r="2.8" fill="#52C46E" style={anim('ew-pop', 1.0)} />
            <circle cx="108" cy="48" r="2.8" fill="#3FA34D" style={anim('ew-pop', 1.3)} />
          </g>
        );

      case 'salsa':
        return (
          <g>
            {ground(114)}
            {/* Dark volcanic molcajete bowl */}
            <path d="M36 68 L124 68 Q118 102 80 102 Q42 102 36 68 Z" fill="#5E6368" stroke={OUTLINE} strokeWidth="3" />
            <rect x="50" y="100" width="12" height="10" rx="3" fill="#4E5358" stroke={OUTLINE} strokeWidth="2.4" />
            <rect x="98" y="100" width="12" height="10" rx="3" fill="#4E5358" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Chunky red tomato, white onion & green cilantro */}
            <ellipse cx="80" cy="68" rx="44" ry="12" fill="#E64833" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="54" y="62" width="11" height="9" rx="2.5" fill="#FF6B5A" stroke={OUTLINE} strokeWidth="1.6" />
            <rect x="69" y="60" width="10" height="8" rx="2" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="1.6" />
            <rect x="85" y="62" width="11" height="9" rx="2.5" fill="#52C46E" stroke={OUTLINE} strokeWidth="1.6" />
            <rect x="98" y="65" width="9" height="8" rx="2" fill="#D9381E" stroke={OUTLINE} strokeWidth="1.6" />
            {/* Tortilla chip dipping */}
            <polygon points="94,56 116,24 128,48" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" style={anim('ew-dip', 1.4)} />
            {/* Fresh lime slice on rim */}
            <circle cx="38" cy="62" r="10" fill="#7CD957" stroke={OUTLINE} strokeWidth="2.4" />
            <circle cx="38" cy="62" r="6" fill="#D9F7BE" />
          </g>
        );

      case 'mustard':
        return (
          <g>
            {ground(114)}
            {/* Hot dog bun + sausage */}
            <rect x="28" y="72" width="104" height="32" rx="16" fill="#F2C27B" stroke={OUTLINE} strokeWidth="3" />
            <rect x="34" y="60" width="92" height="22" rx="11" fill="#C9593B" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Classic yellow mustard zig-zag line */}
            <path d="M44 70 Q52 60 60 70 Q68 80 76 70 Q84 60 92 70 Q100 80 108 70" fill="none" stroke="#F4B400" strokeWidth="6" strokeLinecap="round" style={anim('ew-pulse', 1.4)} />
            {/* Iconic yellow squeeze bottle */}
            <g style={{ transformOrigin: '80px 18px', ...anim('ew-slide-x', 1.8) }}>
              <rect x="66" y="16" width="28" height="32" rx="7" fill="#F4C400" stroke={OUTLINE} strokeWidth="2.6" />
              <polygon points="75,48 85,48 80,58" fill="#F4C400" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
          </g>
        );

      case 'chili-oil':
        return (
          <g>
            {ground(114)}
            {/* Clear glass chili oil jar */}
            <rect x="44" y="42" width="72" height="66" rx="14" fill="#FFEDE6" stroke={OUTLINE} strokeWidth="3" />
            <rect x="52" y="28" width="56" height="16" rx="5" fill="#E53935" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Bright red oil & sunken flakes sediment */}
            <path d="M47 58 L113 58 L113 84 L47 84 Z" fill="#E5391E" />
            <path d="M47 84 L113 84 L113 94 Q113 105 102 105 L58 105 Q47 105 47 94 Z" fill="#9E1E12" />
            {/* Chili flakes & sesame seeds */}
            <circle cx="62" cy="92" r="3" fill="#FF8C42" />
            <circle cx="78" cy="95" r="3.2" fill="#FFCA3A" />
            <circle cx="94" cy="91" r="2.8" fill="#FF8C42" />
            <circle cx="70" cy="86" r="2" fill="#FFE0B2" />
            <circle cx="88" cy="88" r="2" fill="#FFE0B2" />
            {/* Little spoon dripping fiery oil */}
            <g style={{ transformOrigin: '124px 26px', ...anim('ew-wiggle', 1.2) }}>
              <line x1="128" y1="20" x2="96" y2="54" stroke="#BFC7D1" strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* Fiery sparks */}
            <path d="M32 54 L26 44 M128 54 L134 44" stroke="#E5391E" strokeWidth="3" strokeLinecap="round" style={anim('ew-pop', 0.9)} />
          </g>
        );

      case 'soy-sauce':
        return (
          <g>
            {ground(114)}
            {/* Classic red-cap soy sauce dispenser */}
            <g style={{ transformOrigin: '54px 48px', ...anim('ew-tilt-right', 1.6) }}>
              <path d="M38 36 L68 36 L76 92 Q76 102 66 102 L40 102 Q30 102 30 92 Z" fill="#3B1E14" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
              <rect x="42" y="22" width="22" height="14" rx="4" fill="#D9381E" stroke={OUTLINE} strokeWidth="2.4" />
              <rect x="38" y="60" width="30" height="22" rx="4" fill="#FFF3DC" />
              <text x="53" y="75" textAnchor="middle" fontSize="8" fontWeight="800" fill="#5A2814" fontFamily="ui-sans-serif, system-ui, sans-serif">SOY</text>
            </g>
            {/* Dark stream pouring into sushi dish */}
            <path d="M78 52 Q96 64 102 90" fill="none" stroke="#3B1E14" strokeWidth="4" strokeLinecap="round" style={anim('ew-drip', 1.2)} />
            {/* Small white ceramic dipping saucer */}
            <path d="M84 94 L130 94 L122 108 L92 108 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
            <ellipse cx="107" cy="94" rx="23" ry="5.5" fill="#4A2518" stroke={OUTLINE} strokeWidth="2" />
          </g>
        );

      case 'hot-sauce':
        return (
          <g>
            {ground(114)}
            {/* Slender glass hot sauce bottle shaking */}
            <g style={{ transformOrigin: '80px 68px', ...anim('ew-shake-x', 0.45) }}>
              <rect x="70" y="18" width="20" height="28" rx="4" fill="#D92D20" stroke={OUTLINE} strokeWidth="2.6" />
              <rect x="72" y="12" width="16" height="8" rx="2" fill="#2E7D32" stroke={OUTLINE} strokeWidth="2.2" />
              <path d="M62 46 L98 46 L102 100 Q102 108 94 108 L66 108 Q58 108 58 100 Z" fill="#E53924" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
              {/* Flame label */}
              <rect x="63" y="64" width="34" height="26" rx="4" fill="#FFF8E1" stroke={OUTLINE} strokeWidth="2" />
              <path d="M80 68 Q88 78 80 86 Q72 78 80 68 Z" fill="#FF6B2B" />
              <path d="M80 73 Q84 79 80 84 Q76 79 80 73 Z" fill="#FFCA3A" />
            </g>
            {/* Fiery sparks radiating */}
            <path d="M40 52 L28 44 M40 72 L24 72 M120 52 L132 44 M120 72 L136 72" stroke="#FF6B2B" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.65)} />
          </g>
        );

      case 'bbq-sauce':
        return (
          <g>
            {ground(114)}
            {/* Grill grate + rack of ribs */}
            <line x1="22" y1="98" x2="138" y2="98" stroke="#68727D" strokeWidth="4" strokeLinecap="round" />
            <rect x="36" y="68" width="88" height="28" rx="10" fill="#6D2818" stroke={OUTLINE} strokeWidth="3" />
            {[54, 72, 90, 108].map((x) => (
              <line key={x} x1={x} y1="70" x2={x} y2="94" stroke="#3D140B" strokeWidth="3.5" strokeLinecap="round" />
            ))}
            {/* Glossy thick mahogany glaze sheen */}
            <path d="M44 74 Q80 68 116 74" fill="none" stroke="#D96B43" strokeWidth="3.5" strokeLinecap="round" />
            {/* Basting brush */}
            <g style={anim('ew-slide-x', 1.4)}>
              <line x1="80" y1="22" x2="80" y2="48" stroke="#8C5A3C" strokeWidth="6" strokeLinecap="round" />
              <rect x="68" y="48" width="24" height="14" rx="3" fill="#B83B1D" stroke={OUTLINE} strokeWidth="2.4" />
            </g>
            {/* Smoky curls */}
            <path d="M52 54 Q46 42 54 32 M110 54 Q116 42 108 32" fill="none" stroke="#9EA7B0" strokeWidth="3" strokeLinecap="round" style={anim('ew-rise-fade', 1.6)} />
          </g>
        );

      case 'guacamole':
        return (
          <g>
            {ground(114)}
            {/* Fresh halved avocado on left */}
            <g transform="rotate(-14 48 64)">
              <ellipse cx="46" cy="64" rx="22" ry="28" fill="#3D7A32" stroke={OUTLINE} strokeWidth="2.8" />
              <ellipse cx="46" cy="65" rx="16" ry="22" fill="#A9DF68" />
              <circle cx="46" cy="72" r="9" fill="#7D4C29" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
            {/* Bowl of chunky guacamole */}
            <path d="M72 78 Q106 118 136 78 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
            <ellipse cx="104" cy="78" rx="32" ry="11" fill="#7BC950" stroke={OUTLINE} strokeWidth="2.6" />
            <circle cx="92" cy="76" r="3" fill="#E84A3C" />
            <circle cx="114" cy="79" r="3" fill="#E84A3C" />
            <circle cx="104" cy="75" r="2.5" fill="#FFF8EE" />
            {/* Tortilla chip dipping */}
            <polygon points="104,70 116,38 134,54" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" style={anim('ew-dip', 1.5)} />
          </g>
        );

      case 'hummus':
        return (
          <g>
            {ground(114)}
            {/* Shallow cream plate of hummus */}
            <ellipse cx="74" cy="84" rx="48" ry="22" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="74" cy="82" rx="38" ry="15" fill="#E9D5A7" stroke="#C9B079" strokeWidth="2.2" />
            {/* Iconic spiral swirl & olive oil pool */}
            <path d="M52 82 Q66 72 82 82 Q94 88 98 80" fill="none" stroke="#C9B079" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="74" cy="82" rx="14" ry="5" fill="#F2C830" opacity="0.88" />
            {/* Paprika dots & chickpeas */}
            <circle cx="64" cy="80" r="2" fill="#D9483B" />
            <circle cx="84" cy="84" r="2" fill="#D9483B" />
            <circle cx="74" cy="79" r="2" fill="#D9483B" />
            {/* Pita bread triangle dipping */}
            <g style={anim('ew-dip', 1.6)}>
              <polygon points="108,30 138,54 102,72" fill="#EBC58E" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
              <circle cx="116" cy="48" r="2" fill="#C99A5B" />
              <circle cx="122" cy="56" r="1.8" fill="#C99A5B" />
            </g>
          </g>
        );

      case 'syrup':
        return (
          <g>
            {ground(114)}
            {/* Stack of 3 golden pancakes */}
            <ellipse cx="78" cy="100" rx="42" ry="11" fill="#E5A252" stroke={OUTLINE} strokeWidth="2.8" />
            <ellipse cx="78" cy="86" rx="40" ry="11" fill="#EEB462" stroke={OUTLINE} strokeWidth="2.8" />
            <ellipse cx="78" cy="72" rx="38" ry="11" fill="#F6C876" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Melting butter pat */}
            <rect x="68" y="61" width="20" height="10" rx="3" fill="#FFF3A0" stroke={OUTLINE} strokeWidth="2.2" />
            {/* Amber syrup drizzle dripping down sides */}
            <path d="M56 76 Q56 96 64 96 M100 76 Q100 94 92 94" fill="none" stroke="#B55B1A" strokeWidth="5" strokeLinecap="round" />
            {/* Pitcher pouring amber maple syrup ribbon */}
            <g style={{ transformOrigin: '116px 32px', ...anim('ew-tilt-pour', 1.7) }}>
              <path d="M98 20 L124 20 L122 44 L100 44 Z" fill="#C96B28" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M124 24 Q136 24 134 38 L122 38" fill="none" stroke={OUTLINE} strokeWidth="2.5" />
            </g>
            <path d="M92 36 Q84 50 78 62" fill="none" stroke="#B55B1A" strokeWidth="5" strokeLinecap="round" style={anim('ew-drip', 1.1)} />
          </g>
        );

      // ==================== COFFEE & CAFÉ DRINKS (18) ====================
      case 'espresso':
        return (
          <g>
            {/* Portafilter twin drips */}
            <rect x="58" y="14" width="44" height="10" rx="4" fill="#68727D" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="72" y1="24" x2="72" y2="56" stroke="#4A2B18" strokeWidth="3" style={anim('ew-drip', 0.9)} />
            <line x1="88" y1="24" x2="88" y2="56" stroke="#4A2B18" strokeWidth="3" style={anim('ew-drip', 1.1)} />
            {/* Petite demitasse cup on saucer */}
            <ellipse cx="80" cy="100" rx="34" ry="8" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="2.6" />
            <path d="M58 60 L102 60 L96 98 L64 98 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <rect x="64" y="76" width="32" height="19" rx="2" fill="#3D2011" />
            <rect x="64" y="70" width="32" height="6" fill="#C98A4E" />
            <path d="M58 60 L102 60 L96 98 L64 98 Z" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M100 68 Q114 68 114 78 Q114 88 98 88" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            {badge('1 SHOT', 80, 121, '#F6EDE4', '#4A2B18')}
          </g>
        );

      case 'macchiato':
        return (
          <g>
            {/* Demitasse cup */}
            <ellipse cx="80" cy="100" rx="34" ry="8" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="2.6" />
            <path d="M56 58 L104 58 L97 98 L63 98 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <rect x="62" y="70" width="36" height="25" rx="2" fill="#3D2011" />
            {/* Marked single white foam dot */}
            <ellipse cx="80" cy="68" rx="14" ry="6" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2" style={anim('ew-bob', 1.5)} />
            <path d="M56 58 L104 58 L97 98 L63 98 Z" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M102 66 Q116 66 116 76 Q116 86 100 86" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            {/* Spoon dropping the foam dot */}
            <g style={anim('ew-dip', 1.5)}>
              <line x1="112" y1="22" x2="84" y2="46" stroke="#BFC7D1" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="80" cy="48" rx="9" ry="4" fill="#FFF8EE" stroke={OUTLINE} strokeWidth="2" />
            </g>
            {badge('DOT FOAM', 80, 121, '#FFF8EE', '#633B22')}
          </g>
        );

      case 'americano':
        return (
          <g>
            {/* Kettle pouring hot water */}
            <g style={{ transformOrigin: '42px 24px', ...anim('ew-tilt-right', 1.8) }}>
              <path d="M22 14 L50 14 L54 34 L20 34 Z" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" />
            </g>
            <path d="M56 26 Q72 34 74 56" fill="none" stroke="#9BD7F5" strokeWidth="4" strokeLinecap="round" style={anim('ew-drip', 1.0)} />
            {/* Tall clear mug with dark espresso + water */}
            <path d="M52 46 L108 46 L102 104 L58 104 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <rect x="59" y="84" width="42" height="17" fill="#3D2011" />
            <rect x="56" y="54" width="48" height="30" fill="#8C593A" />
            <path d="M52 46 L108 46 L102 104 L58 104 Z" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M106 58 Q122 58 122 74 Q122 88 104 88" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            {badge('+ WATER', 80, 121, '#EDF7FF', '#1867A8')}
          </g>
        );

      case 'cold-brew':
        return (
          <g>
            {/* Ribbed iced mason jar */}
            <rect x="52" y="34" width="56" height="72" rx="10" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" />
            <rect x="56" y="24" width="48" height="12" rx="4" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.4" />
            <rect x="56" y="48" width="48" height="54" rx="6" fill="#5A3620" />
            {/* Floating ice cubes */}
            <g style={anim('ew-bob', 1.6)}>
              <rect x="64" y="54" width="15" height="15" rx="3" fill="#D8F3FF" stroke={OUTLINE} strokeWidth="2" transform="rotate(-10 71 61)" />
              <rect x="82" y="58" width="14" height="14" rx="3" fill="#E6F8FF" stroke={OUTLINE} strokeWidth="2" transform="rotate(14 89 65)" />
            </g>
            {/* Cold condensation droplets */}
            <circle cx="114" cy="60" r="3" fill="#8CD3FA" style={anim('ew-drip', 1.7)} />
            <circle cx="46" cy="74" r="2.5" fill="#8CD3FA" style={anim('ew-drip', 2.0)} />
            {/* Straw */}
            <line x1="90" y1="14" x2="78" y2="52" stroke="#34B37E" strokeWidth="5" strokeLinecap="round" />
            {badge('12H COLD', 80, 121, '#EDF7FF', '#1867A8')}
          </g>
        );

      case 'flat-white':
        return (
          <g>
            {/* Wide tulip ceramic cup + saucer */}
            <ellipse cx="80" cy="100" rx="42" ry="8" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="2.6" />
            <path d="M44 50 L116 50 Q114 96 80 96 Q46 96 44 50 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Espresso + silky microfoam */}
            <path d="M48 64 L112 64 Q108 92 80 92 Q52 92 48 64 Z" fill="#7D4A2A" />
            <ellipse cx="80" cy="54" rx="34" ry="11" fill="#A66D45" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Crisp white heart latte art */}
            <path d="M80 60 C72 54 68 48 75 48 C78 48 80 51 80 51 C80 51 82 48 85 48 C92 48 88 54 80 60 Z" fill="#FFFDF9" style={anim('ew-pulse', 1.8)} />
            <path d="M114 60 Q128 60 128 72 Q128 84 110 84" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            {/* Subtle warm steam */}
            <path d="M68 38 Q64 28 70 20 M92 38 Q96 28 90 20" fill="none" stroke="#B8A99A" strokeWidth="2.5" strokeLinecap="round" style={anim('ew-rise-fade', 1.8)} />
            {badge('MICROFOAM', 80, 121, '#FAF3EE', '#633B22')}
          </g>
        );

      case 'cappuccino':
        return (
          <g>
            {/* Classic ceramic cup showing 1:1:1 thirds */}
            <ellipse cx="80" cy="102" rx="38" ry="8" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="2.6" />
            <path d="M48 48 L112 48 L104 98 L56 98 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            {/* Bottom 1/3 espresso */}
            <rect x="57" y="81" width="46" height="15" fill="#4A2B18" />
            {/* Middle 1/3 steamed milk */}
            <rect x="54" y="65" width="52" height="16" fill="#F2E2CC" />
            {/* Top 1/3 tall airy domed foam */}
            <path d="M51 65 L109 65 L110 50 L50 50 Z" fill="#FFFCF5" />
            <path d="M48 50 Q80 24 112 50 Z" fill="#FFFCF5" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" style={anim('ew-bob', 2.0)} />
            {/* Cocoa powder dusting */}
            <circle cx="72" cy="40" r="1.8" fill="#8C5A3C" />
            <circle cx="80" cy="36" r="2" fill="#8C5A3C" />
            <circle cx="89" cy="41" r="1.8" fill="#8C5A3C" />
            <path d="M48 48 L112 48 L104 98 L56 98 Z" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M110 58 Q126 58 126 72 Q126 86 106 86" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            {badge('1 : 1 : 1', 80, 121, '#FAF3EE', '#633B22')}
          </g>
        );

      case 'latte':
        return (
          <g>
            {/* Tall clear latte glass */}
            <path d="M54 28 L106 28 L98 104 L62 104 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Small espresso bottom */}
            <rect x="63" y="88" width="34" height="13" fill="#4A2B18" />
            {/* Tall generous creamy milk */}
            <rect x="59" y="42" width="42" height="46" fill="#F5E6D3" />
            {/* Thin velvety foam cap */}
            <rect x="57" y="34" width="46" height="8" fill="#FFFFFF" />
            <path d="M54 28 L106 28 L98 104 L62 104 Z" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Glass handle */}
            <path d="M104 42 Q120 42 120 60 Q120 78 101 78" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            {/* Steam */}
            <path d="M74 22 Q70 14 76 8 M88 22 Q92 14 86 8" fill="none" stroke="#B8A99A" strokeWidth="2.4" strokeLinecap="round" style={anim('ew-rise-fade', 1.8)} />
            {badge('LOTS MILK', 80, 121, '#FAF3EE', '#633B22')}
          </g>
        );

      case 'mocha':
        return (
          <g>
            {/* Tall glass mocha with chocolate bottom + whipped cream */}
            <path d="M54 42 L106 42 L98 104 L62 104 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <rect x="63" y="88" width="34" height="13" fill="#32180C" />
            <rect x="61" y="72" width="38" height="16" fill="#6B3F24" />
            <rect x="57" y="46" width="46" height="26" fill="#EBD3BA" />
            <path d="M54 42 L106 42 L98 104 L62 104 Z" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            {/* Tall whipped cream swirl */}
            <g style={anim('ew-bob', 2.0)}>
              <path d="M54 42 Q54 24 80 18 Q106 24 106 42 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
              {/* Chocolate drizzle */}
              <path d="M62 34 Q72 26 80 34 Q88 26 98 34" fill="none" stroke="#3D1F10" strokeWidth="3" strokeLinecap="round" />
            </g>
            {badge('CHOCO', 80, 121, '#F3E8E2', '#4A2B18')}
          </g>
        );

      case 'matcha':
        return (
          <g>
            {/* Traditional ceramic chawan bowl */}
            <path d="M36 58 Q36 106 80 106 Q124 106 124 58 Z" fill="#EFE6D8" stroke={OUTLINE} strokeWidth="3" />
            <rect x="62" y="104" width="36" height="6" rx="2" fill="#D4C7B2" stroke={OUTLINE} strokeWidth="2" />
            {/* Vivid jade green frothy matcha */}
            <ellipse cx="80" cy="58" rx="44" ry="12" fill="#68B84E" stroke={OUTLINE} strokeWidth="2.8" />
            <circle cx="64" cy="56" r="4" fill="#9CE082" style={anim('ew-pulse', 1.4)} />
            <circle cx="94" cy="58" r="5" fill="#9CE082" style={anim('ew-pulse', 1.7)} />
            {/* Bamboo chasen whisk */}
            <g style={anim('ew-stir', 0.9)}>
              <rect x="74" y="14" width="12" height="18" rx="3" fill="#E3C17F" stroke={OUTLINE} strokeWidth="2.2" />
              <path d="M74 32 L68 54 M78 32 L76 56 M82 32 L84 56 M86 32 L92 54" stroke="#B68B42" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {badge('MATCHA', 80, 121, '#EFF9F1', '#2B6E3A')}
          </g>
        );

      case 'smoothie':
        return (
          <g>
            {/* Takeaway dome-lid cup */}
            <path d="M54 44 L106 44 L98 106 L62 106 Z" fill="#EC5D88" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Berry swirls & seeds */}
            <path d="M60 68 Q80 58 100 68" fill="none" stroke="#F8A8C0" strokeWidth="4" strokeLinecap="round" />
            <circle cx="72" cy="84" r="2.2" fill="#7A1F4A" />
            <circle cx="88" cy="78" r="2.2" fill="#7A1F4A" />
            <circle cx="80" cy="94" r="2" fill="#FFF0F5" />
            {/* Clear dome lid */}
            <path d="M50 44 Q80 12 110 44 Z" fill="#FFFFFF" fillOpacity="0.6" stroke={OUTLINE} strokeWidth="2.6" />
            {/* Wide bobbing straw */}
            <line x1="90" y1="10" x2="78" y2="54" stroke="#FFCA3A" strokeWidth="6" strokeLinecap="round" style={anim('ew-bob', 1.6)} />
            {badge('BLENDED', 80, 121, '#FFF0F5', '#B53860')}
          </g>
        );

      case 'sparkling':
        return (
          <g>
            {/* Crystal highball glass */}
            <path d="M56 30 L104 30 L100 106 L60 106 Z" fill="#DDF5FF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <rect x="61" y="42" width="38" height="60" rx="2" fill="#B5ECFF" />
            {/* Lime wheel on rim */}
            <circle cx="104" cy="34" r="14" fill="#63C74D" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="104" cy="34" r="9.5" fill="#DDF9C5" />
            <line x1="104" y1="25" x2="104" y2="43" stroke="#63C74D" strokeWidth="1.8" />
            <line x1="95" y1="34" x2="113" y2="34" stroke="#63C74D" strokeWidth="1.8" />
            {/* Rising fizz bubbles */}
            <circle cx="70" cy="90" r="3" fill="#FFFFFF" style={anim('ew-rise-fade', 0.9)} />
            <circle cx="82" cy="78" r="3.5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.7)} />
            <circle cx="90" cy="86" r="2.5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.85)} />
            <circle cx="74" cy="64" r="2.5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.75)} />
            {badge('FIZZ', 80, 121, '#EDF7FF', '#1867A8')}
          </g>
        );

      case 'on-the-rocks':
        return (
          <g>
            {/* Short heavy crystal tumbler */}
            <path d="M44 48 L116 48 L112 106 L48 106 Z" fill="#FFF8EB" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <rect x="49" y="64" width="62" height="32" fill="#E89A3C" />
            {/* Thick glass base */}
            <rect x="49" y="96" width="62" height="8" fill="#E8E4DC" />
            {/* Clinking large crystal ice cubes */}
            <g style={anim('ew-bob', 1.8)}>
              <rect x="58" y="54" width="22" height="22" rx="4" fill="#E2F6FF" fillOpacity="0.88" stroke={OUTLINE} strokeWidth="2.4" transform="rotate(-12 69 65)" />
              <rect x="82" y="58" width="20" height="20" rx="4" fill="#E2F6FF" fillOpacity="0.88" stroke={OUTLINE} strokeWidth="2.4" transform="rotate(14 92 68)" />
            </g>
            {badge('OVER ICE', 80, 121, '#FFF8EB', '#9E6209')}
          </g>
        );

      case 'affogato':
        return (
          <g>
            {/* Tiny espresso pitcher pouring hot shot */}
            <g style={{ transformOrigin: '112px 26px', ...anim('ew-tilt-pour', 1.7) }}>
              <path d="M96 18 L120 18 L116 38 L100 38 Z" fill="#D5DCE4" stroke={OUTLINE} strokeWidth="2.4" />
            </g>
            <path d="M92 34 Q82 48 80 60" fill="none" stroke="#4A2B18" strokeWidth="4.5" strokeLinecap="round" style={anim('ew-drip', 1.1)} />
            {/* Coupe glass */}
            <path d="M46 68 Q80 100 114 68 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
            <line x1="80" y1="86" x2="80" y2="104" stroke={OUTLINE} strokeWidth="3.5" />
            <ellipse cx="80" cy="105" rx="22" ry="5" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Vanilla ice cream scoop drowning in espresso */}
            <circle cx="80" cy="68" r="18" fill="#FFF7DF" stroke={OUTLINE} strokeWidth="2.6" />
            <path d="M62 72 Q80 84 98 72" fill="#4A2B18" />
            {badge('GELATO', 80, 121, '#FAF3EE', '#4A2B18')}
          </g>
        );

      case 'frappe':
        return (
          <g>
            {/* Tall blended icy dome-lid cup */}
            <path d="M52 46 L108 46 L99 106 L61 106 Z" fill="#C99A72" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M58 68 Q80 60 102 68" fill="none" stroke="#F4DFC8" strokeWidth="5" strokeLinecap="round" />
            <path d="M60 84 Q80 78 100 84" fill="none" stroke="#9C653D" strokeWidth="4" strokeLinecap="round" />
            {/* Whipped cream mountain + caramel drizzle */}
            <path d="M52 46 Q52 24 80 18 Q108 24 108 46 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" />
            <path d="M62 34 Q80 26 98 34" fill="none" stroke="#D98B2B" strokeWidth="3" strokeLinecap="round" />
            {/* Green straw */}
            <line x1="92" y1="8" x2="80" y2="48" stroke="#34B37E" strokeWidth="5" strokeLinecap="round" style={anim('ew-bob', 1.8)} />
            {badge('ICY BLEND', 80, 121, '#FAF3EE', '#633B22')}
          </g>
        );

      case 'boba':
        return (
          <g>
            {/* Clear milk tea cup */}
            <path d="M52 38 L108 38 L100 106 L60 106 Z" fill="#EBD0B0" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            {/* Seal lid */}
            <line x1="48" y1="38" x2="112" y2="38" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            {/* Dark glossy tapioca boba pearls bouncing gently */}
            <g style={anim('ew-bob', 1.6)}>
              {[66, 76, 86, 94].map((x) => (
                <circle key={x} cx={x} cy="96" r="5" fill="#2C201C" stroke={OUTLINE} strokeWidth="1.5" />
              ))}
              <circle cx="71" cy="87" r="5" fill="#2C201C" stroke={OUTLINE} strokeWidth="1.5" />
              <circle cx="83" cy="86" r="5" fill="#2C201C" stroke={OUTLINE} strokeWidth="1.5" />
              <circle cx="92" cy="87" r="4.8" fill="#2C201C" stroke={OUTLINE} strokeWidth="1.5" />
            </g>
            {/* Jumbo slanted straw */}
            <line x1="94" y1="12" x2="76" y2="94" stroke="#F27D42" strokeWidth="7" strokeLinecap="round" />
            <line x1="94" y1="12" x2="76" y2="94" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" opacity="0.25" />
            {badge('BOBA', 80, 121, '#FFF2EB', '#B84B14')}
          </g>
        );

      case 'iced-tea':
        return (
          <g>
            {/* Tall amber iced tea glass */}
            <path d="M54 32 L106 32 L100 106 L60 106 Z" fill="#FFFDF5" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <rect x="60" y="46" width="40" height="57" fill="#DE8A32" />
            {/* Ice cubes */}
            <g style={anim('ew-bob', 1.7)}>
              <rect x="65" y="50" width="14" height="14" rx="2.5" fill="#FFF5DC" fillOpacity="0.85" stroke={OUTLINE} strokeWidth="2" transform="rotate(-8 72 57)" />
              <rect x="82" y="56" width="14" height="14" rx="2.5" fill="#FFF5DC" fillOpacity="0.85" stroke={OUTLINE} strokeWidth="2" transform="rotate(12 89 63)" />
            </g>
            {/* Lemon wedge on rim + mint leaf */}
            <path d="M98 32 A16 16 0 0 1 124 38 Z" fill="#FFE14D" stroke={OUTLINE} strokeWidth="2.4" />
            <ellipse cx="64" cy="30" rx="10" ry="5" fill="#52C46E" stroke={OUTLINE} strokeWidth="2" transform="rotate(-24 64 30)" />
            {badge('LEMON', 80, 121, '#FFF8EB', '#9E6209')}
          </g>
        );

      case 'milkshake':
        return (
          <g>
            {/* Retro fountain glass */}
            <path d="M50 42 L110 42 L94 102 L66 102 Z" fill="#F99BB7" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <rect x="68" y="102" width="24" height="6" rx="3" fill="#EFEAE2" stroke={OUTLINE} strokeWidth="2.2" />
            {/* Whipped cream swirl */}
            <path d="M48 42 Q48 20 80 18 Q112 20 112 42 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" />
            {/* Red cherry on top */}
            <circle cx="80" cy="18" r="7" fill="#E53935" stroke={OUTLINE} strokeWidth="2.2" style={anim('ew-bob', 1.6)} />
            {/* Striped straw */}
            <line x1="94" y1="8" x2="82" y2="48" stroke="#E53935" strokeWidth="5" strokeLinecap="round" />
            <line x1="94" y1="8" x2="82" y2="48" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="4 4" strokeLinecap="round" />
            {badge('THICK', 80, 121, '#FFF0F5', '#B53860')}
          </g>
        );

      case 'decaf':
        return (
          <g>
            {/* Cozy ceramic mug */}
            <path d="M48 52 L106 52 L100 100 Q99 104 94 104 L60 104 Q55 104 54 100 Z" fill="#FFFDF9" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="77" cy="52" rx="29" ry="7" fill="#7D4E2D" stroke={OUTLINE} strokeWidth="2.4" />
            <path d="M104 62 Q122 62 122 76 Q122 90 102 90" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            {/* Green leaf badge symbolizing caffeine-free */}
            <circle cx="77" cy="78" r="14" fill="#EBF9F2" stroke="#34B37E" strokeWidth="2.4" />
            <path d="M71 84 Q74 68 85 70 Q84 82 71 84 Z" fill="#34B37E" />
            {/* Gentle steam */}
            <path d="M66 38 Q62 28 68 20 M86 38 Q90 28 84 20" fill="none" stroke="#9EA7B0" strokeWidth="2.6" strokeLinecap="round" style={anim('ew-rise-fade', 1.9)} />
            {badge('0% CAF', 80, 121, '#EBF9F2', '#1F7A54')}
          </g>
        );

      // ==================== FOOD TEXTURES & FLAVORS (20) ====================
      case 'bland':
        return (
          <g>
            {ground(114)}
            {/* Plain white rice bowl + empty salt shaker */}
            <path d="M26 78 Q64 114 102 78 Z" fill="#F2EFEA" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M32 78 Q64 52 96 78 Z" fill="#FFFFFF" stroke="#DDD7CE" strokeWidth="2.4" />
            {/* Blank neutral face on rice */}
            <circle cx="56" cy="72" r="2" fill="#B5AFA6" />
            <circle cx="72" cy="72" r="2" fill="#B5AFA6" />
            <line x1="59" y1="78" x2="69" y2="78" stroke="#B5AFA6" strokeWidth="2" strokeLinecap="round" />
            {/* Shaking empty salt shaker */}
            <g style={{ transformOrigin: '122px 58px', ...anim('ew-wiggle', 1.4) }}>
              <rect x="110" y="54" width="24" height="36" rx="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.6" />
              <rect x="114" y="46" width="16" height="8" rx="3" fill="#CBD3DC" stroke={OUTLINE} strokeWidth="2.2" />
            </g>
            {badge('NO SPICE', 80, 123, '#F3F1ED', '#7A736A')}
          </g>
        );

      case 'soggy':
        return (
          <g>
            {ground(114)}
            {/* Droopy limp wet fries */}
            <g style={{ transformOrigin: '80px 92px', ...anim('ew-squish-y', 2.0) }}>
              <path d="M44 86 Q56 54 78 68" fill="none" stroke="#C9A258" strokeWidth="10" strokeLinecap="round" />
              <path d="M44 86 Q56 54 78 68" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
              <path d="M114 88 Q100 50 76 74" fill="none" stroke="#D9B46B" strokeWidth="10" strokeLinecap="round" />
              <ellipse cx="80" cy="88" rx="38" ry="12" fill="#D4B483" stroke={OUTLINE} strokeWidth="2.8" />
            </g>
            <circle cx="56" cy="96" r="4" fill="#8CD3FA" style={anim('ew-drip', 1.4)} />
            <circle cx="102" cy="96" r="4" fill="#8CD3FA" style={anim('ew-drip', 1.7)} />
            {badge('WET & LIMP', 80, 123, '#EDF7FF', '#1867A8')}
          </g>
        );

      case 'creamy':
        return (
          <g>
            {ground(114)}
            {/* Soft-serve / whipped cream velvety swirl */}
            <g style={{ transformOrigin: '80px 98px', ...anim('ew-pulse', 2.0) }}>
              <path d="M44 96 Q44 76 80 76 Q116 76 116 96 Q116 106 104 106 L56 106 Q44 106 44 96 Z" fill="#FFF3D4" stroke={OUTLINE} strokeWidth="2.8" />
              <path d="M52 76 Q52 56 80 56 Q108 56 108 76 Z" fill="#FFF8E6" stroke={OUTLINE} strokeWidth="2.8" />
              <path d="M62 56 Q62 38 80 28 Q98 38 98 56 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
            </g>
            <path d="M68 48 Q80 42 90 48" fill="none" stroke="#FFE0A3" strokeWidth="3" strokeLinecap="round" />
            {badge('SILKY', 80, 123, '#FFF8EB', '#9E6209')}
          </g>
        );

      case 'gooey':
        return (
          <g>
            {/* Melted grilled cheese halves pulling apart with stretchy cheese */}
            <rect x="24" y="48" width="40" height="44" rx="8" fill="#E89A4B" stroke={OUTLINE} strokeWidth="2.8" style={anim('ew-swipe-left', 1.9)} />
            <rect x="96" y="48" width="40" height="44" rx="8" fill="#E89A4B" stroke={OUTLINE} strokeWidth="2.8" style={anim('ew-slide-right', 1.9)} />
            {/* Stretchy golden cheese strands */}
            <g style={{ transformOrigin: '80px 70px', ...anim('ew-stretch-x', 1.9) }}>
              <path d="M56 54 Q80 62 104 54 L104 86 Q80 76 56 86 Z" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.5" />
              <path d="M62 66 Q80 70 98 66" fill="none" stroke="#FFF2BA" strokeWidth="3" strokeLinecap="round" />
            </g>
            {badge('STRETCHY', 80, 121, '#FFF8EB', '#B86A08')}
          </g>
        );

      case 'tender':
        return (
          <g>
            {ground(114)}
            {/* Juicy braised steak medallion */}
            <ellipse cx="80" cy="86" rx="38" ry="18" fill="#A65336" stroke={OUTLINE} strokeWidth="3" style={{ transformOrigin: '80px 92px', ...anim('ew-squish-y', 1.5) }} />
            <ellipse cx="80" cy="82" rx="30" ry="10" fill="#C97352" />
            {/* Fork easily gliding straight down into it */}
            <g style={anim('ew-press-down', 1.5)}>
              <rect x="76" y="18" width="8" height="32" rx="4" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.4" />
              <path d="M68 50 L92 50 L92 64 M80 50 L80 66 M68 50 L68 64" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
            </g>
            {badge('FORK-SOFT', 80, 123, '#FFF2EB', '#A63D24')}
          </g>
        );

      case 'juicy':
        return (
          <g>
            {/* Fresh halved citrus orange bursting droplets */}
            <circle cx="80" cy="60" r="30" fill="#F68B2C" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="60" r="24" fill="#FFD166" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line key={deg} x1="80" y1="60" x2={80 + 22 * Math.cos((deg * Math.PI) / 180)} y2={60 + 22 * Math.sin((deg * Math.PI) / 180)} stroke="#F68B2C" strokeWidth="2.6" />
            ))}
            {/* Plump bursting juice drops */}
            <circle cx="58" cy="96" r="5" fill="#FFBE3B" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.1)} />
            <circle cx="80" cy="100" r="5.5" fill="#FFBE3B" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.3)} />
            <circle cx="102" cy="96" r="5" fill="#FFBE3B" stroke={OUTLINE} strokeWidth="2" style={anim('ew-drip', 1.0)} />
            {badge('BURSTING', 80, 123, '#FFF7EA', '#B85A0E')}
          </g>
        );

      case 'greasy':
        return (
          <g>
            {/* White napkin under pizza slice with shiny oil blotches */}
            <polygon points="34,102 126,102 114,56 46,56" fill="#F7F3EB" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Oil soak rings on napkin */}
            <ellipse cx="56" cy="92" rx="14" ry="5" fill="#F4C430" opacity="0.55" style={anim('ew-pulse', 1.8)} />
            <ellipse cx="104" cy="90" rx="12" ry="4.5" fill="#F4C430" opacity="0.55" style={anim('ew-pulse', 1.6)} />
            {/* Cheesy pepperoni pizza slice */}
            <polygon points="80,26 112,86 48,86" fill="#FFCA3A" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M48 86 L112 86" stroke="#D4843E" strokeWidth="9" strokeLinecap="round" />
            <circle cx="74" cy="60" r="5" fill="#D9381E" />
            <circle cx="90" cy="72" r="5" fill="#D9381E" />
            <circle cx="68" cy="76" r="4.5" fill="#D9381E" />
            {/* Shiny glistening highlight */}
            <circle cx="84" cy="54" r="3" fill="#FFFFFF" style={anim('ew-spark', 1.1)} />
            {badge('OILY', 80, 123, '#FFF8EB', '#A6620E')}
          </g>
        );

      case 'chewy':
        return (
          <g>
            {/* Soft taffy / mochi candy stretching back and forth */}
            <g style={{ transformOrigin: '80px 64px', ...anim('ew-stretch-x', 1.1) }}>
              <path d="M42 50 Q80 62 118 50 L118 78 Q80 66 42 78 Z" fill="#F285AC" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <ellipse cx="42" cy="64" rx="10" ry="16" fill="#F9B4CD" stroke={OUTLINE} strokeWidth="2.8" />
              <ellipse cx="118" cy="64" rx="10" ry="16" fill="#F9B4CD" stroke={OUTLINE} strokeWidth="2.8" />
            </g>
            {badge('BOUNCY', 80, 121, '#FFF0F5', '#B53860')}
          </g>
        );

      case 'flaky':
        return (
          <g>
            {ground(114)}
            {/* Layered golden croissant shedding crisp flakes */}
            <path d="M36 74 Q50 40 80 40 Q110 40 124 74 Q108 86 96 74 Q88 64 80 68 Q72 64 64 74 Q52 86 36 74 Z" fill="#E8A246" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M62 46 Q68 62 64 74 M80 40 Q80 56 80 68 M98 46 Q92 62 96 74" fill="none" stroke="#B66B20" strokeWidth="2.6" strokeLinecap="round" />
            {/* Falling airy pastry flakes */}
            <polygon points="52,92 60,88 58,98" fill="#F2C068" stroke={OUTLINE} strokeWidth="1.6" style={anim('ew-drip', 1.3)} />
            <polygon points="78,94 86,90 83,100" fill="#E8A246" stroke={OUTLINE} strokeWidth="1.6" style={anim('ew-drip', 1.6)} />
            <polygon points="104,90 112,96 104,102" fill="#F2C068" stroke={OUTLINE} strokeWidth="1.6" style={anim('ew-drip', 1.1)} />
            {badge('LAYERS', 80, 123, '#FFF7EA', '#A6620E')}
          </g>
        );

      case 'crispy':
        return (
          <g>
            {/* Thin golden wavy potato chip with crackle bursts */}
            <path d="M34 72 Q58 46 84 62 Q108 78 128 56 Q116 90 82 88 Q48 86 34 72 Z" fill="#FFCE47" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" style={anim('ew-wiggle', 1.0)} />
            <path d="M38 40 L46 48 M122 36 L114 44 M80 24 L80 34" stroke="#E86C3A" strokeWidth="3.2" strokeLinecap="round" style={anim('ew-spark', 0.8)} />
            {badge('THIN CRISP', 80, 121, '#FFF7EA', '#B85A0E')}
          </g>
        );

      case 'crunchy':
        return (
          <g>
            {/* Bitten crunchy carrot / apple wedge with loud burst lines */}
            <path d="M36 92 Q66 36 122 38 Q112 72 90 86 Q64 102 36 92 Z" fill="#F68B2C" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" style={anim('ew-shake-x', 0.55)} />
            <path d="M116 32 Q126 24 134 30 M118 42 Q130 40 134 46" fill="none" stroke="#52C46E" strokeWidth="3.5" strokeLinecap="round" />
            {/* Sound burst */}
            <path d="M30 44 L44 54 M44 26 L54 40 M24 68 L40 68" stroke="#E85A4F" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.65)} />
            {badge('LOUD SNAP', 80, 121, '#FFF0EE', '#A63329')}
          </g>
        );

      case 'savory':
        return (
          <g>
            {ground(114)}
            {/* Steaming umami ramen bowl */}
            <path d="M32 66 Q80 116 128 66 Z" fill="#C9483B" stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx="80" cy="66" rx="48" ry="12" fill="#E89A3C" stroke={OUTLINE} strokeWidth="2.6" />
            {/* Soft-boiled egg & scallion rings */}
            <ellipse cx="64" cy="64" rx="10" ry="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
            <circle cx="64" cy="64" r="3.5" fill="#FFCA3A" />
            <circle cx="94" cy="66" r="4" fill="#52C46E" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="104" cy="63" r="3.5" fill="#52C46E" stroke={OUTLINE} strokeWidth="1.5" />
            {/* Rising savory aroma curls */}
            <path d="M62 46 Q56 32 64 22 M82 44 Q88 30 80 20 M102 46 Q96 32 104 22" fill="none" stroke="#D4743B" strokeWidth="3" strokeLinecap="round" style={anim('ew-rise-fade', 1.6)} />
            {badge('UMAMI', 80, 123, '#FFF2EB', '#A63D24')}
          </g>
        );

      case 'tangy':
        return (
          <g>
            {/* Bright tart lime/lemon slice zing */}
            <circle cx="80" cy="62" r="28" fill="#FFE14D" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="80" cy="62" r="21" fill="#FFF8BE" />
            {[0, 45, 90, 135].map((deg) => (
              <line key={deg} x1={80 - 20 * Math.cos((deg * Math.PI) / 180)} y1={62 - 20 * Math.sin((deg * Math.PI) / 180)} x2={80 + 20 * Math.cos((deg * Math.PI) / 180)} y2={62 + 20 * Math.sin((deg * Math.PI) / 180)} stroke="#FFE14D" strokeWidth="2.4" />
            ))}
            <path d="M36 40 L48 48 M124 40 L112 48 M36 86 L48 78 M124 86 L112 78" stroke="#52C46E" strokeWidth="3.5" strokeLinecap="round" style={anim('ew-pop', 0.85)} />
            {badge('ZESTY', 80, 121, '#EFF9F1', '#2B6E3A')}
          </g>
        );

      case 'spicy':
        return (
          <g>
            {/* Red chili pepper + lively flames */}
            <path d="M46 66 Q70 106 112 88 Q90 66 72 52 Z" fill="#E53935" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" style={anim('ew-shake-x', 0.45)} />
            <path d="M72 52 Q64 38 74 30" fill="none" stroke="#4DC46E" strokeWidth="4" strokeLinecap="round" />
            <path d="M98 48 Q106 28 118 48 Q122 64 102 64 Z" fill="#FF6B2B" stroke={OUTLINE} strokeWidth="2.2" style={anim('ew-pop', 0.7)} />
            <path d="M106 50 Q110 40 114 50 Q114 58 106 58 Z" fill="#FFCA3A" />
            {badge('HOT HEAT', 80, 121, '#FFF0EE', '#A62828')}
          </g>
        );

      case 'stale':
        return (
          <g>
            {ground(114)}
            {/* Rock-hard old baguette loaf with clink cracks */}
            <rect x="34" y="58" width="92" height="36" rx="18" fill="#B69268" stroke={OUTLINE} strokeWidth="3" />
            <path d="M56 58 L64 78 M80 58 L88 78 M102 58 L108 76" stroke="#7A5B3A" strokeWidth="3" strokeLinecap="round" />
            {/* Fork/knife bouncing off hard crust */}
            <path d="M80 22 L80 52" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" style={anim('ew-bob-big', 0.8)} />
            <path d="M62 46 L70 54 M98 46 L90 54" stroke="#8A96A3" strokeWidth="3" strokeLinecap="round" style={anim('ew-pop', 0.8)} />
            {badge('ROCK HARD', 80, 123, '#F3EDE4', '#6E5238')}
          </g>
        );

      case 'mushy':
        return (
          <g>
            {ground(114)}
            {/* Soft over-cooked squished pile */}
            <g style={{ transformOrigin: '80px 98px', ...anim('ew-squish-y', 1.6) }}>
              <path d="M36 96 Q48 64 80 74 Q112 64 124 96 Z" fill="#90C46B" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            </g>
            <g style={anim('ew-press-down', 1.6)}>
              <line x1="80" y1="22" x2="80" y2="56" stroke="#BFC7D1" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="80" cy="60" rx="16" ry="7" fill="#BFC7D1" stroke={OUTLINE} strokeWidth="2.4" />
            </g>
            {badge('TOO SOFT', 80, 123, '#EFF9F1', '#3E6E28')}
          </g>
        );

      case 'crumbly':
        return (
          <g>
            {ground(114)}
            {/* Breaking shortbread cookie scattering dry crumbs */}
            <path d="M36 62 A24 24 0 0 1 76 50 L72 68 L78 86 A24 24 0 0 1 36 62 Z" fill="#E6B97A" stroke={OUTLINE} strokeWidth="2.6" style={anim('ew-wiggle', 1.6)} />
            <path d="M86 50 A24 24 0 0 1 124 62 A24 24 0 0 1 84 86 L90 68 Z" fill="#E6B97A" stroke={OUTLINE} strokeWidth="2.6" style={anim('ew-wiggle', 1.8)} />
            {[74, 82, 88, 70, 94].map((x, i) => (
              <circle key={x} cx={x} cy={92 + (i % 2) * 8} r="3.2" fill="#C99652" stroke={OUTLINE} strokeWidth="1.5" style={anim('ew-drip', 1.0 + i * 0.15)} />
            ))}
            {badge('CRUMBS', 80, 123, '#FFF7EA', '#8E5A1E')}
          </g>
        );

      case 'fizzy':
        return (
          <g>
            {/* Bursting soda pop bubbles */}
            <path d="M52 46 L108 46 L100 104 L60 104 Z" fill="#88D9FA" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="68" cy="86" r="4" fill="#FFFFFF" style={anim('ew-rise-fade', 0.65)} />
            <circle cx="84" cy="78" r="5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.55)} />
            <circle cx="94" cy="88" r="3.5" fill="#FFFFFF" style={anim('ew-rise-fade', 0.7)} />
            <circle cx="72" cy="30" r="6" fill="#B5ECFF" stroke={OUTLINE} strokeWidth="1.8" style={anim('ew-pop', 0.6)} />
            <circle cx="92" cy="24" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" style={anim('ew-pop', 0.7)} />
            {badge('BUBBLY', 80, 121, '#EDF7FF', '#1867A8')}
          </g>
        );

      case 'bitter':
        return (
          <g>
            {ground(114)}
            {/* 90% extra-dark cacao chocolate bar */}
            <rect x="44" y="42" width="72" height="58" rx="6" fill="#3B2318" stroke={OUTLINE} strokeWidth="3" />
            <line x1="68" y1="42" x2="68" y2="100" stroke="#22130C" strokeWidth="2.6" />
            <line x1="92" y1="42" x2="92" y2="100" stroke="#22130C" strokeWidth="2.6" />
            <line x1="44" y1="71" x2="116" y2="71" stroke="#22130C" strokeWidth="2.6" />
            <rect x="46" y="50" width="68" height="16" rx="4" fill="#F5E6D3" />
            <text x="80" y="61" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#3B2318" fontFamily="ui-sans-serif, system-ui, sans-serif">90% DARK</text>
            {/* Coffee bean accent */}
            <ellipse cx="122" cy="88" rx="10" ry="14" fill="#4A2B18" stroke={OUTLINE} strokeWidth="2.4" transform="rotate(20 122 88)" />
            <path d="M119 76 Q126 88 121 98" fill="none" stroke="#26140A" strokeWidth="2" />
            {badge('SHARP', 80, 123, '#F2EAE6', '#3B2318')}
          </g>
        );

      case 'sour':
      default:
        return (
          <g>
            {/* Whole bright yellow lemon + puckered sour face */}
            <g style={{ transformOrigin: '80px 64px', ...anim('ew-shake-x', 0.65) }}>
              <ellipse cx="80" cy="64" rx="36" ry="26" fill="#FFE14D" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="44" cy="64" r="5" fill="#FFE14D" stroke={OUTLINE} strokeWidth="2.6" />
              <circle cx="116" cy="64" r="5" fill="#FFE14D" stroke={OUTLINE} strokeWidth="2.6" />
              {/* Cute scrunched > < eyes & puckered mouth */}
              <path d="M62 56 L70 60 L62 64 M98 56 L90 60 L98 64" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M74 74 Q80 68 86 74" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
            </g>
            <path d="M40 34 L48 42 M120 34 L112 42" stroke="#52C46E" strokeWidth="3" strokeLinecap="round" style={anim('ew-pop', 0.9)} />
            {badge('PUCKER', 80, 121, '#FFFBE0', '#8A7000')}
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
