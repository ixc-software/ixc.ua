import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { IxcSipPageCopy } from '../data/ixcSipPageCopy';
import { AppleLogo, WindowsLogo } from './OsLogos';

const SKINS: { id: 'ixc-day' | 'ixc-night' | 'heatwave' | 'lilac-soda'; label: string }[] = [
  { id: 'ixc-day', label: 'IXC Day' },
  { id: 'ixc-night', label: 'IXC Night' },
  { id: 'heatwave', label: 'Heatwave' },
  { id: 'lilac-soda', label: 'Lilac Soda' }
];

const SCREENS = (['windows', 'macos'] as const).flatMap((os) =>
  SKINS.flatMap((skin) =>
    (['dialer', 'contacts'] as const).map((view) => ({
      os,
      skin: skin.id,
      skinLabel: skin.label,
      view,
      src: `/products/ixcsip-ui/${os}-${skin.id}-${view}.webp`
    }))
  )
);

export function IxcSipScreens({ copy }: { copy: IxcSipPageCopy }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('.ixcsip-gallery-card');
    const amount = (card?.offsetWidth ?? 240) + 16;
    track.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <div className="ixcsip-gallery-wrap">
      <p className="ixcsip-gallery-hint">{copy.screensHint}</p>
      <div className="ixcsip-gallery-controls">
        <button type="button" className="ixcsip-gallery-nav" onClick={() => scrollByCard(-1)} aria-label={copy.screensPrev}>
          <ChevronLeft size={20} />
        </button>
        <button type="button" className="ixcsip-gallery-nav" onClick={() => scrollByCard(1)} aria-label={copy.screensNext}>
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="ixcsip-gallery" ref={trackRef} role="region" aria-label={copy.screensAlt} tabIndex={0}>
        {SCREENS.map((screen) => {
          const osLabel = screen.os === 'windows' ? copy.windows : copy.macos;
          const viewLabel = screen.view === 'dialer' ? copy.screensDialer : copy.screensContacts;
          return (
            <figure key={screen.src} className="ixcsip-gallery-card">
              <figcaption>
                {screen.os === 'windows' ? <WindowsLogo size={16} title="" /> : <AppleLogo size={16} title="" />}
                <span>
                  {osLabel} · {screen.skinLabel} · {viewLabel}
                </span>
              </figcaption>
              <img src={screen.src} alt={`${osLabel} ${screen.skinLabel} ${viewLabel}`} loading="lazy" />
            </figure>
          );
        })}
      </div>
    </div>
  );
}
