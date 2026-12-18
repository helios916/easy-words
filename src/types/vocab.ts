export type ActiveSceneId =
  | 'walking'
  | 'hands'
  | 'looking'
  | 'prepositions'
  | 'expressions'
  | 'weather'
  | 'eating'
  | 'speaking'
  | 'postures'
  | 'physics'
  | 'cooking'
  | 'sauces'
  | 'prep'
  | 'textures'
  | 'coffee'
  | 'cleaning'
  | 'clothes'
  | 'haircuts'
  | 'health'
  | 'driving'
  | 'gestures'
  | 'diy';

export type SceneId = ActiveSceneId;
export type SceneCategory = 'core' | 'food' | 'home' | 'life';

export type UiLang = 'zh' | 'en';
export type AccentType = 'en-US' | 'en-GB';
export type SpeedOption = 0.5 | 1 | 1.5;
export type PlayMode = 'all' | 'hover';

export interface WordDimension {
  label: string;
  value: number; // 1 to 100
}

export interface WordItem {
  id: string;
  sceneId: ActiveSceneId;
  word: string;
  phonetic: string;
  pos: string;
  meaningCn: string;
  meaningEn: string;
  nuanceTipCn: string;
  nuanceTipEn?: string;
  spectrumScore: number; // 1 to 100 for semantic spectrum sorting
  tags: string[];
  dimensions: [WordDimension, WordDimension, WordDimension];
  collocations: string[];
  exampleEn: string;
  exampleCn: string;
  theaterGroupId: string;
}

export interface MinimalPairOption {
  wordId: string;
  conjugated: string;
  feelingCn: string;
  feelingEn?: string;
  fullSentence: string;
}

export interface MinimalPairGroup {
  id: string;
  titleCn: string;
  titleEn?: string;
  before: string;
  after: string;
  options: MinimalPairOption[];
}

export interface ComparePreset {
  label: string;
  wordIds: string[];
}

export interface SceneMeta {
  id: SceneId;
  category?: SceneCategory;
  status: 'active' | 'coming-soon';
  titleEn: string;
  titleCn: string;
  descriptionCn: string;
  wordCount: number;
  accentHex: string;
  softBgHex: string;
  badgeTextHex: string;
  borderHex: string;
  spectrumLabel: string;
  spectrumLowLabel: string;
  spectrumHighLabel: string;
  tags: string[];
  previewWords: string[];
  comparePresets: ComparePreset[];
}

export type QuizQuestionType = 'mixed' | 'anim-to-word' | 'audio-to-anim' | 'context-to-anim';

export interface UserSettings {
  uiLang: UiLang;
  accent: AccentType;
  speed: SpeedOption;
  playMode: PlayMode;
  hideChinese: boolean;
}

export interface UserProgress {
  learnedWordIds: string[];
  mistakeWordIds: string[];
  sceneBestScores: Partial<Record<ActiveSceneId, number>>;
}
