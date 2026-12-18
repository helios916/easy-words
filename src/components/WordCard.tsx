import React, { useEffect, useRef, useState } from 'react';
import { Check, Plus, Volume2 } from 'lucide-react';
import { AccentType, PlayMode, SpeedOption, UiLang, WordItem } from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { speakText } from '../utils/speech';
import { UI_TEXT } from '../i18n/ui';

interface WordCardProps {
  word: WordItem;
  uiLang: UiLang;
  accentHex: string;
  softBgHex: string;
  accent: AccentType;
  speed: SpeedOption;
  playMode: PlayMode;
  hideChinese: boolean;
  isLearned: boolean;
  isSelectedForCompare: boolean;
  onOpenDetail: (word: WordItem) => void;
  onToggleCompare: (wordId: string) => void;
}

export const WordCard: React.FC<WordCardProps> = ({
  word,
  uiLang,
  accentHex,
  softBgHex,
  accent,
  speed,
  playMode,
  hideChinese,
  isLearned,
  isSelectedForCompare,
  onOpenDetail,
  onToggleCompare,
}) => {
  const t = UI_TEXT[uiLang];
  const [isHovered, setIsHovered] = useState(false);
  const [peekMeaning, setPeekMeaning] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speakTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
    };
  }, []);

  const shouldPause = playMode === 'hover' && !isHovered;
  const showMeaning = !hideChinese || peekMeaning;

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(word.word, accent);
    setIsSpeaking(true);
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }
    speakTimerRef.current = window.setTimeout(() => {
      setIsSpeaking(false);
    }, 650);
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleCompare(word.id);
  };

  return (
    <div
      onClick={() => onOpenDetail(word)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setPeekMeaning(false);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDetail(word);
        }
      }}
      style={
        isSelectedForCompare
          ? { borderColor: accentHex, boxShadow: `0 0 0 3px ${softBgHex}` }
          : undefined
      }
      className="ew-card ew-card-hover group relative flex cursor-pointer flex-col rounded-3xl p-3 sm:p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D42]"
    >
      {/* Top micro toolbar */}
      <div className="mb-1 flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={handleCompareClick}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
            isSelectedForCompare
              ? 'text-white shadow-xs'
              : 'bg-[#F6F3EC] text-[#6B635B] hover:bg-[#ECE6DA] hover:text-[#2C2825]'
          }`}
          style={isSelectedForCompare ? { backgroundColor: accentHex } : undefined}
          title={t.compareTitle}
        >
          {isSelectedForCompare ? (
            <>
              <Check className="h-3 w-3" />
              {t.compareSelectedBtn(1)}
            </>
          ) : (
            <>
              <Plus className="h-3 w-3" />
              {t.compareBtn}
            </>
          )}
        </button>

        <div className="flex items-center gap-1">
          {isLearned && (
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EBF9F2] text-[#1F7A54]"
              title={t.learnedLabel}
            >
              <Check className="h-3.5 w-3.5 stroke-[2.6]" />
            </span>
          )}
          <button
            type="button"
            onClick={handleSpeak}
            aria-label={`${t.speakBtnTitle}: ${word.word}`}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${
              isSpeaking
                ? 'scale-110 bg-[#2C2825] text-white ring-4 ring-[#FFE7C7]'
                : 'bg-[#F6F3EC] text-[#575049] hover:bg-[#2C2825] hover:text-white'
            }`}
            title={t.speakBtnTitle}
          >
            <Volume2 className={`h-3.5 w-3.5 ${isSpeaking ? 'animate-pulse' : ''}`} />
          </button>
        </div>
      </div>

      {/* Animation stage */}
      <div
        className="relative mx-auto my-1 flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl"
        style={{ backgroundColor: softBgHex }}
      >
        <div className="h-28 w-36">
          <WordAnimation
            sceneId={word.sceneId}
            wordId={word.id}
            speed={speed}
            paused={shouldPause}
          />
        </div>
        {playMode === 'hover' && !isHovered && (
          <span className="pointer-events-none absolute bottom-1.5 right-2 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-[#857C73]">
            {t.hoverToPlay}
          </span>
        )}
      </div>

      {/* Word & meaning */}
      <div className="mt-2 text-center">
        <div className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-[#2C2825] leading-tight">
          {word.word}
        </div>
        <div className="mt-0.5 text-xs font-semibold text-[#9E958C]">{word.phonetic}</div>

        <div
          className="mt-1.5 min-h-[28px] flex items-center justify-center"
          onClick={(e) => {
            if (hideChinese) {
              e.stopPropagation();
              setPeekMeaning((p) => !p);
            }
          }}
        >
          {showMeaning ? (
            uiLang === 'zh' ? (
              <span className="text-sm font-bold text-[#4A433C]">{word.meaningCn}</span>
            ) : (
              <span className="line-clamp-2 text-xs font-bold leading-snug text-[#575049]">
                {word.meaningEn}
              </span>
            )
          ) : (
            <span className="inline-flex items-center rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-xs font-bold text-[#9E958C] transition hover:bg-[#EAE3D5]">
              {t.tapToPeek}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
