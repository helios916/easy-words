import React, { useEffect, useState } from 'react';
import { ArrowRight, BookMarked, CheckCircle2, Coffee, Heart, Sparkles } from 'lucide-react';
import { ALL_ACTIVE_WORDS, SCENES_META } from '../data';
import { UPCOMING_SCENES, UpcomingCategory } from '../data/upcomingScenes';
import { ActiveSceneId, SceneMeta, UiLang, UserProgress } from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';
import { UI_TEXT } from '../i18n/ui';
import { SCENE_EN } from '../i18n/enContent';
import { loadUpcomingVotes, saveUpcomingVotes } from '../utils/storage';

interface HomeViewProps {
  uiLang: UiLang;
  progress: UserProgress;
  onSelectScene: (sceneId: ActiveSceneId) => void;
  onOpenReview: () => void;
  onOpenSupport: () => void;
}

const ScenePreviewStage: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (scene.previewWords.length <= 1) return;
    const timer = window.setInterval(() => {
      setTick((t) => (t + 1) % scene.previewWords.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [scene.previewWords.length]);

  const activePreviewWord = scene.previewWords[tick] ?? scene.previewWords[0];

  return (
    <div
      className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl"
      style={{ backgroundColor: scene.softBgHex }}
    >
      <div className="h-28 w-36">
        <WordAnimation
          sceneId={scene.id}
          wordId={activePreviewWord}
          speed={1}
          paused={false}
        />
      </div>
      <span
        className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2.5 py-0.5 font-display text-xs font-bold shadow-xs"
        style={{ color: scene.badgeTextHex }}
      >
        {activePreviewWord}
      </span>
    </div>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({
  uiLang,
  progress,
  onSelectScene,
  onOpenReview,
  onOpenSupport,
}) => {
  const t = UI_TEXT[uiLang];
  const activeScenes = SCENES_META.filter((s) => s.status === 'active');
  const totalActiveWords = ALL_ACTIVE_WORDS.length;
  const learnedCount = progress.learnedWordIds.length;

  const [upcomingCategory, setUpcomingCategory] = useState<'all' | UpcomingCategory>('all');
  const [votedIds, setVotedIds] = useState<string[]>(() => loadUpcomingVotes());

  useEffect(() => {
    saveUpcomingVotes(votedIds);
  }, [votedIds]);

  const toggleVote = (id: string) => {
    setVotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredUpcoming =
    upcomingCategory === 'all'
      ? UPCOMING_SCENES
      : UPCOMING_SCENES.filter((item) => item.category === upcomingCategory);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Cheerful Warm Hero */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-[#EDE8DE] bg-gradient-to-br from-[#FFF9F0] via-[#FFFFFF] to-[#F3FAF6] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEAD2] px-3 py-1 text-xs font-extrabold text-[#B84B14]">
              <Sparkles className="h-3.5 w-3.5" />
              {t.heroBadge}
            </div>
            <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#2C2825]">
              {t.heroTitlePrefix}
              <span className="text-[#F27D42]">{t.heroTitleHighlight}</span>
              {t.heroTitleSuffix}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base font-semibold leading-relaxed text-[#6B635B]">
              {t.heroDesc}
            </p>
          </div>

          {/* Lightweight progress card */}
          <div className="flex shrink-0 flex-col gap-2.5 rounded-2xl border border-[#EDE8DE] bg-white/95 p-4 sm:min-w-[240px] shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#857C73]">
              <span>{t.progressTitle}</span>
              <span className="text-[#34B37E] font-extrabold">
                {learnedCount} / {totalActiveWords} {t.wordsUnit}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F2EDE3]">
              <div
                className="h-full rounded-full bg-[#34B37E] transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((learnedCount / totalActiveWords) * 100))}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-1 text-xs font-semibold text-[#6B635B]">
              <span>{t.activeScenesCount(activeScenes.length)}</span>
              {progress.mistakeWordIds.length > 0 && (
                <button
                  onClick={onOpenReview}
                  className="inline-flex items-center gap-1 font-bold text-[#F27D42] hover:underline shrink-0"
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  {t.reviewCount(progress.mistakeWordIds.length)}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* All 10 Active Scenes */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C2825]">
              {t.homeSectionTitle}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-[#857C73]">
              {t.homeSectionSubtitle}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF9F2] px-3 py-1 text-xs font-extrabold text-[#1F7A54]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.homeAllDoneBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeScenes.map((scene) => {
            const bestScore = progress.sceneBestScores[scene.id];
            const desc =
              uiLang === 'zh' ? scene.descriptionCn : SCENE_EN[scene.id].descriptionEn;

            return (
              <button
                key={scene.id}
                onClick={() => onSelectScene(scene.id)}
                className="ew-card ew-card-hover group flex flex-col justify-between rounded-3xl p-4 sm:p-5 text-left"
              >
                <div>
                  <ScenePreviewStage scene={scene} />

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                        style={{
                          backgroundColor: scene.softBgHex,
                          color: scene.badgeTextHex,
                        }}
                      >
                        {t.sceneWordCountBadge(scene.wordCount)}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#2C2825]">
                        {scene.titleEn}
                        {uiLang === 'zh' && (
                          <span className="text-base font-bold text-[#6B635B]">
                            {' '}
                            · {scene.titleCn}
                          </span>
                        )}
                      </h3>
                    </div>

                    {bestScore !== undefined && (
                      <span className="shrink-0 rounded-full bg-[#FFF7DF] px-2.5 py-1 text-xs font-extrabold text-[#B87408]">
                        {t.bestScoreBadge(bestScore)}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#6B635B]">
                    {desc}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE6] pt-3">
                  <span className="text-xs font-bold text-[#9E958C]">
                    {t.sceneCardFeatureNote}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-white transition group-hover:translate-x-0.5"
                    style={{ backgroundColor: scene.accentHex }}
                  >
                    {t.enterScene}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Practical Life Scenes Showcase */}
      <section className="mt-12 pb-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2EB] px-3 py-0.5 text-[11px] font-extrabold text-[#B84B14]">
              <Sparkles className="h-3 w-3" />
              {t.upcomingBadge}
            </span>
            <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#2C2825]">
              {t.upcomingTitle}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#857C73]">
              {t.upcomingSubtitle}
            </p>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: t.upcomingCatAll(UPCOMING_SCENES.length) },
                { id: 'food', label: t.upcomingCatFood },
                { id: 'home', label: t.upcomingCatHome },
                { id: 'life', label: t.upcomingCatLife },
              ] as const
            ).map((cat) => {
              const active = upcomingCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setUpcomingCategory(cat.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#2C2825] text-white shadow-2xs'
                      : 'border border-[#E5DEC9] bg-white text-[#6B635B] hover:text-[#2C2825]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUpcoming.map((item) => {
            const isVoted = votedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="ew-card flex flex-col justify-between rounded-3xl p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border text-xl"
                        style={{
                          backgroundColor: item.softBgHex,
                          borderColor: item.borderHex,
                        }}
                      >
                        {item.emoji}
                      </span>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#2C2825] leading-snug">
                          {item.titleEn}
                        </h3>
                        {uiLang === 'zh' && (
                          <div className="text-xs font-bold text-[#6B635B]">
                            {item.titleCn}
                          </div>
                        )}
                      </div>
                    </div>

                    <span
                      className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: item.softBgHex,
                        color: item.badgeTextHex,
                      }}
                    >
                      {t.upcomingPlannedBadge(item.wordCount)}
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm font-semibold leading-relaxed text-[#6B635B]">
                    {uiLang === 'zh' ? item.descriptionCn : item.descriptionEn}
                  </p>

                  {/* Preview vocabulary pills */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.previewWords.map((w) => (
                      <span
                        key={w}
                        className="rounded-full bg-[#FAF8F3] border border-[#EDE8DE] px-2.5 py-0.5 font-display text-xs font-bold text-[#575049]"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end border-t border-[#F3EFE6] pt-3">
                  <button
                    type="button"
                    onClick={() => toggleVote(item.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                      isVoted
                        ? 'text-white shadow-2xs'
                        : 'bg-[#F5F1E8] text-[#575049] hover:bg-[#EAE3D5] hover:text-[#2C2825]'
                    }`}
                    style={isVoted ? { backgroundColor: item.accentHex } : undefined}
                  >
                    {isVoted ? t.upcomingVotedBtn : t.upcomingVoteBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Warm Support Acceleration Card */}
        <div className="mt-6 rounded-3xl border-2 border-[#F5D6B8] bg-gradient-to-r from-[#FFF8F0] via-[#FFFFFF] to-[#FFF2EB] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B84B14]">
                  <Heart className="h-3.5 w-3.5 fill-[#F27D42] text-[#F27D42]" />
                  {t.supportTagline}
                </span>
                {votedIds.length > 0 && (
                  <span className="rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-[11px] font-extrabold text-[#B84B14]">
                    {t.upcomingCtaVotedSummary(votedIds.length)}
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[#2C2825]">
                {t.upcomingCtaHeadline}
              </h3>
              <p className="mt-1 text-xs sm:text-sm font-semibold leading-relaxed text-[#6B635B]">
                {t.upcomingCtaDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenSupport}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F27D42] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
            >
              <Coffee className="h-4 w-4" />
              {t.upcomingCtaBtn}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
