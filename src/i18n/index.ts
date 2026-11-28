import type { LangCode } from '../types/game';
import { LOCALES_PART_1 } from './localesPart1';
import { LOCALES_PART_2 } from './localesPart2';
import type { TranslationBundle } from './types';

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  ...LOCALES_PART_1,
  ...LOCALES_PART_2,
};

export function getTranslation(lang: LangCode): TranslationBundle {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
