import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coffee,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { getSceneMeta, WORDS_BY_SCENE } from '../data';
import {
  AccentType,
  ActiveSceneId,
  QuizQuestionType,
  UiLang,
  WordItem,
} from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { speakText } from '../utils/speech';
import { UI_TEXT } from '../i18n/ui';
import { tNuance } from '../i18n/enContent';

interface QuizModalProps {
  sceneId: ActiveSceneId;
  uiLang: UiLang;
  customWords?: WordItem[];
  customTitle?: string;
  accent: AccentType;
  onRecordResult: (
    sceneId: ActiveSceneId | null,
    scorePct: number,
    learnedIds: string[],
    mistakeIds: string[]
  ) => void;
  onOpenSupport: () => void;
  onClose: () => void;
}

type SingleQuestionMode = Exclude<QuizQuestionType, 'mixed'>;

interface QuizQuestion {
  mode: SingleQuestionMode;
  target: WordItem;
  options: WordItem[];
  promptText: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function maskWordInSentence(sentence: string, word: string): string {
  const base = word.split(' ')[0];
  const regex = new RegExp(`\\b${base}[a-z]*\\b`, 'i');
  if (regex.test(sentence)) {
    return sentence.replace(regex, '______');
  }
  return `______ — ${sentence}`;
}

function buildQuestions(
  pool: WordItem[],
  allSceneWords: WordItem[],
  modeChoice: QuizQuestionType,
  uiLang: UiLang
): QuizQuestion[] {
  const t = UI_TEXT[uiLang];
  const selectedTargets = shuffle(pool).slice(0, Math.min(8, pool.length));
  const modes: SingleQuestionMode[] = ['anim-to-word', 'audio-to-anim', 'context-to-anim'];

  return selectedTargets.map((target, idx) => {
    const distractors = shuffle(
      allSceneWords.filter((w) => w.id !== target.id)
    ).slice(0, 3);
    const options = shuffle([target, ...distractors]);

    const qMode: SingleQuestionMode =
      modeChoice === 'mixed' ? modes[idx % modes.length] : modeChoice;

    let promptText = t.quizPromptAnim;
    if (qMode === 'audio-to-anim') {
      promptText = t.quizPromptAudio;
    } else if (qMode === 'context-to-anim') {
      promptText = maskWordInSentence(target.exampleEn, target.word);
    }

    return { mode: qMode, target, options, promptText };
  });
}

export const QuizModal: React.FC<QuizModalProps> = ({
  sceneId,
  uiLang,
  customWords,
  customTitle,
  accent,
  onRecordResult,
  onOpenSupport,
  onClose,
}) => {
  const t = UI_TEXT[uiLang];
  const scene = getSceneMeta(sceneId)!;
  const scenePool =
    customWords && customWords.length >= 4 ? customWords : WORDS_BY_SCENE[sceneId];
  const distractorPool = WORDS_BY_SCENE[sceneId];

  const [stage, setStage] = useState<'pick' | 'play' | 'done'>('pick');
  const [selectedMode, setSelectedMode] = useState<QuizQuestionType>('mixed');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [correctIds, setCorrectIds] = useState<string[]>([]);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const startQuiz = (mode: QuizQuestionType) => {
    const qs = buildQuestions(scenePool, distractorPool, mode, uiLang);
    setSelectedMode(mode);
    setQuestions(qs);
    setIndex(0);
    setChosenId(null);
    setCorrectIds([]);
    setMistakeIds([]);
    setStreak(0);
    setStage('play');

    if (qs[0]?.mode === 'audio-to-anim') {
      speakText(qs[0].target.word, accent);
    }
  };

  const currentQ = questions[index];

  const handleAnswer = (optionId: string) => {
    if (!currentQ || chosenId !== null) return;
    setChosenId(optionId);
    const isRight = optionId === currentQ.target.id;

    if (isRight) {
      setCorrectIds((prev) => [...prev, currentQ.target.id]);
      setStreak((s) => s + 1);
    } else {
      setMistakeIds((prev) => [...prev, currentQ.target.id]);
      setStreak(0);
    }

    speakText(currentQ.target.word, accent);
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      const nextIdx = index + 1;
      setIndex(nextIdx);
      setChosenId(null);
      if (questions[nextIdx]?.mode === 'audio-to-anim') {
        speakText(questions[nextIdx].target.word, accent);
      }
    } else {
      const scorePct = Math.round((correctIds.length / questions.length) * 100);
      onRecordResult(customWords ? null : sceneId, scorePct, correctIds, mistakeIds);
      setStage('done');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2825]/45 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#EDE8DE] bg-[#FDFBF7] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EFE6] text-[#575049] transition hover:bg-[#E5DEC9]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Stage 1: Mode Picker */}
        {stage === 'pick' && (
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-extrabold"
              style={{ backgroundColor: scene.softBgHex, color: scene.badgeTextHex }}
            >
              {customTitle ??
                (uiLang === 'zh' ? `${scene.titleEn} · ${scene.titleCn}` : scene.titleEn)}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#2C2825]">
              {t.quizModeTitle}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#6B635B]">
              {t.quizModeSubtitle(Math.min(8, scenePool.length))}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  id: 'mixed' as QuizQuestionType,
                  title: t.quizMixedTitle,
                  desc: t.quizMixedDesc,
                },
                {
                  id: 'anim-to-word' as QuizQuestionType,
                  title: t.quizAnimTitle,
                  desc: t.quizAnimDesc,
                },
                {
                  id: 'audio-to-anim' as QuizQuestionType,
                  title: t.quizAudioTitle,
                  desc: t.quizAudioDesc,
                },
                {
                  id: 'context-to-anim' as QuizQuestionType,
                  title: t.quizContextTitle,
                  desc: t.quizContextDesc,
                },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => startQuiz(item.id)}
                  className="ew-card ew-card-hover rounded-2xl p-4 text-left"
                >
                  <div className="font-display text-base font-bold text-[#2C2825]">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#6B635B]">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stage 2: Playing */}
        {stage === 'play' && currentQ && (
          <div>
            {/* Progress & Streak */}
            <div className="flex items-center justify-between gap-3 pr-10">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#6B635B]">
                <span>{t.quizQuestionCounter(index + 1, questions.length)}</span>
                {streak >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-[#F27D42]">
                    <Sparkles className="h-3 w-3" />
                    {t.quizStreak(streak)}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EDE8DE]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${((index + (chosenId ? 1 : 0)) / questions.length) * 100}%`,
                  backgroundColor: scene.accentHex,
                }}
              />
            </div>

            {/* Question Prompt */}
            <div className="mt-5 text-center">
              {currentQ.mode === 'anim-to-word' && (
                <>
                  <p className="text-sm font-bold text-[#6B635B]">{currentQ.promptText}</p>
                  <div
                    className="mx-auto mt-3 flex h-40 w-52 items-center justify-center rounded-3xl border-2"
                    style={{ backgroundColor: scene.softBgHex, borderColor: scene.borderHex }}
                  >
                    <div className="h-36 w-44">
                      <WordAnimation
                        sceneId={currentQ.target.sceneId}
                        wordId={currentQ.target.id}
                        speed={1}
                      />
                    </div>
                  </div>
                </>
              )}

              {currentQ.mode === 'audio-to-anim' && (
                <div className="rounded-3xl border border-[#EDE8DE] bg-white p-5">
                  <p className="text-sm font-bold text-[#6B635B]">{currentQ.promptText}</p>
                  <button
                    onClick={() => speakText(currentQ.target.word, accent)}
                    className="mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-base font-bold text-white shadow-sm transition hover:brightness-105 active:scale-95"
                    style={{ backgroundColor: scene.accentHex }}
                  >
                    <Volume2 className="h-5 w-5" />
                    {t.quizReplayAudio}
                  </button>
                </div>
              )}

              {currentQ.mode === 'context-to-anim' && (
                <div className="rounded-3xl border border-[#EDE8DE] bg-white p-5">
                  <div className="text-xs font-extrabold text-[#857C73]">
                    {t.quizPromptContext}
                  </div>
                  <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#2C2825]">
                    {currentQ.promptText}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#857C73]">
                    {t.quizContextHint}
                    {uiLang === 'zh'
                      ? currentQ.target.exampleCn
                      : currentQ.target.meaningEn}
                  </p>
                </div>
              )}
            </div>

            {/* Answer Options */}
            {currentQ.mode === 'anim-to-word' ? (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {currentQ.options.map((opt) => {
                  const isChosen = chosenId === opt.id;
                  const isTarget = opt.id === currentQ.target.id;
                  let cardCls =
                    'border-[#EDE8DE] bg-white hover:border-[#2C2825] text-[#2C2825]';
                  if (chosenId !== null) {
                    if (isTarget) {
                      cardCls = 'border-[#34B37E] bg-[#EBF9F2] text-[#1F7A54]';
                    } else if (isChosen) {
                      cardCls = 'border-[#EF4444] bg-[#FEF2F2] text-[#B91C1C]';
                    } else {
                      cardCls = 'border-[#EDE8DE] bg-white opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      disabled={chosenId !== null}
                      onClick={() => handleAnswer(opt.id)}
                      className={`rounded-2xl border-2 p-4 text-center transition ${cardCls}`}
                    >
                      <div className="font-display text-xl font-bold">{opt.word}</div>
                      {chosenId !== null && (
                        <div className="mt-1 text-xs font-bold">
                          {uiLang === 'zh' ? opt.meaningCn : opt.meaningEn}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {currentQ.options.map((opt) => {
                  const isChosen = chosenId === opt.id;
                  const isTarget = opt.id === currentQ.target.id;
                  let borderStyle = 'border-[#EDE8DE] bg-white hover:border-[#2C2825]';
                  if (chosenId !== null) {
                    if (isTarget) {
                      borderStyle = 'border-[#34B37E] bg-[#EBF9F2]';
                    } else if (isChosen) {
                      borderStyle = 'border-[#EF4444] bg-[#FEF2F2]';
                    } else {
                      borderStyle = 'border-[#EDE8DE] bg-white opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      disabled={chosenId !== null}
                      onClick={() => handleAnswer(opt.id)}
                      className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3 transition ${borderStyle}`}
                    >
                      <div className="h-24 w-32">
                        <WordAnimation sceneId={opt.sceneId} wordId={opt.id} speed={1} />
                      </div>
                      {chosenId !== null && (
                        <div className="mt-1 text-xs font-extrabold text-[#2C2825]">
                          {opt.word} · {uiLang === 'zh' ? opt.meaningCn : opt.meaningEn}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Feedback Banner */}
            {chosenId !== null && (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#EDE8DE] bg-white p-4">
                <div className="flex items-start gap-2.5">
                  {chosenId === currentQ.target.id ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#34B37E] mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-[#EF4444] mt-0.5" />
                  )}
                  <div>
                    <div className="text-sm font-extrabold text-[#2C2825]">
                      {chosenId === currentQ.target.id
                        ? t.quizCorrectMsg
                        : t.quizWrongMsg(
                            currentQ.target.word,
                            uiLang === 'zh'
                              ? currentQ.target.meaningCn
                              : currentQ.target.meaningEn
                          )}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B635B]">
                      {tNuance(currentQ.target, uiLang)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="shrink-0 rounded-full px-5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:brightness-105"
                  style={{ backgroundColor: scene.accentHex }}
                >
                  {index + 1 < questions.length ? t.quizNext : t.quizSeeResults}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Stage 3: Done */}
        {stage === 'done' && (
          <div className="py-3 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF7DF] text-[#E59A28]">
              <Award className="h-9 w-9" />
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#2C2825]">
              {t.quizDoneTitle(correctIds.length, questions.length)}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#6B635B]">
              {t.quizDoneSummary(
                Math.round((correctIds.length / questions.length) * 100),
                mistakeIds.length
              )}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => startQuiz(selectedMode)}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:brightness-105"
                style={{ backgroundColor: scene.accentHex }}
              >
                <RotateCcw className="h-4 w-4" />
                {t.quizRetry}
              </button>
              <button
                onClick={onClose}
                className="rounded-full border border-[#E5DEC9] bg-white px-5 py-2.5 text-sm font-bold text-[#2C2825] hover:bg-[#FAF8F3]"
              >
                {t.quizBackScene}
              </button>
            </div>

            <div className="mt-6 border-t border-[#F0EAE0] pt-4">
              <button
                onClick={() => {
                  onClose();
                  onOpenSupport();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9F4A17] hover:underline"
              >
                <Coffee className="h-3.5 w-3.5" />
                {t.quizCoffeePrompt}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
