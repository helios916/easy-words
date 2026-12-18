import React, { useEffect, useState } from 'react';
import { ArrowRight, BookMarked, Clock, Sparkles } from 'lucide-react';
import { ALL_ACTIVE_WORDS, SCENES_META } from '../data';
import { ActiveSceneId, SceneMeta, UserProgress } from '../types/vocab';
import { WordAnimation } from '../animations/WordAnimation';

interface HomeViewProps {
  progress: UserProgress;
  onSelectScene: (sceneId: ActiveSceneId) => void;
  onOpenReview: () => void;
}

const ScenePreviewStage: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (scene.status !== 'active' || scene.previewWords.length <= 1) return;
    const timer = window.setInterval(() => {
      setTick((t) => (t + 1) % scene.previewWords.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [scene.previewWords.length, scene.status]);

  if (scene.status !== 'active') {
    return (
      <div
        className="flex h-28 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-3 text-center"
        style={{ backgroundColor: scene.softBgHex, borderColor: scene.borderHex }}
      >
        <div className="flex flex-wrap justify-center gap-1.5">
          {scene.previewWords.map((w) => (
            <span
              key={w}
              className="rounded-full bg-white/90 px-2.5 py-0.5 font-display text-xs font-bold shadow-2xs"
              style={{ color: scene.badgeTextHex }}
            >
              {w}
            </span>
          ))}
        </div>
        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#857C73]">
          <Clock className="h-3 w-3" />
          动画绘制计划中
        </span>
      </div>
    );
  }

  const activePreviewWord = scene.previewWords[tick] ?? scene.previewWords[0];

  return (
    <div
      className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl"
      style={{ backgroundColor: scene.softBgHex }}
    >
      <div className="h-28 w-36">
        <WordAnimation
          sceneId={scene.id as ActiveSceneId}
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
  progress,
  onSelectScene,
  onOpenReview,
}) => {
  const [roadmapNotice, setRoadmapNotice] = useState<string | null>(null);

  const activeScenes = SCENES_META.filter((s) => s.status === 'active');
  const roadmapScenes = SCENES_META.filter((s) => s.status === 'coming-soon');
  const totalActiveWords = ALL_ACTIVE_WORDS.length;
  const learnedCount = progress.learnedWordIds.length;

  const handleComingSoonClick = (scene: SceneMeta) => {
    setRoadmapNotice(`「${scene.titleCn}」将在后续版本上线，目前已规划 ${scene.wordCount} 个高频动作词！`);
    window.setTimeout(() => setRoadmapNotice(null), 3200);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Cheerful Warm Hero */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-[#EDE8DE] bg-gradient-to-br from-[#FFF9F0] via-[#FFFFFF] to-[#F3FAF6] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEAD2] px-3 py-1 text-xs font-extrabold text-[#B84B14]">
              <Sparkles className="h-3.5 w-3.5" />
              成人进阶辨析 × 儿童英语启蒙
            </div>
            <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#2C2825]">
              别再只背干巴巴的中文翻译了，
              <span className="text-[#F27D42]">看小动画</span>分清每个词！
            </h1>
            <p className="mt-2.5 text-sm sm:text-base font-semibold leading-relaxed text-[#6B635B]">
              以生活场景为入口：走进「怎么走」「手部动作」「各种看」与「动态介词」，用小动画、语义光谱、同句替换剧场和 1 分钟测验，把近义词变成一眼就懂的画面感。
            </p>
          </div>

          {/* Lightweight progress card */}
          <div className="flex shrink-0 flex-col gap-2.5 rounded-2xl border border-[#EDE8DE] bg-white/95 p-4 sm:min-w-[230px] shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#857C73]">
              <span>探索进度</span>
              <span className="text-[#34B37E] font-extrabold">
                {learnedCount} / {totalActiveWords} 词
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
            <div className="flex items-center justify-between pt-1 text-xs font-semibold text-[#6B635B]">
              <span>已上线 {activeScenes.length} 个王牌场景</span>
              {progress.mistakeWordIds.length > 0 && (
                <button
                  onClick={onOpenReview}
                  className="inline-flex items-center gap-1 font-bold text-[#F27D42] hover:underline"
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  复习 {progress.mistakeWordIds.length} 词
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Active T1 Scenes */}
      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C2825]">
              精选动画场景 · 立即开逛
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-[#857C73]">
              点击任意场景进入动画词墙，支持倍速慢放、并排对比与小测验
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeScenes.map((scene) => {
            const bestScore = progress.sceneBestScores[scene.id as ActiveSceneId];
            return (
              <button
                key={scene.id}
                onClick={() => onSelectScene(scene.id as ActiveSceneId)}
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
                        {scene.wordCount} 个精选动作词
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#2C2825]">
                        {scene.titleEn}{' '}
                        <span className="text-base font-bold text-[#6B635B]">
                          · {scene.titleCn}
                        </span>
                      </h3>
                    </div>

                    {bestScore !== undefined && (
                      <span className="shrink-0 rounded-full bg-[#FFF7DF] px-2.5 py-1 text-xs font-extrabold text-[#B87408]">
                        最佳 {bestScore}%
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#6B635B]">
                    {scene.descriptionCn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE6] pt-3">
                  <span className="text-xs font-bold text-[#9E958C]">
                    含同句替换剧场 & 对比台
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-white transition group-hover:translate-x-0.5"
                    style={{ backgroundColor: scene.accentHex }}
                  >
                    进入场景
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Roadmap Scenes (T2 / T3) */}
      <section className="mt-10 pb-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#2C2825]">
              更多生活场景版图 · 持续更新中
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#857C73]">
              完整涵盖 10 大日常高频画面词群，欢迎通过顶部「支持项目」为喜欢的场景加速
            </p>
          </div>
          {roadmapNotice && (
            <div className="rounded-full bg-[#2C2825] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
              {roadmapNotice}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roadmapScenes.map((scene) => (
            <button
              key={scene.id}
              onClick={() => handleComingSoonClick(scene)}
              className="ew-card flex flex-col justify-between rounded-3xl p-4 text-left opacity-90 transition hover:opacity-100"
            >
              <div>
                <ScenePreviewStage scene={scene} />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#2C2825]">
                    {scene.titleEn} · {scene.titleCn}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#F5F1E8] px-2 py-0.5 text-[11px] font-bold text-[#857C73]">
                    {scene.wordCount} 词
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#6B635B]">
                  {scene.descriptionCn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
