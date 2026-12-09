import type { Locale } from '../config';
import { type Dictionary, en } from './en';
import { tr } from './tr';

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];

export type { Dictionary };
