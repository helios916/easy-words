import React, { useEffect } from 'react';
import { BookMarked, Check, Target, Trash2, Volume2, X } from 'lucide-react';
import { getSceneMeta, getWordById } from '../data';
import { AccentType, ActiveSceneId, UiLang, WordItem } from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { speakText } from '../utils/speech';
import { UI_TEXT } from '../i18n/ui';
import { tNuance } from '../i18n/enContent';

interface ReviewModalProps {
  mistakeIds: string[];
  uiLang: UiLang;
  accent: AccentType;
  onRemoveMistake: (wordId: string) => void;
  onOpenWordDetail: (word: WordItem) => void;
  onStartMistakeQuiz: (sceneId: ActiveSceneId, words: WordItem[]) => void;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  mistakeIds,
  uiLang,
  accent,
  onRemoveMistake,
  onOpenWordDetail,
  onStartMistakeQuiz,
  onClose,
}) => {
  const t = UI_TEXT[uiLang];
  const words = mistakeIds
    .map((id) => getWordById(id))
    .filter((w): w is WordItem => Boolean(w));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2825]/45 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#EDE8DE] bg-[#FDFBF7] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EFE6] text-[#575049] transition hover:bg-[#E5DEC9]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F27D42]">
              <BookMarked className="h-4 w-4" />
              {t.reviewTitle}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#2C2825]">
              {t.reviewSubtitle(words.length)}
            </h2>
          </div>

          {words.length >= 4 && (
            <button
              onClick={() => onStartMistakeQuiz(words[0].sceneId, words)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F27D42] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:brightness-105"
            >
              <Target className="h-4 w-4" />
              {t.reviewPracticeBtn}
            </button>
          )}
        </div>

        {words.length === 0 ? (
          <div className="mt-6 rounded-3xl border-2 border-dashed border-[#E5DEC9] bg-white p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF9F2] text-[#34B37E]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-[#2C2825]">
              {t.reviewEmptyTitle}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#6B635B]">{t.reviewEmptyDesc}</p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {words.map((w) => {
              const scene = getSceneMeta(w.sceneId)!;
              return (
                <div
                  key={w.id}
                  onClick={() => {
                    onClose();
                    onOpenWordDetail(w);
                  }}
                  className="ew-card ew-card-hover flex cursor-pointer items-center gap-3 rounded-2xl p-3"
                >
                  <div
                    className="h-20 w-24 shrink-0 rounded-xl p-1"
                    style={{ backgroundColor: scene.softBgHex }}
                  >
                    <WordAnimation sceneId={w.sceneId} wordId={w.id} speed={1} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-lg font-bold text-[#2C2825]">
                        {w.word}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(w.word, accent);
                          }}
                          className="rounded-full bg-[#F5F1E8] p-1.5 text-[#575049] hover:text-[#2C2825]"
                          title={t.speakBtnTitle}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveMistake(w.id);
                          }}
                          className="rounded-full bg-[#F5F1E8] p-1.5 text-[#857C73] hover:bg-[#FEE2E2] hover:text-[#DC2626]"
                          title={t.reviewRemoveTitle}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs font-bold text-[#4A433C]">
                      {uiLang === 'zh' ? w.meaningCn : w.meaningEn}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[11px] font-semibold text-[#857C73]">
                      {tNuance(w, uiLang)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
