import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Play,
  Scale,
  SlidersHorizontal,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { getSceneMeta, WORDS_BY_SCENE } from '../data';
import {
  AccentType,
  ActiveSceneId,
  PlayMode,
  SpeedOption,
  UiLang,
  UserProgress,
  UserSettings,
  WordItem,
} from '../types/vocab';
import { WordCard } from './WordCard';
import { UI_TEXT } from '../i18n/ui';
import { SCENE_EN, tTag } from '../i18n/enContent';

interface SceneViewProps {
  sceneId: ActiveSceneId;
  settings: UserSettings;
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onBack: () => void;
  onOpenWordDetail: (word: WordItem) => void;
  onOpenCompare: (wordIds: string[]) => void;
  onOpenQuiz: () => void;
}

export const SceneView: React.FC<SceneViewProps> = ({
  sceneId,
  settings,
  progress,
  onUpdateSettings,
  onBack,
  onOpenWordDetail,
  onOpenCompare,
  onOpenQuiz,
}) => {
  const uiLang: UiLang = settings.uiLang;
  const t = UI_TEXT[uiLang];
  const scene = getSceneMeta(sceneId)!;
  const sceneEn = SCENE_EN[sceneId];
  const allWords = WORDS_BY_SCENE[sceneId];

  const [sortBySpectrum, setSortBySpectrum] = useState(true);
  const [selectedTag, setSelectedTag] = useState<string>('全部');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const visibleWords = useMemo(() => {
    const filtered =
      selectedTag === '全部'
        ? allWords
        : allWords.filter((w) => w.tags.includes(selectedTag));

    if (!sortBySpectrum) return filtered;
    return [...filtered].sort((a, b) => a.spectrumScore - b.spectrumScore);
  }, [allWords, selectedTag, sortBySpectrum]);

  const learnedInScene = allWords.filter((w) =>
    progress.learnedWordIds.includes(w.id)
  ).length;

  const toggleCompare = (wordId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(wordId)) return prev.filter((id) => id !== wordId);
      if (prev.length >= 3) {
        return [...prev.slice(1), wordId];
      }
      return [...prev, wordId];
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7 pb-28">
      {/* Top Scene Banner */}
      <div
        className="rounded-3xl border-2 p-5 sm:p-6"
        style={{ backgroundColor: scene.softBgHex, borderColor: scene.borderHex }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#2C2825] shadow-2xs transition hover:-translate-x-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.backToScenes}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#575049]">
              {t.masteredRatio(learnedInScene, allWords.length)}
            </span>
            <button
              onClick={onOpenQuiz}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
              style={{ backgroundColor: scene.accentHex }}
            >
              <Target className="h-4 w-4" />
              {t.oneMinQuiz}
            </button>
          </div>
        </div>

        <div className="mt-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C2825]">
            {scene.titleEn}
            {uiLang === 'zh' && (
              <span className="text-lg sm:text-2xl font-bold text-[#575049]">
                {' '}
                · {scene.titleCn}
              </span>
            )}
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#575049]">
            {uiLang === 'zh' ? scene.descriptionCn : sceneEn.descriptionEn}
          </p>
        </div>

        {/* Curated Compare Presets */}
        {scene.comparePresets.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#575049]">
              <Scale className="h-3.5 w-3.5" />
              {t.presetCompareLabel}
            </span>
            {scene.comparePresets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => onOpenCompare(preset.wordIds)}
                className="rounded-full border border-white/80 bg-white/90 px-3 py-1 font-display text-xs font-bold text-[#2C2825] shadow-2xs transition hover:bg-white hover:shadow-xs"
              >
                {preset.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Toolbar: Spectrum, Tags, Speed, PlayMode, Hide Meaning */}
      <div className="mt-5 flex flex-col gap-3 rounded-3xl border border-[#EDE8DE] bg-white p-3.5 sm:p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Tag filter pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['全部', ...scene.tags].map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'text-white shadow-2xs'
                      : 'bg-[#F5F1E8] text-[#6B635B] hover:bg-[#EAE3D5] hover:text-[#2C2825]'
                  }`}
                  style={active ? { backgroundColor: scene.accentHex } : undefined}
                >
                  {tTag(tag, uiLang)}
                </button>
              );
            })}
          </div>

          {/* Learning Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSortBySpectrum((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition border ${
                sortBySpectrum
                  ? 'border-[#2C2825] bg-[#2C2825] text-white'
                  : 'border-[#E5DEC9] bg-[#FAF8F3] text-[#575049] hover:bg-[#F2EDE3]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.spectrumSort}
            </button>

            <div
              className="flex items-center rounded-full border border-[#E5DEC9] bg-[#FAF8F3] p-0.5 text-xs font-bold"
              title={t.speedTitle}
            >
              {([0.5, 1, 1.5] as SpeedOption[]).map((spd) => (
                <button
                  key={spd}
                  onClick={() => onUpdateSettings({ speed: spd })}
                  className={`rounded-full px-2.5 py-1 transition ${
                    settings.speed === spd
                      ? 'bg-white text-[#2C2825] shadow-2xs'
                      : 'text-[#857C73] hover:text-[#2C2825]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <button
              onClick={() =>
                onUpdateSettings({
                  playMode: (settings.playMode === 'all' ? 'hover' : 'all') as PlayMode,
                })
              }
              className="inline-flex items-center gap-1 rounded-full border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#575049] transition hover:bg-[#F2EDE3]"
              title={t.playModeTitle}
            >
              <Play className="h-3.5 w-3.5" />
              {settings.playMode === 'all' ? t.playAll : t.playHover}
            </button>

            <button
              onClick={() => onUpdateSettings({ hideChinese: !settings.hideChinese })}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                settings.hideChinese
                  ? 'border-[#F27D42] bg-[#FFF2EB] text-[#B84B14]'
                  : 'border-[#E5DEC9] bg-[#FAF8F3] text-[#575049] hover:bg-[#F2EDE3]'
              }`}
            >
              {settings.hideChinese ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  {t.hideMeaningOn}
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  {t.hideMeaningOff}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Visual Spectrum Legend Bar */}
        {sortBySpectrum && (
          <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F3] px-3.5 py-2 text-xs font-bold text-[#6B635B]">
            <span className="inline-flex items-center gap-1 shrink-0 text-[#2C2825]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {uiLang === 'zh' ? scene.spectrumLabel : sceneEn.spectrumLabelEn}:
            </span>
            <span className="shrink-0">
              {uiLang === 'zh' ? scene.spectrumLowLabel : sceneEn.spectrumLowLabelEn}
            </span>
            <div
              className="h-2 flex-1 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${scene.softBgHex} 0%, ${scene.accentHex} 100%)`,
              }}
            />
            <span className="shrink-0 text-[#2C2825]">
              {uiLang === 'zh' ? scene.spectrumHighLabel : sceneEn.spectrumHighLabelEn}
            </span>
          </div>
        )}
      </div>

      {/* Words Matrix */}
      <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {visibleWords.map((word) => (
          <WordCard
            key={word.id}
            word={word}
            uiLang={uiLang}
            accentHex={scene.accentHex}
            softBgHex={scene.softBgHex}
            accent={settings.accent as AccentType}
            speed={settings.speed}
            playMode={settings.playMode}
            hideChinese={settings.hideChinese}
            isLearned={progress.learnedWordIds.includes(word.id)}
            isSelectedForCompare={compareIds.includes(word.id)}
            onOpenDetail={onOpenWordDetail}
            onToggleCompare={toggleCompare}
          />
        ))}
      </div>

      {/* Sticky Compare Dock */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-full border-2 border-[#2C2825] bg-white px-4 py-2.5 shadow-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-extrabold text-[#6B635B] mr-1">
                {t.compareDockLabel(compareIds.length)}
              </span>
              {compareIds.map((id) => {
                const w = allWords.find((item) => item.id === id);
                if (!w) return null;
                return (
                  <button
                    key={id}
                    onClick={() => toggleCompare(id)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F5F1E8] px-2.5 py-0.5 font-display text-xs font-bold text-[#2C2825] hover:bg-[#EAE3D5]"
                  >
                    {w.word}
                    <X className="h-3 w-3 text-[#857C73]" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setCompareIds([])}
                className="text-xs font-bold text-[#857C73] hover:text-[#2C2825]"
              >
                {t.clearBtn}
              </button>
              <button
                disabled={compareIds.length < 2}
                onClick={() => onOpenCompare(compareIds)}
                className="rounded-full px-4 py-1.5 text-xs font-extrabold text-white transition disabled:cursor-not-allowed disabled:opacity-45"
                style={{ backgroundColor: scene.accentHex }}
              >
                {compareIds.length < 2 ? t.pickOneMore : t.startCompare}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
