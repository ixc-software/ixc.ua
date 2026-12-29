import { Download } from 'lucide-react';
import { AppleLogo, LinuxLogo, PlayStoreLogo, WindowsLogo } from './OsLogos';
import {
  formatDownloadSize,
  IXCSIP_DOWNLOADS,
  IXCSIP_PLAY_STORE,
  type IxcSipDownloadId,
  type IxcSipRelease
} from '../data/ixcSipRelease';
import type { IxcSipPageCopy } from '../data/ixcSipPageCopy';

type PackId = IxcSipDownloadId | 'android';

const PACKS: {
  id: PackId;
  href: string;
  file?: string;
  external?: boolean;
  logo: 'windows' | 'macos' | 'linux' | 'play';
  labelKey: 'windows' | 'macosSilicon' | 'macosIntel' | 'linux' | 'android';
  hintKey: 'windowsHint' | 'macosHint' | 'macosIntelHint' | 'linuxHint' | 'androidHint';
  compactKey: 'windows' | 'macosSiliconShort' | 'macosIntelShort' | 'linux' | 'android';
  actionKey: 'download' | 'playStore';
}[] = [
  {
    id: 'windows',
    href: IXCSIP_DOWNLOADS.windows,
    file: 'ixcsip-free-windows-x64.exe',
    logo: 'windows',
    labelKey: 'windows',
    hintKey: 'windowsHint',
    compactKey: 'windows',
    actionKey: 'download'
  },
  {
    id: 'macosDmg',
    href: IXCSIP_DOWNLOADS.macosDmg,
    file: 'ixcsip-free-macos-arm64.dmg',
    logo: 'macos',
    labelKey: 'macosSilicon',
    hintKey: 'macosHint',
    compactKey: 'macosSiliconShort',
    actionKey: 'download'
  },
  {
    id: 'macosIntelDmg',
    href: IXCSIP_DOWNLOADS.macosIntelDmg,
    file: 'ixcsip-free-macos-x86_64.dmg',
    logo: 'macos',
    labelKey: 'macosIntel',
    hintKey: 'macosIntelHint',
    compactKey: 'macosIntelShort',
    actionKey: 'download'
  },
  {
    id: 'linux',
    href: IXCSIP_DOWNLOADS.linux,
    file: 'ixcsip-free-linux-x86_64.tar.gz',
    logo: 'linux',
    labelKey: 'linux',
    hintKey: 'linuxHint',
    compactKey: 'linux',
    actionKey: 'download'
  },
  {
    id: 'android',
    href: IXCSIP_PLAY_STORE,
    external: true,
    logo: 'play',
    labelKey: 'android',
    hintKey: 'androidHint',
    compactKey: 'android',
    actionKey: 'playStore'
  }
];

function PackLogo({ kind, size }: { kind: 'windows' | 'macos' | 'linux' | 'play'; size: number }) {
  if (kind === 'windows') return <WindowsLogo size={size} title="" />;
  if (kind === 'macos') return <AppleLogo size={size} title="" />;
  if (kind === 'play') return <PlayStoreLogo size={size} title="" />;
  return <LinuxLogo size={size} title="" />;
}

export function IxcSipDownloads({
  copy,
  release,
  compact = false
}: {
  copy: IxcSipPageCopy;
  release: IxcSipRelease | null;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="ixcsip-card-downloads" role="group" aria-label={copy.downloadTitle}>
        {PACKS.map((pack) => (
          <a
            key={pack.id}
            className={`ixcsip-card-download${pack.id === 'android' ? ' ixcsip-card-download--store' : ''}`}
            href={pack.href}
            download={pack.file}
            target={pack.external ? '_blank' : undefined}
            rel={pack.external ? 'noopener noreferrer' : undefined}
            title={`${copy[pack.actionKey]} ${copy[pack.labelKey]}`}
            aria-label={`${copy[pack.actionKey]} ${copy[pack.labelKey]}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="ixcsip-card-download-icon">
              <PackLogo kind={pack.logo} size={22} />
            </span>
            <strong>{copy[pack.compactKey]}</strong>
            <span>{copy[pack.actionKey]}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="ixcsip-download-grid">
      {PACKS.map((pack) => {
        const size = pack.id === 'android' ? null : formatDownloadSize(release?.sizes[pack.id]);
        return (
          <a
            key={pack.id}
            className="ixcsip-download-btn glass"
            href={pack.href}
            download={pack.file}
            target={pack.external ? '_blank' : undefined}
            rel={pack.external ? 'noopener noreferrer' : undefined}
          >
            <span className="ixcsip-download-logo">
              <PackLogo kind={pack.logo} size={40} />
            </span>
            <span className="ixcsip-download-copy">
              <strong>{copy[pack.labelKey]}</strong>
              <span>
                {copy[pack.hintKey]}
                {size ? ` · ${size}` : ''}
              </span>
            </span>
            <span className="ixcsip-download-action">
              <Download size={18} />
              {copy[pack.actionKey]}
            </span>
          </a>
        );
      })}
    </div>
  );
}
