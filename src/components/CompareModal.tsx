import React, { useEffect, useState } from 'react';
import { Pause, Play, Scale, Volume2, X } from 'lucide-react';
import { getSceneMeta, getWordById } from '../data';
import { AccentType, SpeedOption, UiLang, WordItem } from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { speakText } from '../utils/speech';
import { UI_TEXT } from '../i18n/ui';
import { tDim, tNuance } from '../i18n/enContent';

interface CompareModalProps {
  wordIds: string[];
  uiLang: UiLang;
  accent: AccentType;
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  wordIds,
  uiLang,
  accent,
  onClose,
}) => {
  const t = UI_TEXT[uiLang];
  const words = wordIds
    .map((id) => getWordById(id))
    .filter((w): w is WordItem => Boolean(w));

  const [speed, setSpeed] = useState<SpeedOption>(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (words.length < 2) return null;

  const scene = getSceneMeta(words[0].sceneId)!;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2825]/45 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-2 border-[#EDE8DE] bg-[#FDFBF7] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#857C73]">
              <Scale className="h-4 w-4" style={{ color: scene.accentHex }} />
              {t.compareModalLabel}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C2825]">
              {words.map((w) => w.word).join('  vs  ')}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-[#E5DEC9] bg-white p-0.5 text-xs font-bold">
              {([0.5, 1, 1.5] as SpeedOption[]).map((spd) => (
                <button
                  key={spd}
                  onClick={() => setSpeed(spd)}
                  className={`rounded-full px-2.5 py-1 transition ${
                    speed === spd
                      ? 'bg-[#2C2825] text-white'
                      : 'text-[#857C73] hover:text-[#2C2825]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <button
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1 rounded-full border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-bold text-[#2C2825] hover:bg-[#FAF8F3]"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {paused ? t.syncResume : t.syncPause}
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EFE6] text-[#575049] transition hover:bg-[#E5DEC9] hover:text-[#2C2825]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Side-by-side comparison columns */}
        <div
          className={`mt-5 grid gap-4 ${
            words.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {words.map((w) => (
            <div
              key={w.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-[#EDE8DE] bg-white p-4 shadow-xs"
            >
              <div>
                <div
                  className="flex h-36 w-full items-center justify-center rounded-2xl"
                  style={{ backgroundColor: scene.softBgHex }}
                >
                  <div className="h-32 w-40">
                    <WordAnimation
                      sceneId={w.sceneId}
                      wordId={w.id}
                      speed={speed}
                      paused={paused}
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#2C2825]">
                      {w.word}
                    </h3>
                    <div className="text-xs font-bold text-[#857C73]">{w.phonetic}</div>
                  </div>
                  <button
                    onClick={() => speakText(w.word, accent)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1E8] text-[#2C2825] transition hover:bg-[#2C2825] hover:text-white"
                    title={t.speakBtnTitle}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-1.5 text-base font-extrabold text-[#2C2825]">
                  {uiLang === 'zh' ? w.meaningCn : w.meaningEn}
                </div>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#6B635B]">
                  {tNuance(w, uiLang)}
                </p>

                {/* Dimension bars */}
                <div className="mt-3.5 space-y-2 border-t border-[#F3EFE6] pt-3">
                  {w.dimensions.map((dim) => (
                    <div key={dim.label}>
                      <div className="flex justify-between text-[11px] font-bold text-[#575049]">
                        <span>{tDim(dim.label, uiLang)}</span>
                        <span>{dim.value}%</span>
                      </div>
                      <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F2EDE3]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${dim.value}%`,
                            backgroundColor: scene.accentHex,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Example sentence */}
              <div className="mt-4 rounded-2xl bg-[#FAF8F3] p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-bold text-[#2C2825] leading-snug">
                    {w.exampleEn}
                  </p>
                  <button
                    onClick={() => speakText(w.exampleEn, accent)}
                    className="shrink-0 rounded-full bg-white p-1 text-[#575049] shadow-2xs hover:text-[#2C2825]"
                  >
                    <Volume2 className="h-3 w-3" />
                  </button>
                </div>
                {uiLang === 'zh' && (
                  <p className="mt-1 text-[11px] font-semibold text-[#857C73]">{w.exampleCn}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
