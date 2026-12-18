import { UserProgress, UserSettings } from '../types/vocab';

const SETTINGS_KEY = 'easywords_settings_v1';
const PROGRESS_KEY = 'easywords_progress_v1';
const UPCOMING_VOTES_KEY = 'easywords_upcoming_votes_v1';

export const DEFAULT_SETTINGS: UserSettings = {
  uiLang: 'zh',
  accent: 'en-US',
  speed: 1,
  playMode: 'all',
  hideChinese: false,
};

export const DEFAULT_PROGRESS: UserProgress = {
  learnedWordIds: [],
  mistakeWordIds: [],
  sceneBestScores: {},
};

export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      learnedWordIds: Array.isArray(parsed.learnedWordIds) ? parsed.learnedWordIds : [],
      mistakeWordIds: Array.isArray(parsed.mistakeWordIds) ? parsed.mistakeWordIds : [],
      sceneBestScores:
        parsed.sceneBestScores && typeof parsed.sceneBestScores === 'object'
          ? parsed.sceneBestScores
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

export function loadUpcomingVotes(): string[] {
  try {
    const raw = localStorage.getItem(UPCOMING_VOTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUpcomingVotes(ids: string[]): void {
  try {
    localStorage.setItem(UPCOMING_VOTES_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}
