import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clapperboard, Lightbulb, Volume2, X } from 'lucide-react';
import { getSceneMeta, getTheaterById, getWordById } from '../data';
import { AccentType, SpeedOption, UiLang, WordItem } from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { speakText } from '../utils/speech';
import { UI_TEXT } from '../i18n/ui';
import { tDim, tNuance, tTag, tTheaterFeeling, tTheaterTitle } from '../i18n/enContent';

interface WordDetailModalProps {
  word: WordItem;
  uiLang: UiLang;
  accent: AccentType;
  isLearned: boolean;
  onToggleLearned: (wordId: string) => void;
  onSelectWord: (word: WordItem) => void;
  onClose: () => void;
}

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  word,
  uiLang,
  accent,
  isLearned,
  onToggleLearned,
  onSelectWord,
  onClose,
}) => {
  const t = UI_TEXT[uiLang];
  const scene = getSceneMeta(word.sceneId)!;
  const theater = getTheaterById(word.theaterGroupId);

  const [speed, setSpeed] = useState<SpeedOption>(1);
  const [theaterWordId, setTheaterWordId] = useState<string>(word.id);

  useEffect(() => {
    setTheaterWordId(word.id);
  }, [word.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const activeTheaterOpt =
    theater?.options.find((o) => o.wordId === theaterWordId) ?? theater?.options[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2825]/45 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#EDE8DE] bg-[#FDFBF7] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EFE6] text-[#575049] transition hover:bg-[#E5DEC9] hover:text-[#2C2825]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top header + stage */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {/* Large animation stage */}
          <div
            className="relative flex h-44 w-full sm:w-52 shrink-0 flex-col items-center justify-center rounded-3xl border-2 p-2"
            style={{ backgroundColor: scene.softBgHex, borderColor: scene.borderHex }}
          >
            <div className="h-36 w-44">
              <WordAnimation sceneId={word.sceneId} wordId={word.id} speed={speed} />
            </div>
            <div className="absolute bottom-2 flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5 text-[11px] font-bold shadow-2xs">
              {([0.5, 1, 1.5] as SpeedOption[]).map((spd) => (
                <button
                  key={spd}
                  onClick={() => setSpeed(spd)}
                  className={`rounded-full px-2 py-0.5 transition ${
                    speed === spd
                      ? 'bg-[#2C2825] text-white'
                      : 'text-[#6B635B] hover:text-[#2C2825]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          {/* Core word info */}
          <div className="flex-1 pr-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                style={{ backgroundColor: scene.softBgHex, color: scene.badgeTextHex }}
              >
                {word.pos}
              </span>
              {word.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-xs font-bold text-[#6B635B]"
                >
                  {tTag(tag, uiLang)}
                </span>
              ))}
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C2825]">
                {word.word}
              </h2>
              <span className="text-sm font-bold text-[#857C73]">{word.phonetic}</span>
            </div>

            {uiLang === 'zh' ? (
              <>
                <div className="mt-1 text-xl font-extrabold text-[#2C2825]">{word.meaningCn}</div>
                <p className="mt-1 text-sm font-semibold text-[#6B635B]">{word.meaningEn}</p>
              </>
            ) : (
              <p className="mt-1.5 text-base font-bold text-[#3F3A36]">{word.meaningEn}</p>
            )}

            {/* Audio & Mastered actions */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={() => speakText(word.word, 'en-US')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-bold text-[#2C2825] shadow-2xs transition hover:bg-[#FAF8F3]"
              >
                <Volume2 className="h-3.5 w-3.5 text-[#3B9EE8]" />
                {t.accentUS}
              </button>
              <button
                onClick={() => speakText(word.word, 'en-GB')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-bold text-[#2C2825] shadow-2xs transition hover:bg-[#FAF8F3]"
              >
                <Volume2 className="h-3.5 w-3.5 text-[#8A6BE8]" />
                {t.accentUK}
              </button>
              <button
                onClick={() => onToggleLearned(word.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  isLearned
                    ? 'bg-[#34B37E] text-white'
                    : 'border border-[#E5DEC9] bg-white text-[#575049] hover:border-[#34B37E] hover:text-[#1F7A54]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isLearned ? t.masteredLabel : t.markMastered}
              </button>
            </div>
          </div>
        </div>

        {/* Nuance Tip */}
        <div className="mt-5 rounded-2xl border border-[#F5DFC6] bg-[#FFF8F0] p-4">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#B84B14]">
            <Lightbulb className="h-4 w-4" />
            {t.nuanceHeading}
          </div>
          <p className="mt-1 text-sm font-semibold leading-relaxed text-[#4A433C]">
            {tNuance(word, uiLang)}
          </p>
        </div>

        {/* 3 Dimension Bars + Collocations */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#EDE8DE] bg-white p-4">
            <div className="text-xs font-extrabold text-[#857C73] mb-2.5">
              {t.dimensionsHeading}
            </div>
            <div className="space-y-2.5">
              {word.dimensions.map((dim) => (
                <div key={dim.label}>
                  <div className="flex justify-between text-xs font-bold text-[#4A433C]">
                    <span>{tDim(dim.label, uiLang)}</span>
                    <span>{dim.value}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#F2EDE3]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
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

          <div className="rounded-2xl border border-[#EDE8DE] bg-white p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-extrabold text-[#857C73]">{t.examplesHeading}</div>
              <div className="mt-2 rounded-xl bg-[#FAF8F3] p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-[#2C2825] leading-snug">
                    {word.exampleEn}
                  </p>
                  <button
                    onClick={() => speakText(word.exampleEn, accent)}
                    className="shrink-0 rounded-full bg-white p-1.5 text-[#575049] shadow-2xs hover:text-[#2C2825]"
                    title={t.speakExampleTitle}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                {uiLang === 'zh' && (
                  <p className="mt-1 text-xs font-semibold text-[#6B635B]">{word.exampleCn}</p>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {word.collocations.map((col) => (
                <span
                  key={col}
                  className="rounded-full bg-[#F5F1E8] px-2.5 py-1 text-xs font-bold text-[#575049]"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Pair Sentence Theater */}
        {theater && activeTheaterOpt && (
          <div className="mt-5 rounded-3xl border-2 border-[#E5DEC9] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2C2825]">
                <Clapperboard className="h-4 w-4 text-[#F27D42]" />
                {tTheaterTitle(theater, uiLang)}
              </div>
              <span className="text-[11px] font-bold text-[#857C73]">{t.theaterHint}</span>
            </div>

            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Mini Theater Animation Stage */}
              <div
                className="flex h-32 w-full sm:w-40 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: scene.softBgHex }}
              >
                <div className="h-28 w-36">
                  <WordAnimation
                    sceneId={word.sceneId}
                    wordId={activeTheaterOpt.wordId}
                    speed={speed}
                  />
                </div>
              </div>

              <div className="flex-1">
                {/* Dynamic Sentence */}
                <div className="flex items-start justify-between gap-2 rounded-2xl bg-[#FAF8F3] px-3.5 py-3">
                  <p className="font-display text-lg font-bold text-[#2C2825]">
                    {activeTheaterOpt.fullSentence.split(activeTheaterOpt.conjugated).map(
                      (part, idx, arr) => (
                        <React.Fragment key={idx}>
                          {part}
                          {idx < arr.length - 1 && (
                            <span
                              className="mx-0.5 rounded-lg px-2 py-0.5 text-white"
                              style={{ backgroundColor: scene.accentHex }}
                            >
                              {activeTheaterOpt.conjugated}
                            </span>
                          )}
                        </React.Fragment>
                      )
                    )}
                  </p>
                  <button
                    onClick={() => speakText(activeTheaterOpt.fullSentence, accent)}
                    className="shrink-0 rounded-full bg-white p-2 text-[#2C2825] shadow-2xs transition hover:bg-[#2C2825] hover:text-white"
                    title={t.speakSentenceTitle}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#575049]">
                  {t.theaterFeelingPrefix}
                  {tTheaterFeeling(activeTheaterOpt, uiLang)}
                </p>

                {/* Verb switcher pills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {theater.options.map((opt) => {
                    const isCurrent = opt.wordId === activeTheaterOpt.wordId;
                    const targetWord = getWordById(opt.wordId);
                    return (
                      <button
                        key={opt.wordId}
                        onClick={() => {
                          setTheaterWordId(opt.wordId);
                          speakText(opt.fullSentence, accent);
                        }}
                        onDoubleClick={() => {
                          if (targetWord) onSelectWord(targetWord);
                        }}
                        className={`rounded-full px-3 py-1 font-display text-xs font-bold transition ${
                          isCurrent
                            ? 'text-white shadow-xs'
                            : 'bg-[#F3EFE6] text-[#575049] hover:bg-[#EAE3D5] hover:text-[#2C2825]'
                        }`}
                        style={isCurrent ? { backgroundColor: scene.accentHex } : undefined}
                      >
                        {opt.conjugated}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
