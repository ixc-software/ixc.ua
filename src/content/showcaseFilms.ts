import type { Language } from '../i18n/translations';
import { SITE_ORIGIN } from '../seo/siteMeta';

/** Matches the phone layout (hamburger) and the portrait rule in VideoShowcase.css. */
export const PORTRAIT_MEDIA = '(max-width: 768px)';

export type VideoLanguage = 'en' | 'ru' | 'zh';
export type VideoQuality = 'hd' | 'sd';

export interface ShowcaseCut {
  hd: string;
  sd: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
}

export interface ShowcaseFilm {
  id: 'trafficDrop' | 'routeTests' | 'callRecording';
  status: 'ready' | 'soon';
  durationSec: number;
  /** Full ISO 8601 datetime with a timezone, e.g. 2026-11-30T00:00:00+02:00. A date alone is rejected by Google. */
  uploadDate: string;
  wide: Record<VideoLanguage, ShowcaseCut> | null;
  tall: Record<VideoLanguage, ShowcaseCut> | null;
}

const ROOT = `${import.meta.env.BASE_URL}media/showcase/traffic-drop/`;

function cut(lang: VideoLanguage, tall: boolean): ShowcaseCut {
  const stem = tall ? `${lang}-9x16` : lang;
  return {
    hd: `${ROOT}${stem}.mp4`,
    sd: `${ROOT}${stem}-sd.mp4`,
    poster: `${ROOT}${stem}.webp`,
    posterWidth: tall ? 720 : 1280,
    posterHeight: tall ? 1280 : 720,
  };
}

function byLang(tall: boolean): Record<VideoLanguage, ShowcaseCut> {
  return { en: cut('en', tall), ru: cut('ru', tall), zh: cut('zh', tall) };
}

/**
 * One entry per film. Files are `{lang}.mp4` (16:9) and `{lang}-9x16.mp4`,
 * plus `-sd` fallbacks and `.webp` posters. Ukrainian uses the English cut.
 */
const soon = {
  status: 'soon' as const,
  durationSec: 0,
  uploadDate: '',
  wide: null,
  tall: null,
};

export const SHOWCASE_FILMS: ShowcaseFilm[] = [
  {
    id: 'trafficDrop',
    status: 'ready',
    durationSec: 73.167,
    uploadDate: '2026-11-30T00:00:00+02:00',
    wide: byLang(false),
    tall: byLang(true),
  },
  { id: 'routeTests', ...soon },
  { id: 'callRecording', ...soon },
];

export function videoLanguage(language: Language): VideoLanguage {
  if (language === 'ru') return 'ru';
  if (language === 'zh') return 'zh';
  return 'en';
}

export function preferHd(): boolean {
  if (typeof navigator === 'undefined') return true;
  const conn = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string; downlink?: number };
  }).connection;
  if (!conn) return true;
  if (conn.saveData) return false;
  if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.effectiveType === '3g') return false;
  if (typeof conn.downlink === 'number' && conn.downlink > 0 && conn.downlink < 2) return false;
  return true;
}

export function showcaseSrc(
  film: ShowcaseFilm,
  language: Language,
  portrait: boolean,
  quality: VideoQuality,
): string {
  const pack = portrait ? film.tall : film.wide;
  if (!pack) return '';
  const item = pack[videoLanguage(language)];
  return quality === 'hd' ? item.hd : item.sd;
}

export function absoluteAsset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export function isoDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  return `PT${Math.floor(total / 60)}M${total % 60}S`;
}
