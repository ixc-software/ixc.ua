import { Download } from 'lucide-react';
import { AppleLogo, LinuxLogo, WindowsLogo } from './OsLogos';
import {
  formatDownloadSize,
  IXCSIP_DOWNLOADS,
  type IxcSipDownloadId,
  type IxcSipRelease
} from '../data/ixcSipRelease';
import type { IxcSipPageCopy } from '../data/ixcSipPageCopy';

const PACKS: {
  id: IxcSipDownloadId;
  href: string;
  file: string;
  logo: 'windows' | 'macos' | 'linux';
  labelKey: 'windows' | 'macosSilicon' | 'macosIntel' | 'linux';
  hintKey: 'windowsHint' | 'macosHint' | 'macosIntelHint' | 'linuxHint';
  compactKey: 'windows' | 'macosSiliconShort' | 'macosIntelShort' | 'linux';
}[] = [
  {
    id: 'windows',
    href: IXCSIP_DOWNLOADS.windows,
    file: 'ixcsip-free-windows-x64.exe',
    logo: 'windows',
    labelKey: 'windows',
    hintKey: 'windowsHint',
    compactKey: 'windows'
  },
  {
    id: 'macosDmg',
    href: IXCSIP_DOWNLOADS.macosDmg,
    file: 'ixcsip-free-macos-arm64.dmg',
    logo: 'macos',
    labelKey: 'macosSilicon',
    hintKey: 'macosHint',
    compactKey: 'macosSiliconShort'
  },
  {
    id: 'macosIntelDmg',
    href: IXCSIP_DOWNLOADS.macosIntelDmg,
    file: 'ixcsip-free-macos-x86_64.dmg',
    logo: 'macos',
    labelKey: 'macosIntel',
    hintKey: 'macosIntelHint',
    compactKey: 'macosIntelShort'
  },
  {
    id: 'linux',
    href: IXCSIP_DOWNLOADS.linux,
    file: 'ixcsip-free-linux-x86_64.tar.gz',
    logo: 'linux',
    labelKey: 'linux',
    hintKey: 'linuxHint',
    compactKey: 'linux'
  }
];

function PackLogo({ kind, size }: { kind: 'windows' | 'macos' | 'linux'; size: number }) {
  if (kind === 'windows') return <WindowsLogo size={size} />;
  if (kind === 'macos') return <AppleLogo size={size} />;
  return <LinuxLogo size={size} />;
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
            className="ixcsip-card-download"
            href={pack.href}
            download={pack.file}
            title={`${copy.download} ${copy[pack.labelKey]}`}
            aria-label={`${copy.download} ${copy[pack.labelKey]}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="ixcsip-card-download-icon">
              <PackLogo kind={pack.logo} size={22} />
            </span>
            <strong>{copy[pack.compactKey]}</strong>
            <span>{copy.download}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="ixcsip-download-grid">
      {PACKS.map((pack) => {
        const size = formatDownloadSize(release?.sizes[pack.id]);
        return (
          <a
            key={pack.id}
            className="ixcsip-download-btn glass"
            href={pack.href}
            download={pack.file}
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
              {copy.download}
            </span>
          </a>
        );
      })}
    </div>
  );
}
