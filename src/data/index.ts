import { ActiveSceneId, MinimalPairGroup, SceneMeta, WordItem } from '../types/vocab';
import { SCENES_META } from './scenesMeta';
import { WALKING_THEATERS, WALKING_WORDS } from './walking';
import { HANDS_THEATERS, HANDS_WORDS } from './hands';
import { LOOKING_THEATERS, LOOKING_WORDS } from './looking';
import { PREPOSITIONS_THEATERS, PREPOSITIONS_WORDS } from './prepositions';
import { EXPRESSIONS_THEATERS, EXPRESSIONS_WORDS } from './expressions';
import { WEATHER_THEATERS, WEATHER_WORDS } from './weather';
import { EATING_THEATERS, EATING_WORDS } from './eating';
import { SPEAKING_THEATERS, SPEAKING_WORDS } from './speaking';
import { POSTURES_THEATERS, POSTURES_WORDS } from './postures';
import { PHYSICS_THEATERS, PHYSICS_WORDS } from './physics';
import { COOKING_THEATERS, COOKING_WORDS } from './cooking';
import { SAUCES_THEATERS, SAUCES_WORDS } from './sauces';
import { PREP_THEATERS, PREP_WORDS } from './prep';
import { TEXTURES_THEATERS, TEXTURES_WORDS } from './textures';
import { COFFEE_THEATERS, COFFEE_WORDS } from './coffee';
import { CLEANING_THEATERS, CLEANING_WORDS } from './cleaning';
import { CLOTHES_THEATERS, CLOTHES_WORDS } from './clothes';
import { HAIRCUTS_THEATERS, HAIRCUTS_WORDS } from './haircuts';
import { HEALTH_THEATERS, HEALTH_WORDS } from './health';
import { DRIVING_THEATERS, DRIVING_WORDS } from './driving';
import { GESTURES_THEATERS, GESTURES_WORDS } from './gestures';
import { DIY_THEATERS, DIY_WORDS } from './diy';

export { SCENES_META };

export const WORDS_BY_SCENE: Record<ActiveSceneId, WordItem[]> = {
  walking: WALKING_WORDS,
  hands: HANDS_WORDS,
  looking: LOOKING_WORDS,
  prepositions: PREPOSITIONS_WORDS,
  expressions: EXPRESSIONS_WORDS,
  weather: WEATHER_WORDS,
  eating: EATING_WORDS,
  speaking: SPEAKING_WORDS,
  postures: POSTURES_WORDS,
  physics: PHYSICS_WORDS,
  cooking: COOKING_WORDS,
  sauces: SAUCES_WORDS,
  prep: PREP_WORDS,
  textures: TEXTURES_WORDS,
  coffee: COFFEE_WORDS,
  cleaning: CLEANING_WORDS,
  clothes: CLOTHES_WORDS,
  haircuts: HAIRCUTS_WORDS,
  health: HEALTH_WORDS,
  driving: DRIVING_WORDS,
  gestures: GESTURES_WORDS,
  diy: DIY_WORDS,
};

export const THEATERS_BY_SCENE: Record<ActiveSceneId, MinimalPairGroup[]> = {
  walking: WALKING_THEATERS,
  hands: HANDS_THEATERS,
  looking: LOOKING_THEATERS,
  prepositions: PREPOSITIONS_THEATERS,
  expressions: EXPRESSIONS_THEATERS,
  weather: WEATHER_THEATERS,
  eating: EATING_THEATERS,
  speaking: SPEAKING_THEATERS,
  postures: POSTURES_THEATERS,
  physics: PHYSICS_THEATERS,
  cooking: COOKING_THEATERS,
  sauces: SAUCES_THEATERS,
  prep: PREP_THEATERS,
  textures: TEXTURES_THEATERS,
  coffee: COFFEE_THEATERS,
  cleaning: CLEANING_THEATERS,
  clothes: CLOTHES_THEATERS,
  haircuts: HAIRCUTS_THEATERS,
  health: HEALTH_THEATERS,
  driving: DRIVING_THEATERS,
  gestures: GESTURES_THEATERS,
  diy: DIY_THEATERS,
};

export const ALL_ACTIVE_WORDS: WordItem[] = [
  ...WALKING_WORDS,
  ...HANDS_WORDS,
  ...LOOKING_WORDS,
  ...PREPOSITIONS_WORDS,
  ...EXPRESSIONS_WORDS,
  ...WEATHER_WORDS,
  ...EATING_WORDS,
  ...SPEAKING_WORDS,
  ...POSTURES_WORDS,
  ...PHYSICS_WORDS,
  ...COOKING_WORDS,
  ...SAUCES_WORDS,
  ...PREP_WORDS,
  ...TEXTURES_WORDS,
  ...COFFEE_WORDS,
  ...CLEANING_WORDS,
  ...CLOTHES_WORDS,
  ...HAIRCUTS_WORDS,
  ...HEALTH_WORDS,
  ...DRIVING_WORDS,
  ...GESTURES_WORDS,
  ...DIY_WORDS,
];

export const ALL_THEATERS: MinimalPairGroup[] = [
  ...WALKING_THEATERS,
  ...HANDS_THEATERS,
  ...LOOKING_THEATERS,
  ...PREPOSITIONS_THEATERS,
  ...EXPRESSIONS_THEATERS,
  ...WEATHER_THEATERS,
  ...EATING_THEATERS,
  ...SPEAKING_THEATERS,
  ...POSTURES_THEATERS,
  ...PHYSICS_THEATERS,
  ...COOKING_THEATERS,
  ...SAUCES_THEATERS,
  ...PREP_THEATERS,
  ...TEXTURES_THEATERS,
  ...COFFEE_THEATERS,
  ...CLEANING_THEATERS,
  ...CLOTHES_THEATERS,
  ...HAIRCUTS_THEATERS,
  ...HEALTH_THEATERS,
  ...DRIVING_THEATERS,
  ...GESTURES_THEATERS,
  ...DIY_THEATERS,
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
