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
  WordItem,
} from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { speakText } from '../utils/speech';

interface QuizModalProps {
  sceneId: ActiveSceneId;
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
  return `（请选出对应动作）${sentence}`;
}

function buildQuestions(
  pool: WordItem[],
  allSceneWords: WordItem[],
  modeChoice: QuizQuestionType
): QuizQuestion[] {
  const selectedTargets = shuffle(pool).slice(0, Math.min(8, pool.length));
  const modes: SingleQuestionMode[] = ['anim-to-word', 'audio-to-anim', 'context-to-anim'];

  return selectedTargets.map((target, idx) => {
    const distractors = shuffle(
      allSceneWords.filter((w) => w.id !== target.id)
    ).slice(0, 3);
    const options = shuffle([target, ...distractors]);

    const qMode: SingleQuestionMode =
      modeChoice === 'mixed' ? modes[idx % modes.length] : modeChoice;

    let promptText = '看下面这个小动画，它对应哪个英文词？';
    if (qMode === 'audio-to-anim') {
      promptText = '听发音，点击下面最符合这个单词含义的动画卡片！';
    } else if (qMode === 'context-to-anim') {
      promptText = maskWordInSentence(target.exampleEn, target.word);
    }

    return { mode: qMode, target, options, promptText };
  });
}

export const QuizModal: React.FC<QuizModalProps> = ({
  sceneId,
  customWords,
  customTitle,
  accent,
  onRecordResult,
  onOpenSupport,
  onClose,
}) => {
  const scene = getSceneMeta(sceneId)!;
  const scenePool = customWords && customWords.length >= 4 ? customWords : WORDS_BY_SCENE[sceneId];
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
    const qs = buildQuestions(scenePool, distractorPool, mode);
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
          aria-label="关闭测验"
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
              {customTitle ?? `${scene.titleEn} · ${scene.titleCn}`}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#2C2825]">
              选择 1 分钟互动测验模式
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#6B635B]">
              共 {Math.min(8, scenePool.length)} 题，答错的词会自动收进你的「易混词本」方便随时复习。
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  id: 'mixed' as QuizQuestionType,
                  title: '🎲 混合大挑战（推荐）',
                  desc: '动画、听音、语境三种题型交替，记得最牢！',
                },
                {
                  id: 'anim-to-word' as QuizQuestionType,
                  title: '🎬 看动画选单词',
                  desc: '只看无字小动画，4 选 1 匹配英语原词。',
                },
                {
                  id: 'audio-to-anim' as QuizQuestionType,
                  title: '🔊 听发音找动画',
                  desc: '锻炼“声音 → 画面”母语直觉，小朋友也超爱！',
                },
                {
                  id: 'context-to-anim' as QuizQuestionType,
                  title: '📝 读例句选动作',
                  desc: '看懂英文句子里的语气，选出最贴切的动画。',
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
                <span>
                  第 {index + 1} / {questions.length} 题
                </span>
                {streak >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-[#F27D42]">
                    <Sparkles className="h-3 w-3" />
                    连对 {streak} 题！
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
                    再听一遍发音
                  </button>
                </div>
              )}

              {currentQ.mode === 'context-to-anim' && (
                <div className="rounded-3xl border border-[#EDE8DE] bg-white p-5">
                  <div className="text-xs font-extrabold text-[#857C73]">
                    哪个小动画最贴合下面这句话？
                  </div>
                  <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#2C2825]">
                    {currentQ.promptText}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#857C73]">
                    中文提示：{currentQ.target.exampleCn}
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
                        <div className="mt-1 text-xs font-bold">{opt.meaningCn}</div>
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
                      {/* Zero spoilers before answering */}
                      {chosenId !== null && (
                        <div className="mt-1 text-xs font-extrabold text-[#2C2825]">
                          {opt.word} · {opt.meaningCn}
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
                        ? '太棒了！完全正确'
                        : `正确答案是：${currentQ.target.word}（${currentQ.target.meaningCn}）`}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B635B]">
                      {currentQ.target.nuanceTipCn}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="shrink-0 rounded-full px-5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:brightness-105"
                  style={{ backgroundColor: scene.accentHex }}
                >
                  {index + 1 < questions.length ? '下一题 →' : '查看成绩'}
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
              测验完成！答对 {correctIds.length} / {questions.length} 题
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#6B635B]">
              正确率 {Math.round((correctIds.length / questions.length) * 100)}%
              {mistakeIds.length > 0
                ? `，有 ${mistakeIds.length} 个易混词已加入「易混词本」`
                : '，你已经完全拿捏这一组词的细微差别啦！'}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => startQuiz(selectedMode)}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:brightness-105"
                style={{ backgroundColor: scene.accentHex }}
              >
                <RotateCcw className="h-4 w-4" />
                再来一局
              </button>
              <button
                onClick={onClose}
                className="rounded-full border border-[#E5DEC9] bg-white px-5 py-2.5 text-sm font-bold text-[#2C2825] hover:bg-[#FAF8F3]"
              >
                返回场景继续逛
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
                喜欢这个免费公益学词工具？请作者喝杯咖啡
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
