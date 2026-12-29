export const IXCSIP_RELEASE_ORIGIN = 'https://ixc.ua/ixcsip';
export const IXCSIP_PLAY_STORE = 'https://play.google.com/store/apps/details?id=ua.ixc.sip.android';

export const IXCSIP_DOWNLOADS = {
  windows: `${IXCSIP_RELEASE_ORIGIN}/ixcsip-free-windows-x64.exe`,
  macosDmg: `${IXCSIP_RELEASE_ORIGIN}/ixcsip-free-macos-arm64.dmg`,
  macosIntelDmg: `${IXCSIP_RELEASE_ORIGIN}/ixcsip-free-macos-x86_64.dmg`,
  linux: `${IXCSIP_RELEASE_ORIGIN}/ixcsip-free-linux-x86_64.tar.gz`
} as const;

export type IxcSipDownloadId = keyof typeof IXCSIP_DOWNLOADS;

export interface IxcSipRelease {
  version: string | null;
  specifications: string | null;
  changelog: string | null;
  specsMissing: boolean;
  changelogMissing: boolean;
  sizes: Partial<Record<IxcSipDownloadId, number>>;
  fetchedAt: number;
}

const VERSION_RE = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;

let cache: IxcSipRelease | null = null;
let inflight: Promise<IxcSipRelease> | null = null;

function releaseFileUrl(file: string): string {
  if (typeof window !== 'undefined') return `/ixcsip/${file}`;
  return `${IXCSIP_RELEASE_ORIGIN}/${file}`;
}

async function fetchText(file: string): Promise<{ ok: boolean; status: number; text: string }> {
  const res = await fetch(releaseFileUrl(file), { cache: 'no-store' });
  const text = res.ok ? await res.text() : '';
  return { ok: res.ok, status: res.status, text };
}

async function fetchSize(url: string): Promise<number | undefined> {
  try {
    const href = typeof window !== 'undefined' ? url.replace(IXCSIP_RELEASE_ORIGIN, '/ixcsip') : url;
    const res = await fetch(href, { method: 'HEAD', cache: 'no-store' });
    if (!res.ok) return undefined;
    const length = res.headers.get('content-length');
    if (!length) return undefined;
    const n = Number(length);
    return Number.isFinite(n) && n > 0 ? n : undefined;
  } catch {
    return undefined;
  }
}

export function formatDownloadSize(bytes: number | undefined): string | null {
  if (!bytes) return null;
  const mb = bytes / (1024 * 1024);
  return `${mb >= 10 ? mb.toFixed(0) : mb.toFixed(1)} MB`;
}

export function getCachedIxcSipRelease(): IxcSipRelease | null {
  return cache;
}

export function parseIxcSipVersion(raw: string): string | null {
  const version = raw.trim().split(/\s+/)[0] ?? '';
  return VERSION_RE.test(version) ? version : version || null;
}

export async function loadIxcSipRelease(options?: { force?: boolean }): Promise<IxcSipRelease> {
  if (!options?.force && cache) return cache;
  if (!options?.force && inflight) return inflight;

  inflight = (async () => {
    const [versionRes, specsRes, changelogRes, windows, macosDmg, macosIntelDmg, linux] = await Promise.all([
      fetchText('VERSION').catch(() => ({ ok: false, status: 0, text: '' })),
      fetchText('specifications.md').catch(() => ({ ok: false, status: 0, text: '' })),
      fetchText('changelog.md').catch(() => ({ ok: false, status: 0, text: '' })),
      fetchSize(IXCSIP_DOWNLOADS.windows),
      fetchSize(IXCSIP_DOWNLOADS.macosDmg),
      fetchSize(IXCSIP_DOWNLOADS.macosIntelDmg),
      fetchSize(IXCSIP_DOWNLOADS.linux)
    ]);

    const next: IxcSipRelease = {
      version: versionRes.ok ? parseIxcSipVersion(versionRes.text) : null,
      specifications: specsRes.ok ? specsRes.text : null,
      changelog: changelogRes.ok ? changelogRes.text : null,
      specsMissing: specsRes.status === 404,
      changelogMissing: changelogRes.status === 404,
      sizes: { windows, macosDmg, macosIntelDmg, linux },
      fetchedAt: Date.now()
    };
    cache = next;
    return next;
  })();

  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}

export function needsIxcSipRelease(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  return (
    path === '/' ||
    path === '/ru' ||
    path === '/uk' ||
    path === '/zh' ||
    path === '/products/ixcsip' ||
    path.endsWith('/products/ixcsip')
  );
}
