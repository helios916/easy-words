import { ActiveSceneId, MinimalPairGroup, SceneMeta, WordItem } from '../types/vocab';
import { SCENES_META } from './scenesMeta';
import { WALKING_THEATERS, WALKING_WORDS } from './walking';
import { HANDS_THEATERS, HANDS_WORDS } from './hands';
import { LOOKING_THEATERS, LOOKING_WORDS } from './looking';
import { PREPOSITIONS_THEATERS, PREPOSITIONS_WORDS } from './prepositions';
import { EXPRESSIONS_THEATERS, EXPRESSIONS_WORDS } from './expressions';
import { WEATHER_THEATERS, WEATHER_WORDS } from './weather';

export { SCENES_META };

export const WORDS_BY_SCENE: Record<ActiveSceneId, WordItem[]> = {
  walking: WALKING_WORDS,
  hands: HANDS_WORDS,
  looking: LOOKING_WORDS,
  prepositions: PREPOSITIONS_WORDS,
  expressions: EXPRESSIONS_WORDS,
  weather: WEATHER_WORDS,
};

export const THEATERS_BY_SCENE: Record<ActiveSceneId, MinimalPairGroup[]> = {
  walking: WALKING_THEATERS,
  hands: HANDS_THEATERS,
  looking: LOOKING_THEATERS,
  prepositions: PREPOSITIONS_THEATERS,
  expressions: EXPRESSIONS_THEATERS,
  weather: WEATHER_THEATERS,
};

export const ALL_ACTIVE_WORDS: WordItem[] = [
  ...WALKING_WORDS,
  ...HANDS_WORDS,
  ...LOOKING_WORDS,
  ...PREPOSITIONS_WORDS,
  ...EXPRESSIONS_WORDS,
  ...WEATHER_WORDS,
];

export const ALL_THEATERS: MinimalPairGroup[] = [
  ...WALKING_THEATERS,
  ...HANDS_THEATERS,
  ...LOOKING_THEATERS,
  ...PREPOSITIONS_THEATERS,
  ...EXPRESSIONS_THEATERS,
  ...WEATHER_THEATERS,
];

export function getWordById(id: string): WordItem | undefined {
  return ALL_ACTIVE_WORDS.find((w) => w.id === id);
}

export function getSceneMeta(id: string): SceneMeta | undefined {
  return SCENES_META.find((s) => s.id === id);
}

export function getTheaterById(id: string): MinimalPairGroup | undefined {
  return ALL_THEATERS.find((t) => t.id === id);
}
