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
  id: 'ny2027' | 'trafficDrop' | 'routeTests' | 'callRecording';
  /** URL slug used in `#showcase/{slug}`. */
  slug: string;
  status: 'ready' | 'soon';
  durationSec: number;
  /** Full ISO 8601 datetime with a timezone, e.g. 2026-11-30T00:00:00+02:00. A date alone is rejected by Google. */
  uploadDate: string;
  /** NY/Christmas card and player border. Only the holiday film uses this. */
  holiday?: boolean;
  wide: Record<VideoLanguage, ShowcaseCut> | null;
  tall: Record<VideoLanguage, ShowcaseCut> | null;
}

function filmRoot(folder: string): string {
  return `${import.meta.env.BASE_URL}media/showcase/${folder}/`;
}

function cut(root: string, lang: VideoLanguage, tall: boolean): ShowcaseCut {
  const stem = tall ? `${lang}-9x16` : lang;
  return {
    hd: `${root}${stem}.mp4`,
    sd: `${root}${stem}-sd.mp4`,
    poster: `${root}${stem}.webp`,
    posterWidth: tall ? 720 : 1280,
    posterHeight: tall ? 1280 : 720,
  };
}

function byLang(folder: string, tall: boolean): Record<VideoLanguage, ShowcaseCut> {
  const root = filmRoot(folder);
  return { en: cut(root, 'en', tall), ru: cut(root, 'ru', tall), zh: cut(root, 'zh', tall) };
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
    id: 'ny2027',
    slug: 'ny-2027',
    status: 'ready',
    durationSec: 181.28,
    uploadDate: '2026-12-23T00:00:00+02:00',
    holiday: true,
    wide: byLang('ny-2027', false),
    tall: byLang('ny-2027', true),
  },
  {
    id: 'trafficDrop',
    slug: 'traffic-drop',
    status: 'ready',
    durationSec: 73.167,
    uploadDate: '2026-11-30T00:00:00+02:00',
    wide: byLang('traffic-drop', false),
    tall: byLang('traffic-drop', true),
  },
  { id: 'routeTests', slug: 'route-tests', ...soon },
  { id: 'callRecording', slug: 'call-recording', ...soon },
];

export const SHOWCASE_HASH = 'showcase';

export function showcaseFilmHash(film: Pick<ShowcaseFilm, 'slug'>): string {
  return `${SHOWCASE_HASH}/${film.slug}`;
}

export function filmFromHash(hash: string): ShowcaseFilm | null {
  const raw = (hash.startsWith('#') ? hash.slice(1) : hash).replace(/^\/+|\/+$/g, '');
  const [section, slug] = raw.split('/');
  if (section !== SHOWCASE_HASH || !slug) return null;
  return SHOWCASE_FILMS.find((film) => film.slug === slug && film.status === 'ready') ?? null;
}

/** Next ready film after `id`, skipping coming-soon cards. Null at the end of the gallery. */
export function nextReadyFilm(id: ShowcaseFilm['id']): ShowcaseFilm | null {
  const index = SHOWCASE_FILMS.findIndex((film) => film.id === id);
  if (index < 0) return null;
  return SHOWCASE_FILMS.slice(index + 1).find((film) => film.status === 'ready') ?? null;
}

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
