import React, { useEffect, useState } from 'react';
import { ALL_ACTIVE_WORDS, SCENES_META } from './data';
import { ActiveSceneId, UserProgress, UserSettings, WordItem } from './types/vocab';
import { loadProgress, loadSettings, saveProgress, saveSettings } from './utils/storage';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SceneView } from './components/SceneView';
import { WordDetailModal } from './components/WordDetailModal';
import { CompareModal } from './components/CompareModal';
import { QuizModal } from './components/QuizModal';
import { ReviewModal } from './components/ReviewModal';
import { SupportModal } from './components/SupportModal';
import { UI_TEXT } from './i18n/ui';

export const App: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  const [activeSceneId, setActiveSceneId] = useState<ActiveSceneId | null>(null);
  const [detailWord, setDetailWord] = useState<WordItem | null>(null);
  const [compareWordIds, setCompareWordIds] = useState<string[] | null>(null);
  const [quizConfig, setQuizConfig] = useState<{
    sceneId: ActiveSceneId;
    customWords?: WordItem[];
    customTitle?: string;
  } | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const t = UI_TEXT[settings.uiLang];

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const updateSettings = (patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const toggleLearned = (wordId: string) => {
    setProgress((prev) => {
      const exists = prev.learnedWordIds.includes(wordId);
      return {
        ...prev,
        learnedWordIds: exists
          ? prev.learnedWordIds.filter((id) => id !== wordId)
          : [...prev.learnedWordIds, wordId],
      };
    });
  };

  const recordQuizResult = (
    sceneId: ActiveSceneId | null,
    scorePct: number,
    learnedIds: string[],
    mistakeIds: string[]
  ) => {
    setProgress((prev) => {
      const nextLearned = Array.from(
        new Set([...prev.learnedWordIds, ...learnedIds])
      );
      const nextMistakes = Array.from(
        new Set([
          ...prev.mistakeWordIds.filter((id) => !learnedIds.includes(id)),
          ...mistakeIds,
        ])
      );
      const nextScores = { ...prev.sceneBestScores };
      if (sceneId) {
        const prevBest = nextScores[sceneId] ?? 0;
        if (scorePct > prevBest) {
          nextScores[sceneId] = scorePct;
        }
      }
      return {
        learnedWordIds: nextLearned,
        mistakeWordIds: nextMistakes,
        sceneBestScores: nextScores,
      };
    });
  };

  const removeMistake = (wordId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeWordIds: prev.mistakeWordIds.filter((id) => id !== wordId),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#2C2825]">
      <Header
        uiLang={settings.uiLang}
        onToggleUiLang={(uiLang) => updateSettings({ uiLang })}
        onGoHome={() => setActiveSceneId(null)}
        accent={settings.accent}
        onToggleAccent={(accent) => updateSettings({ accent })}
        mistakeCount={progress.mistakeWordIds.length}
        onOpenReview={() => setReviewOpen(true)}
        onOpenSupport={() => setSupportOpen(true)}
      />

      <div className="flex-1">
        {activeSceneId === null ? (
          <HomeView
            uiLang={settings.uiLang}
            progress={progress}
            onSelectScene={(id) => {
              setActiveSceneId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenReview={() => setReviewOpen(true)}
            onOpenSupport={() => setSupportOpen(true)}
          />
        ) : (
          <SceneView
            sceneId={activeSceneId}
            settings={settings}
            progress={progress}
            onUpdateSettings={updateSettings}
            onBack={() => {
              setActiveSceneId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenWordDetail={(w) => setDetailWord(w)}
            onOpenCompare={(ids) => setCompareWordIds(ids)}
            onOpenQuiz={() => setQuizConfig({ sceneId: activeSceneId })}
          />
        )}
      </div>

      {/* Gentle Footer */}
      <footer className="border-t border-[#EDE8DE] bg-[#FAF6EE] py-5 text-center text-xs font-semibold text-[#857C73]">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{t.footerSummary(ALL_ACTIVE_WORDS.length, SCENES_META.length)}</span>
          <button
            onClick={() => setSupportOpen(true)}
            className="font-bold text-[#9F4A17] hover:underline"
          >
            {t.footerCoffeeLink}
          </button>
        </div>
      </footer>

      {/* Modals */}
      {detailWord && (
        <WordDetailModal
          word={detailWord}
          uiLang={settings.uiLang}
          accent={settings.accent}
          isLearned={progress.learnedWordIds.includes(detailWord.id)}
          onToggleLearned={toggleLearned}
          onSelectWord={(w) => setDetailWord(w)}
          onClose={() => setDetailWord(null)}
        />
      )}

      {compareWordIds && compareWordIds.length >= 2 && (
        <CompareModal
          wordIds={compareWordIds}
          uiLang={settings.uiLang}
          accent={settings.accent}
          onClose={() => setCompareWordIds(null)}
        />
      )}

      {quizConfig && (
        <QuizModal
          sceneId={quizConfig.sceneId}
          uiLang={settings.uiLang}
          customWords={quizConfig.customWords}
          customTitle={quizConfig.customTitle}
          accent={settings.accent}
          onRecordResult={recordQuizResult}
          onOpenSupport={() => setSupportOpen(true)}
          onClose={() => setQuizConfig(null)}
        />
      )}

      {reviewOpen && (
        <ReviewModal
          mistakeIds={progress.mistakeWordIds}
          uiLang={settings.uiLang}
          accent={settings.accent}
          onRemoveMistake={removeMistake}
          onOpenWordDetail={(w) => setDetailWord(w)}
          onStartMistakeQuiz={(sceneId, words) => {
            setReviewOpen(false);
            setQuizConfig({
              sceneId,
              customWords: words,
              customTitle: t.reviewQuizTitle,
            });
          }}
          onClose={() => setReviewOpen(false)}
        />
      )}

      {supportOpen && (
        <SupportModal uiLang={settings.uiLang} onClose={() => setSupportOpen(false)} />
      )}
    </div>
  );
};

export default App;
