import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { Link2, Maximize, Minimize2, MonitorPlay, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageProvider';
import { htmlLang } from '../i18n/translations';
import { localizePath } from '../i18n/localePath';
import { SITE_ORIGIN } from '../seo/siteMeta';
import { SectionHeading } from './SectionHeading';
import {
  PORTRAIT_MEDIA,
  SHOWCASE_FILMS,
  SHOWCASE_HASH,
  absoluteAsset,
  filmFromHash,
  isoDuration,
  nextReadyFilm,
  preferHd,
  showcaseFilmHash,
  showcaseSrc,
  videoLanguage,
  type ShowcaseFilm,
  type VideoQuality,
} from '../content/showcaseFilms';
import './VideoShowcase.css';

const VOLUME_KEY = 'ixc-showcase-volume-v2';
const UP_NEXT_SEC = 5;
const UP_NEXT_RING = 97.4;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function bufferBackground(buffered: TimeRanges, duration: number): string {
  const base = 'rgba(255,255,255,0.22)';
  if (!duration || duration <= 0) return base;
  const stops: string[] = [];
  let cursor = 0;
  try {
    for (let i = 0; i < buffered.length; i += 1) {
      const start = Math.max(0, Math.min(100, (buffered.start(i) / duration) * 100));
      const end = Math.max(start, Math.min(100, (buffered.end(i) / duration) * 100));
      if (start > cursor + 0.2) {
        stops.push(`${base} ${cursor}%`, `${base} ${start}%`);
      }
      stops.push(`rgba(255,255,255,0.48) ${start}%`, `rgba(255,255,255,0.48) ${end}%`);
      cursor = end;
    }
  } catch {
    return base;
  }
  if (cursor < 100) stops.push(`${base} ${cursor}%`, `${base} 100%`);
  return stops.length ? `linear-gradient(90deg, ${stops.join(', ')})` : base;
}

function readPortrait(): boolean {
  return window.matchMedia(PORTRAIT_MEDIA).matches;
}

function applyStoredVolume(el: HTMLVideoElement) {
  try {
    const raw = sessionStorage.getItem(VOLUME_KEY);
    if (raw == null) return;
    const value = Number(raw);
    if (!Number.isFinite(value)) return;
    const volume = Math.min(1, Math.max(0, value));
    el.volume = volume;
    el.muted = volume === 0;
  } catch {
    /* Private mode can block storage. The default volume still plays. */
  }
}

type IOSVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function VideoShowcase() {
  const { language, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<ShowcaseFilm['id']>(SHOWCASE_FILMS[0].id);
  const film = SHOWCASE_FILMS.find((item) => item.id === activeId) ?? SHOWCASE_FILMS[0];
  const copy = t.showcase.films[film.id];
  const vlang = videoLanguage(language);
  const wide = film.wide?.[vlang] ?? null;
  const tall = film.tall?.[vlang] ?? null;

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [portrait, setPortrait] = useState(false);
  const [quality, setQuality] = useState<VideoQuality>('hd');
  const [started, setStarted] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [paused, setPaused] = useState(true);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(film.durationSec);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [bufferBg, setBufferBg] = useState('rgba(255,255,255,0.22)');
  const [upNext, setUpNext] = useState<ShowcaseFilm | null>(null);
  const [upNextLeft, setUpNextLeft] = useState(UP_NEXT_SEC);

  const frameRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const loadToken = useRef(0);
  const hasStarted = useRef(false);
  const qualityChosen = useRef(false);
  const userLocked = useRef(false);
  const dragging = useRef(false);
  const hideTimer = useRef(0);
  const stallTimer = useRef(0);
  const seenFilm = useRef(film.id);
  const filmRef = useRef(film);
  const languageRef = useRef(language);
  const qualityRef = useRef(quality);
  const titleRef = useRef(copy.title);
  filmRef.current = film;
  languageRef.current = language;
  qualityRef.current = quality;
  titleRef.current = copy.title;

  const playable = film.status === 'ready' && film.wide != null && film.tall != null;
  const src = playable ? showcaseSrc(film, language, portrait, quality) : '';

  const revealChrome = () => {
    setChrome(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      const el = videoRef.current;
      if (el && !el.paused && !el.ended) setChrome(false);
    }, 2400);
  };

  const ensureVideo = (): HTMLVideoElement => {
    if (videoRef.current) return videoRef.current;
    const el = document.createElement('video');
    el.className = 'showcase-video';
    el.controls = false;
    el.preload = 'auto';
    el.playsInline = true;
    el.setAttribute('playsinline', '');
    el.setAttribute('webkit-playsinline', 'true');
    el.setAttribute('aria-label', titleRef.current);
    applyStoredVolume(el);
    setVolume(el.volume);
    setMuted(el.muted || el.volume === 0);
    el.addEventListener('play', () => {
      setPaused(false);
      setFailed(false);
    });
    el.addEventListener('playing', () => {
      setPaused(false);
      setWaiting(false);
      setShowVideo(true);
      window.clearTimeout(stallTimer.current);
    });
    el.addEventListener('pause', () => setPaused(true));
    el.addEventListener('ended', () => {
      setPaused(true);
      setChrome(true);
      const next = nextReadyFilm(filmRef.current.id);
      if (!next) return;
      setUpNext(next);
      setUpNextLeft(UP_NEXT_SEC);
    });
    el.addEventListener('waiting', () => {
      setWaiting(true);
      window.clearTimeout(stallTimer.current);
      stallTimer.current = window.setTimeout(() => {
        const media = videoRef.current;
        if (!media || media.paused || media.readyState >= 3) return;
        if (userLocked.current || qualityRef.current !== 'hd') return;
        qualityChosen.current = true;
        setQuality('sd');
      }, 2800);
    });
    el.addEventListener('canplay', () => setWaiting(false));
    el.addEventListener('timeupdate', () => {
      if (dragging.current || !videoRef.current) return;
      setCurrent(videoRef.current.currentTime);
    });
    el.addEventListener('progress', () => {
      const media = videoRef.current;
      if (!media) return;
      const length = Number.isFinite(media.duration) ? media.duration : filmRef.current.durationSec;
      setBufferBg(bufferBackground(media.buffered, length));
    });
    el.addEventListener('loadedmetadata', () => {
      const media = videoRef.current;
      if (media && Number.isFinite(media.duration)) setDuration(media.duration);
    });
    el.addEventListener('error', () => {
      const media = videoRef.current;
      if (!media?.error || media.error.code === 1) return;
      if (qualityRef.current === 'hd') {
        qualityChosen.current = true;
        setQuality('sd');
        return;
      }
      setFailed(true);
      setPaused(true);
      setWaiting(false);
    });
    el.addEventListener('volumechange', () => {
      const media = videoRef.current;
      if (!media) return;
      const silent = media.muted || media.volume === 0;
      setMuted(silent);
      setVolume(media.volume);
      try {
        sessionStorage.setItem(VOLUME_KEY, String(silent ? 0 : media.volume));
      } catch {
        /* Ignore storage failures. */
      }
    });
    slotRef.current?.appendChild(el);
    videoRef.current = el;
    return el;
  };

  const tryPlay = (el: HTMLVideoElement) => {
    void el.play().catch(() => setPaused(true));
  };

  const loadSrc = (el: HTMLVideoElement, next: string, time: number, resume: boolean) => {
    if (el.getAttribute('data-src') === next) {
      if (resume && el.paused) {
        if (el.ended) el.currentTime = 0;
        tryPlay(el);
      }
      return;
    }
    const token = ++loadToken.current;
    window.clearTimeout(stallTimer.current);
    setFailed(false);
    setShowVideo(false);
    el.setAttribute('data-src', next);
    el.src = next;
    const onReady = () => {
      if (token !== loadToken.current) return;
      const nextTime = Math.min(time, Math.max(0, (Number.isFinite(el.duration) ? el.duration : time) - 0.25));
      const shouldSeek = time > 0.2 && Number.isFinite(el.duration) && Math.abs(el.currentTime - nextTime) > 0.35;
      let settled = false;
      const finish = () => {
        if (settled || token !== loadToken.current) return;
        settled = true;
        if (resume) tryPlay(el);
        else {
          setWaiting(false);
          setShowVideo(true);
        }
      };
      if (shouldSeek) {
        el.addEventListener('seeked', finish, { once: true });
        window.setTimeout(finish, 800);
        el.currentTime = nextTime;
        return;
      }
      finish();
    };
    el.addEventListener('loadedmetadata', onReady, { once: true });
    if (resume && time <= 0.2) tryPlay(el);
  };

  const playFromGesture = () => {
    const currentFilm = filmRef.current;
    if (currentFilm.status !== 'ready') return;
    const el = ensureVideo();
    hasStarted.current = true;
    setStarted(true);
    revealChrome();
    const chosen = userLocked.current || qualityChosen.current
      ? qualityRef.current
      : (preferHd() ? 'hd' : 'sd');
    if (!qualityChosen.current) {
      qualityChosen.current = true;
      if (chosen !== qualityRef.current) setQuality(chosen);
    }
    const next = showcaseSrc(filmRef.current, languageRef.current, readPortrait(), chosen);
    const time = el.ended ? 0 : el.currentTime;
    loadSrc(el, next, time, true);
  };

  const cancelUpNext = () => {
    setUpNext(null);
    setUpNextLeft(UP_NEXT_SEC);
  };

  const playUpNext = (item: ShowcaseFilm) => {
    cancelUpNext();
    writeFilmHash(item);
    openFilm(item);
  };
  const playUpNextRef = useRef(playUpNext);
  playUpNextRef.current = playUpNext;

  const togglePlay = () => {
    if (upNext) cancelUpNext();
    if (!hasStarted.current || paused || videoRef.current?.ended) playFromGesture();
    else videoRef.current?.pause();
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.muted || el.volume === 0) {
      el.muted = false;
      if (el.volume === 0) el.volume = 1;
      return;
    }
    el.muted = true;
  };

  const toggleFullscreen = () => {
    const frame = frameRef.current;
    const video = videoRef.current as IOSVideo | null;
    if (!frame) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }
    if (frame.requestFullscreen) {
      void frame.requestFullscreen().catch(() => video?.webkitEnterFullscreen?.());
    } else {
      video?.webkitEnterFullscreen?.();
    }
  };

  const retry = () => {
    const el = videoRef.current;
    if (el) {
      el.removeAttribute('src');
      el.removeAttribute('data-src');
      el.load();
    }
    setFailed(false);
    playFromGesture();
  };

  useEffect(() => {
    const mq = window.matchMedia(PORTRAIT_MEDIA);
    const apply = () => setPortrait(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    const id = window.setTimeout(() => {
      const url = `${import.meta.env.BASE_URL}showcase-sw.js`;
      void navigator.serviceWorker.register(url).catch(() => {});
    }, 4000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (el) el.setAttribute('aria-label', copy.title);
  }, [copy.title]);

  useEffect(() => {
    if (seenFilm.current === film.id) return;
    seenFilm.current = film.id;
    hasStarted.current = false;
    loadToken.current += 1;
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.removeAttribute('src');
      el.removeAttribute('data-src');
      el.load();
    }
    setStarted(false);
    setShowVideo(false);
    setPaused(true);
    setWaiting(false);
    setFailed(false);
    setCurrent(0);
    setDuration(film.durationSec);
    setBufferBg('rgba(255,255,255,0.22)');
    setUpNext(null);
    setUpNextLeft(UP_NEXT_SEC);
  }, [film.id, film.durationSec]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !hasStarted.current || !src) return;
    const resume = !el.paused && !el.ended;
    loadSrc(el, src, el.currentTime || 0, resume);
  }, [src]);

  useEffect(() => {
    return () => {
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(stallTimer.current);
      const el = videoRef.current;
      if (!el) return;
      el.pause();
      el.removeAttribute('src');
      el.load();
      el.remove();
      videoRef.current = null;
    };
  }, []);

  const filmShareUrl = (item: ShowcaseFilm) => {
    const path = localizePath('/', languageRef.current);
    return `${window.location.origin}${path === '/' ? '/' : path}#${showcaseFilmHash(item)}`;
  };

  const writeFilmHash = (item: ShowcaseFilm | null) => {
    const nextHash = item ? showcaseFilmHash(item) : SHOWCASE_HASH;
    if (location.hash.replace(/^#/, '') === nextHash) return;
    void navigate(
      { pathname: location.pathname, search: location.search, hash: nextHash },
      { replace: item == null },
    );
  };

  const openFilm = (item: ShowcaseFilm) => {
    if (item.status !== 'ready') return;
    if (item.id !== filmRef.current.id) {
      seenFilm.current = item.id;
      hasStarted.current = false;
      loadToken.current += 1;
      const el = videoRef.current;
      if (el) {
        el.pause();
        el.removeAttribute('src');
        el.removeAttribute('data-src');
        el.load();
      }
      setShowVideo(false);
      setFailed(false);
      setCurrent(0);
      setDuration(item.durationSec);
      setBufferBg('rgba(255,255,255,0.22)');
      filmRef.current = item;
      setActiveId(item.id);
    }
    setCopied(false);
    setOpen(true);
    const el = videoRef.current;
    if (el) el.currentTime = 0;
    playFromGesture();
  };

  const closeFilm = () => {
    cancelUpNext();
    videoRef.current?.pause();
    if (document.fullscreenElement) void document.exitFullscreen();
    setOpen(false);
    writeFilmHash(null);
  };

  useEffect(() => {
    if (!upNext || !open) return;
    if (upNextLeft <= 0) {
      playUpNextRef.current(upNext);
      return;
    }
    const timer = window.setTimeout(() => setUpNextLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [upNext, upNextLeft, open]);

  const shareFilm = async () => {
    const url = filmShareUrl(filmRef.current);
    try {
      if (navigator.share) {
        await navigator.share({ title: titleRef.current, url });
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(t.showcase.copyLink, url);
    }
  };

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    frameRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || document.fullscreenElement) return;
      closeFilm();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    const linked = filmFromHash(location.hash);
    if (linked) {
      if (open && filmRef.current.id === linked.id) return;
      openFilm(linked);
      return;
    }
    if (open) {
      videoRef.current?.pause();
      if (document.fullscreenElement) void document.exitFullscreen();
      setOpen(false);
    }
  }, [location.hash]);

  const played = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const embedPath = localizePath('/', language);
  const jsonLd = SHOWCASE_FILMS.flatMap((item) => {
    if (item.status !== 'ready') return [];
    const canonical = item.wide?.[vlang];
    if (!canonical) return [];
    const itemCopy = t.showcase.films[item.id];
    return [JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: itemCopy.title,
      description: itemCopy.description,
      thumbnailUrl: absoluteAsset(canonical.poster),
      uploadDate: item.uploadDate,
      duration: isoDuration(item.durationSec),
      contentUrl: absoluteAsset(canonical.hd),
      embedUrl: `${SITE_ORIGIN}${embedPath === '/' ? '/' : embedPath}#${showcaseFilmHash(item)}`,
      inLanguage: htmlLang[vlang],
      publisher: {
        '@type': 'Organization',
        name: 'IXC Software Distribution Corp.',
        logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/logo.png` },
      },
    }).replace(/</g, '\\u003c')];
  });

  const onFrameClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!playable) return;
    const target = event.target as HTMLElement;
    if (target.closest('[data-controls], button, input, a')) return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse && started && !paused && !chrome) {
      revealChrome();
      return;
    }
    togglePlay();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('input')) return;
    if (event.key === ' ' || event.key === 'k' || event.key === 'K') {
      if (!playable || target.closest('button, a')) return;
      event.preventDefault();
      togglePlay();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const el = videoRef.current;
      if (!el || !hasStarted.current) return;
      const delta = event.key === 'ArrowRight' ? 5 : -5;
      const max = Number.isFinite(el.duration) ? el.duration : duration;
      if (upNext) cancelUpNext();
      el.currentTime = Math.max(0, Math.min(max, el.currentTime + delta));
      setCurrent(el.currentTime);
    } else if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      toggleFullscreen();
    } else if (event.key === 'm' || event.key === 'M') {
      event.preventDefault();
      toggleMute();
    }
  };

  return (
    <section id="showcase" className="showcase-section" aria-labelledby="showcase-title">
      <div className="section container">
      <SectionHeading
        titleId="showcase-title"
        icon={<MonitorPlay size={32} />}
        title={t.showcase.title}
        subtitle={t.showcase.subtitle}
      />

      <ul className="showcase-gallery" aria-label={t.showcase.filmsLabel}>
        {SHOWCASE_FILMS.map((item) => {
          const itemCopy = t.showcase.films[item.id];
          const cardWide = item.wide?.[vlang];
          const cardTall = item.tall?.[vlang];
          const soon = item.status === 'soon';
          return (
            <li
              key={item.id}
              className="showcase-card"
              data-soon={soon ? 'true' : undefined}
              data-holiday={item.holiday ? 'true' : undefined}
            >
              <button
                type="button"
                className="showcase-card-thumb"
                disabled={soon}
                aria-label={soon ? `${itemCopy.title}, ${t.showcase.comingSoon}` : `${t.showcase.play}: ${itemCopy.title}`}
                onClick={() => writeFilmHash(item)}
              >
                {cardWide && cardTall ? (
                  <picture>
                    <source media={PORTRAIT_MEDIA} srcSet={cardTall.poster} type="image/webp" />
                    <img
                      src={cardWide.poster}
                      alt=""
                      width={cardWide.posterWidth}
                      height={cardWide.posterHeight}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                ) : (
                  <span className="showcase-card-placeholder" aria-hidden="true" />
                )}
                {soon ? (
                  <span className="showcase-card-badge">{t.showcase.comingSoon}</span>
                ) : (
                  <>
                    <span className="showcase-card-play" aria-hidden="true">
                      <Play size={22} fill="currentColor" />
                    </span>
                    <span className="showcase-card-time">{formatTime(item.durationSec)}</span>
                  </>
                )}
              </button>
              <div className="showcase-card-copy">
                <h3>{itemCopy.title}</h3>
                <p>{itemCopy.description}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div
        className="showcase-lightbox"
        data-open={open ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeFilm();
        }}
      >
        <div className="showcase-lightbox-body">
        <button type="button" className="showcase-close" aria-label={t.showcase.close} onClick={closeFilm}>
          <X size={20} aria-hidden="true" />
        </button>
        <div
          ref={frameRef}
          className="showcase-frame"
          data-chrome={!upNext && (!started || chrome || paused) ? 'open' : 'closed'}
          data-show-video={showVideo ? 'true' : 'false'}
          data-holiday={film.holiday ? 'true' : undefined}
          tabIndex={0}
          aria-label={copy.title}
          onClick={onFrameClick}
          onKeyDown={onKeyDown}
          onMouseMove={revealChrome}
          onFocus={revealChrome}
        >
          <picture className="showcase-poster">
            {playable && tall && wide ? (
              <>
                <source media={PORTRAIT_MEDIA} srcSet={tall.poster} type="image/webp" />
                <img
                  src={wide.poster}
                  alt={copy.title}
                  width={wide.posterWidth}
                  height={wide.posterHeight}
                  loading="lazy"
                  decoding="async"
                />
              </>
            ) : null}
          </picture>
          <div ref={slotRef} className="showcase-media" />

          {playable && !upNext && !failed && !waiting && (!started || paused) ? (
            <button
              type="button"
              className="showcase-center"
              aria-label={t.showcase.play}
              onClick={(event) => {
                event.stopPropagation();
                togglePlay();
              }}
            >
              <Play size={28} fill="currentColor" className="showcase-play-icon" aria-hidden="true" />
            </button>
          ) : null}

          {playable && !failed && waiting ? (
            <div className="showcase-spinner" role="status" aria-label={t.showcase.buffering} />
          ) : null}

          {playable && failed ? (
            <div className="showcase-error" data-controls>
              <p>{t.showcase.playbackError}</p>
              <button type="button" onClick={retry}>{t.showcase.play}</button>
            </div>
          ) : null}

          {upNext ? (
            <div className="showcase-upnext" data-controls>
              <p className="showcase-upnext-kicker">{t.showcase.nextFilm}</p>
              <div className="showcase-upnext-card">
                <picture>
                  {upNext.tall && upNext.wide ? (
                    <>
                      <source media={PORTRAIT_MEDIA} srcSet={upNext.tall[vlang].poster} type="image/webp" />
                      <img
                        src={upNext.wide[vlang].poster}
                        alt=""
                        width={upNext.wide[vlang].posterWidth}
                        height={upNext.wide[vlang].posterHeight}
                      />
                    </>
                  ) : null}
                </picture>
                <div>
                  <strong>{t.showcase.films[upNext.id].title}</strong>
                  <p>{t.showcase.films[upNext.id].description}</p>
                </div>
              </div>
              <div className="showcase-upnext-actions">
                <button
                  type="button"
                  className="showcase-upnext-play"
                  onClick={() => playUpNext(upNext)}
                >
                  <span className="showcase-upnext-count" aria-live="polite">
                    <svg viewBox="0 0 36 36" aria-hidden="true">
                      <circle className="showcase-upnext-track" cx="18" cy="18" r="15.5" />
                      <circle
                        className="showcase-upnext-value"
                        cx="18"
                        cy="18"
                        r="15.5"
                        style={{ strokeDashoffset: UP_NEXT_RING * (1 - upNextLeft / UP_NEXT_SEC) }}
                      />
                    </svg>
                    <span>{upNextLeft}</span>
                  </span>
                  {t.showcase.playNow}
                </button>
                <button type="button" className="showcase-upnext-cancel" onClick={cancelUpNext}>
                  {t.showcase.cancelNext}
                </button>
              </div>
            </div>
          ) : null}

          {playable && started && !upNext ? (
            <div className="showcase-chrome" data-controls>
              <button
                type="button"
                className="showcase-icon-btn"
                aria-label={paused ? t.showcase.play : t.showcase.pause}
                onClick={togglePlay}
              >
                {paused ? <Play size={18} fill="currentColor" aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
              </button>
              <span className="showcase-time">{formatTime(current)}</span>
              <div className="showcase-seek">
                <div className="showcase-seek-buffer" style={{ background: bufferBg }} />
                <div className="showcase-seek-played" style={{ width: `${played}%` }} />
                <input
                  className="showcase-seek-input"
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={Math.min(current, duration || 0)}
                  aria-label={t.showcase.seek}
                  aria-valuetext={`${formatTime(current)} / ${formatTime(duration)}`}
                  onPointerDown={() => { dragging.current = true; }}
                  onPointerUp={() => { dragging.current = false; }}
                  onChange={(event) => {
                    const time = Number(event.target.value);
                    if (upNext) cancelUpNext();
                    setCurrent(time);
                    const el = videoRef.current;
                    if (el && el.getAttribute('data-src')) el.currentTime = time;
                  }}
                />
              </div>
              <span className="showcase-time showcase-time-total">{formatTime(duration)}</span>
              <div className="showcase-volume">
                <button
                  type="button"
                  className="showcase-icon-btn"
                  aria-label={muted ? t.showcase.unmute : t.showcase.mute}
                  onClick={toggleMute}
                >
                  {muted || volume === 0 ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  aria-label={t.showcase.volume}
                  onChange={(event) => {
                    const el = videoRef.current;
                    if (!el) return;
                    const next = Number(event.target.value);
                    el.volume = next;
                    el.muted = next === 0;
                  }}
                />
              </div>
              <button
                type="button"
                className="showcase-quality"
                aria-label={`${t.showcase.quality}, ${quality === 'hd' ? t.showcase.qualityHd : t.showcase.qualitySd}`}
                onClick={() => {
                  userLocked.current = true;
                  qualityChosen.current = true;
                  setFailed(false);
                  setQuality((currentQuality) => (currentQuality === 'hd' ? 'sd' : 'hd'));
                }}
              >
                {quality === 'hd' ? t.showcase.qualityHd : t.showcase.qualitySd}
              </button>
              <button
                type="button"
                className="showcase-icon-btn"
                aria-label={fullscreen ? t.showcase.exitFullscreen : t.showcase.enterFullscreen}
                onClick={toggleFullscreen}
              >
                {fullscreen ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
              </button>
            </div>
          ) : null}
        </div>

        <div className="showcase-lightbox-bar">
          <strong>{copy.title}</strong>
          <div className="showcase-lightbox-actions">
            <button type="button" className="showcase-share" onClick={() => { void shareFilm(); }}>
              <Link2 size={16} aria-hidden="true" />
              {copied ? t.showcase.linkCopied : t.showcase.copyLink}
            </button>
            <a className="btn btn-primary" href="mailto:sales@ixc.ua">
              {t.showcase.bookDemo}
            </a>
          </div>
        </div>
        </div>
      </div>

      {jsonLd.map((entry) => (
        <script key={entry} type="application/ld+json" dangerouslySetInnerHTML={{ __html: entry }} />
      ))}
      </div>
    </section>
  );
}
