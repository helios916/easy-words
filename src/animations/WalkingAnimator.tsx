import React, { useEffect, useRef, useState } from 'react';
import { SpeedOption } from '../types/vocab';

interface AnimatorProps {
  wordId: string;
  speed: SpeedOption;
  paused: boolean;
  className?: string;
}

interface WalkParams {
  bodyColor: string;
  hatColor: string;
  freqHz: number;
  hipSwingDeg: number;
  kneeLift: number;
  leanDeg: number;
  bobAmp: number;
  baseY: number;
  facing: 'right' | 'sideways';
  limpFactor?: number;
  skipHop?: boolean;
  tiptoe?: boolean;
  shuffle?: boolean;
  flounce?: boolean;
  wander?: boolean;
  speedLines?: number;
  crouch?: number;
}

const WALK_CONFIG: Record<string, WalkParams> = {
  walk: {
    bodyColor: '#FDE0C6',
    hatColor: '#9E958C',
    freqHz: 1.25,
    hipSwingDeg: 32,
    kneeLift: 10,
    leanDeg: 4,
    bobAmp: 4,
    baseY: 70,
    facing: 'right',
  },
  march: {
    bodyColor: '#56B4E9',
    hatColor: '#E2E8F0',
    freqHz: 1.45,
    hipSwingDeg: 44,
    kneeLift: 24,
    leanDeg: -2,
    bobAmp: 5,
    baseY: 69,
    facing: 'right',
  },
  stride: {
    bodyColor: '#57B882',
    hatColor: '#4A5568',
    freqHz: 1.15,
    hipSwingDeg: 52,
    kneeLift: 12,
    leanDeg: 10,
    bobAmp: 6,
    baseY: 72,
    facing: 'right',
  },
  shuffle: {
    bodyColor: '#D6D9DF',
    hatColor: '#94A3B8',
    freqHz: 1.05,
    hipSwingDeg: 16,
    kneeLift: 2,
    leanDeg: 14,
    bobAmp: 1.5,
    baseY: 74,
    facing: 'right',
    shuffle: true,
    crouch: 3,
  },
  stroll: {
    bodyColor: '#F26B8A',
    hatColor: '#FBBF24',
    freqHz: 0.78,
    hipSwingDeg: 28,
    kneeLift: 6,
    leanDeg: -3,
    bobAmp: 3.5,
    baseY: 70,
    facing: 'right',
  },
  wander: {
    bodyColor: '#474B54',
    hatColor: '#F7C948',
    freqHz: 0.8,
    hipSwingDeg: 24,
    kneeLift: 6,
    leanDeg: 0,
    bobAmp: 3,
    baseY: 71,
    facing: 'right',
    wander: true,
  },
  limp: {
    bodyColor: '#E94F77',
    hatColor: '#FDE68A',
    freqHz: 0.95,
    hipSwingDeg: 28,
    kneeLift: 8,
    leanDeg: 9,
    bobAmp: 9,
    baseY: 72,
    facing: 'right',
    limpFactor: 0.45,
  },
  sidle: {
    bodyColor: '#9D7CEB',
    hatColor: '#CBD5E1',
    freqHz: 1.1,
    hipSwingDeg: 18,
    kneeLift: 6,
    leanDeg: -4,
    bobAmp: 3,
    baseY: 72,
    facing: 'sideways',
  },
  slink: {
    bodyColor: '#4A5568',
    hatColor: '#2D3748',
    freqHz: 0.85,
    hipSwingDeg: 28,
    kneeLift: 8,
    leanDeg: 24,
    bobAmp: 2,
    baseY: 78,
    facing: 'right',
    crouch: 6,
  },
  skip: {
    bodyColor: '#FCD34D',
    hatColor: '#F472B6',
    freqHz: 1.35,
    hipSwingDeg: 38,
    kneeLift: 18,
    leanDeg: 3,
    bobAmp: 12,
    baseY: 66,
    facing: 'right',
    skipHop: true,
  },
  tiptoe: {
    bodyColor: '#74C67A',
    hatColor: '#374151',
    freqHz: 1.0,
    hipSwingDeg: 20,
    kneeLift: 12,
    leanDeg: 8,
    bobAmp: 3,
    baseY: 62,
    facing: 'right',
    tiptoe: true,
  },
  flounce: {
    bodyColor: '#FBBF64',
    hatColor: '#FB7185',
    freqHz: 1.25,
    hipSwingDeg: 46,
    kneeLift: 16,
    leanDeg: -16,
    bobAmp: 7,
    baseY: 69,
    facing: 'right',
    flounce: true,
  },
  jog: {
    bodyColor: '#ECC94B',
    hatColor: '#EF4444',
    freqHz: 1.9,
    hipSwingDeg: 38,
    kneeLift: 18,
    leanDeg: 8,
    bobAmp: 8,
    baseY: 68,
    facing: 'right',
    speedLines: 1,
  },
  run: {
    bodyColor: '#EE5253',
    hatColor: '#FBBF24',
    freqHz: 2.35,
    hipSwingDeg: 50,
    kneeLift: 24,
    leanDeg: 18,
    bobAmp: 9,
    baseY: 69,
    facing: 'right',
    speedLines: 2,
  },
  dash: {
    bodyColor: '#6DB3DC',
    hatColor: '#1E293B',
    freqHz: 2.7,
    hipSwingDeg: 58,
    kneeLift: 26,
    leanDeg: 28,
    bobAmp: 7,
    baseY: 71,
    facing: 'right',
    speedLines: 3,
  },
  sprint: {
    bodyColor: '#39A869',
    hatColor: '#FACC15',
    freqHz: 3.3,
    hipSwingDeg: 64,
    kneeLift: 30,
    leanDeg: 34,
    bobAmp: 7,
    baseY: 72,
    facing: 'right',
    speedLines: 4,
  },
};

const STROKE = '#2C2825';

function computeLegPose(phase: number, cfg: WalkParams, isBackLeg: boolean) {
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);

  let swing = sinP * cfg.hipSwingDeg;
  let lift = Math.max(0, cosP) * cfg.kneeLift;

  if (cfg.limpFactor && isBackLeg) {
    swing *= cfg.limpFactor;
    lift *= 0.3;
  }

  if (cfg.skipHop) {
    swing = sinP * cfg.hipSwingDeg + Math.sin(phase * 2) * 8;
    lift = Math.max(0, Math.sin(phase + 0.5)) * cfg.kneeLift;
  }

  if (cfg.flounce && !isBackLeg) {
    // Dramatic high front kick
    if (sinP > 0) {
      swing *= 1.18;
      lift *= 1.35;
    }
  }

  const hipX = isBackLeg ? -6 : 6;
  const hipY = cfg.baseY + 14;
  const legLen = cfg.tiptoe ? 43 : 38 - (cfg.crouch ?? 0);

  const rad = (swing * Math.PI) / 180;
  const footX = hipX + Math.sin(rad) * legLen;
  const footY = Math.min(118, hipY + Math.cos(rad) * legLen - lift);

  // Subtle knee bend mid-point
  const midX = (hipX + footX) / 2 + (cfg.flounce ? 3 : 4);
  const midY = (hipY + footY) / 2 - lift * 0.28;

  return { hipX, hipY, midX, midY, footX, footY };
}

export const WalkingAnimator: React.FC<AnimatorProps> = ({
  wordId,
  speed,
  paused,
  className = '',
}) => {
  const cfg = WALK_CONFIG[wordId] ?? WALK_CONFIG.walk;
  const [phase, setPhase] = useState(0.4);
  const phaseRef = useRef(0.4);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    if (paused) {
      lastTsRef.current = null;
      return;
    }

    let rafId = 0;
    const step = (ts: number) => {
      if (lastTsRef.current !== null) {
        const dt = Math.min(0.05, (ts - lastTsRef.current) / 1000);
        phaseRef.current += dt * cfg.freqHz * speed * Math.PI * 2;
        setPhase(phaseRef.current);
      }
      lastTsRef.current = ts;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      lastTsRef.current = null;
    };
  }, [cfg.freqHz, paused, speed]);

  // Body bob & tilt
  let bob = -Math.abs(Math.sin(phase)) * cfg.bobAmp;
  let tilt = cfg.leanDeg + Math.sin(phase) * 2.5;
  let xOffset = 0;

  if (cfg.limpFactor) {
    // Pronounced uneven dip every other half-step
    const dip = Math.max(0, Math.sin(phase)) * 10;
    bob = dip - 3;
    tilt = cfg.leanDeg + Math.sin(phase) * 8;
  } else if (cfg.skipHop) {
    bob = -Math.abs(Math.sin(phase)) * cfg.bobAmp - Math.max(0, Math.cos(phase * 2)) * 5;
    tilt = cfg.leanDeg + Math.sin(phase) * 6;
  } else if (cfg.wander) {
    xOffset = Math.sin(phase * 0.5) * 14;
    tilt = Math.sin(phase * 0.5) * 7;
  } else if (cfg.facing === 'sideways') {
    xOffset = Math.sin(phase) * 9;
  } else if (cfg.speedLines && cfg.speedLines >= 3) {
    xOffset = Math.sin(phase * 0.5) * 4;
  }

  const backLeg = computeLegPose(phase + Math.PI, cfg, true);
  const frontLeg = computeLegPose(phase, cfg, false);
  const bodyCenterY = cfg.baseY + bob;
  const shadowWidth = Math.max(18, 34 - Math.max(0, -bob) * 0.9);

  return (
    <svg
      viewBox="0 0 160 132"
      className={`w-full h-full select-none ${className}`}
      aria-hidden="true"
    >
      {/* Ground line */}
      <line
        x1="20"
        y1="120"
        x2="140"
        y2="120"
        stroke="#D8D0C3"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Soft ground shadow */}
      <ellipse
        cx={80 + xOffset}
        cy="120"
        rx={shadowWidth}
        ry="4"
        fill="#E6DFD3"
      />

      {/* Speed streaks for jog / run / dash / sprint */}
      {cfg.speedLines &&
        Array.from({ length: cfg.speedLines }).map((_, i) => {
          const streakOffset = ((phase * 18 + i * 17) % 30) - 15;
          const yPos = 42 + i * 14;
          return (
            <line
              key={i}
              x1={18 + streakOffset * 0.4}
              y1={yPos}
              x2={38 + streakOffset * 0.4}
              y2={yPos}
              stroke="#94A3B8"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity={0.65}
            />
          );
        })}

      {/* Shuffle tiny dust puff */}
      {cfg.shuffle && (
        <g opacity={0.55 + Math.sin(phase) * 0.25}>
          <circle cx={50 + Math.sin(phase) * 4} cy="115" r="3" fill="#CBD5E1" />
          <circle cx={42 - Math.cos(phase) * 3} cy="113" r="2" fill="#CBD5E1" />
        </g>
      )}

      {/* Tiptoe stealth sparkles */}
      {cfg.tiptoe && (
        <g opacity={0.6 + Math.sin(phase * 2) * 0.35}>
          <circle cx="42" cy="40" r="2.2" fill="#34B37E" />
          <circle cx="118" cy="46" r="2.2" fill="#34B37E" />
          <path
            d="M36 92 Q42 86 48 92"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 4"
          />
        </g>
      )}

      {/* Wander floating "?" cue */}
      {cfg.wander && (
        <text
          x={114 + Math.sin(phase * 0.5) * 4}
          y={34 + Math.cos(phase) * 3}
          fontSize="16"
          fontWeight="800"
          fill="#EAB308"
        >
          ?
        </text>
      )}

      {/* Flounce annoyed puff */}
      {cfg.flounce && (
        <g transform={`translate(34, ${36 + Math.sin(phase * 2) * 2})`} opacity="0.85">
          <path
            d="M8 10 Q2 4 8 0 Q14 4 12 10 Z"
            fill="#FB7185"
            stroke={STROKE}
            strokeWidth="1.8"
          />
        </g>
      )}

      {/* Character group */}
      <g transform={`translate(${80 + xOffset}, 0)`}>
        {/* Back leg */}
        <path
          d={`M ${backLeg.hipX} ${backLeg.hipY + bob * 0.6} Q ${backLeg.midX} ${
            backLeg.midY + bob * 0.3
          } ${backLeg.footX} ${backLeg.footY}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d={`M ${backLeg.hipX} ${backLeg.hipY + bob * 0.6} Q ${backLeg.midX} ${
            backLeg.midY + bob * 0.3
          } ${backLeg.footX} ${backLeg.footY}`}
          fill="none"
          stroke={cfg.bodyColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          filter="brightness(0.9)"
        />
        {/* Tiptoe toe point on back foot */}
        {cfg.tiptoe && (
          <circle
            cx={backLeg.footX + 3}
            cy={backLeg.footY + 2}
            r="3.2"
            fill={cfg.bodyColor}
            stroke={STROKE}
            strokeWidth="2.5"
          />
        )}

        {/* Round bean body + hat */}
        <g transform={`translate(0, ${bodyCenterY}) rotate(${tilt})`}>
          {/* Little top beanie / hat */}
          <path
            d="M -11 -24 Q 0 -34 11 -24 Z"
            fill={cfg.hatColor}
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-31" r="3" fill={cfg.hatColor} stroke={STROKE} strokeWidth="2.2" />

          {/* Main bean torso */}
          <ellipse
            cx="0"
            cy="-2"
            rx={cfg.facing === 'sideways' ? 21 : 23}
            ry="24"
            fill={cfg.bodyColor}
            stroke={STROKE}
            strokeWidth="3"
          />

          {/* Cute expressive eye(s) showing facing direction */}
          {cfg.facing === 'sideways' ? (
            <>
              <circle cx="-6" cy="-7" r="2.6" fill={STROKE} />
              <circle cx="6" cy="-7" r="2.6" fill={STROKE} />
              <path
                d="M -3 -1 Q 0 1 3 -1"
                fill="none"
                stroke={STROKE}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx="11" cy="-7" r="2.7" fill={STROKE} />
              {cfg.flounce ? (
                <path
                  d="M 7 -13 L 15 -10"
                  stroke={STROKE}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              ) : cfg.skipHop ? (
                <path
                  d="M 8 -1 Q 12 3 16 -1"
                  fill="none"
                  stroke={STROKE}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              ) : null}
            </>
          )}
        </g>

        {/* Front leg */}
        <path
          d={`M ${frontLeg.hipX} ${frontLeg.hipY + bob * 0.6} Q ${frontLeg.midX} ${
            frontLeg.midY + bob * 0.3
          } ${frontLeg.footX} ${frontLeg.footY}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d={`M ${frontLeg.hipX} ${frontLeg.hipY + bob * 0.6} Q ${frontLeg.midX} ${
            frontLeg.midY + bob * 0.3
          } ${frontLeg.footX} ${frontLeg.footY}`}
          fill="none"
          stroke={cfg.bodyColor}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        {cfg.tiptoe && (
          <circle
            cx={frontLeg.footX + 3}
            cy={frontLeg.footY + 2}
            r="3.2"
            fill={cfg.bodyColor}
            stroke={STROKE}
            strokeWidth="2.5"
          />
        )}
      </g>
    </svg>
  );
};
