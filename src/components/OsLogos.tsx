type LogoProps = { size?: number; title?: string };

export function WindowsLogo({ size = 28, title = 'Windows' }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" aria-hidden={title ? undefined : true} role="img">
      {title ? <title>{title}</title> : null}
      <path fill="#F25022" d="M0 12.402 35.687 7.542l.016 34.423-35.67.203z" />
      <path fill="#7FBA00" d="M39.996 6.906 87.314 0v41.527l-47.318.376z" />
      <path fill="#00A4EF" d="M0 45.909 35.67 46.11l.028 34.453L.028 75.48z" />
      <path fill="#FFB900" d="M39.996 46.255 87.303 46.61 87.292 87.95 39.974 81.272z" />
    </svg>
  );
}

export function AppleLogo({ size = 28, title = 'macOS' }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden={title ? undefined : true} role="img">
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M16.37 12.63c.03 3.02 2.65 4.03 2.68 4.04-.02.07-.42 1.44-1.38 2.85-.83 1.21-1.7 2.42-3.06 2.44-1.34.03-1.77-.79-3.3-.79s-2.01.77-3.27.82c-1.31.05-2.31-1.32-3.15-2.53-1.71-2.48-3.02-7-1.26-10.05.87-1.52 2.43-2.48 4.12-2.51 1.29-.02 2.5.87 3.3.87.79 0 2.27-1.07 3.83-.91.65.03 2.48.26 3.65 1.98-.09.06-2.18 1.27-2.16 3.79zM14.5 6.3c.7-.85 1.17-2.03 1.04-3.2-1.01.04-2.23.67-2.95 1.52-.65.75-1.22 1.95-1.07 3.1 1.12.09 2.27-.57 2.98-1.42z"
      />
    </svg>
  );
}

export function PlayStoreLogo({ size = 28, title = 'Google Play' }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden={title ? undefined : true} role="img">
      {title ? <title>{title}</title> : null}
      <path fill="#EA4335" d="M3.6 2.3c-.4.3-.6.8-.6 1.4v16.6c0 .6.2 1.1.6 1.4l9.3-9.7L3.6 2.3z" />
      <path fill="#FBBC04" d="M16.3 15.1 13 11.9l-9.4 9.8c.4.3 1 .3 1.6 0l11.1-6.6z" />
      <path fill="#4285F4" d="M20.2 10.7 16.3 8.4 12.9 12l3.4 3.5 3.9-2.3c1.1-.6 1.1-1.9 0-2.5z" />
      <path fill="#34A853" d="M3.6 2.3 13 12l3.3-3.6L5.2 2.3C4.6 2 4 2 3.6 2.3z" />
    </svg>
  );
}

export function AndroidLogo({ size = 28, title = 'Android' }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden={title ? undefined : true} role="img">
      {title ? <title>{title}</title> : null}
      <path
        fill="#3DDC84"
        d="M17.6 9.48 19.44 6.3a.5.5 0 0 0-.86-.5l-1.88 3.24A7.9 7.9 0 0 0 12 8.1a7.9 7.9 0 0 0-4.7.94L5.42 5.8a.5.5 0 1 0-.86.5L6.4 9.48A6.7 6.7 0 0 0 4 14.7V19a1.5 1.5 0 0 0 1.5 1.5h1V22a1 1 0 1 0 2 0v-1.5h7V22a1 1 0 1 0 2 0v-1.5h1A1.5 1.5 0 0 0 20 19v-4.3a6.7 6.7 0 0 0-2.4-5.22zM9 13.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
      />
    </svg>
  );
}

export function LinuxLogo({ size = 28, title = 'Linux' }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden={title ? undefined : true} role="img">
      {title ? <title>{title}</title> : null}
      <ellipse cx="20.5" cy="57.2" rx="11" ry="4.2" fill="#F5A623" />
      <ellipse cx="43.5" cy="57.2" rx="11" ry="4.2" fill="#F5A623" />
      <path
        fill="#1C1C1C"
        d="M32 6.2c-7.4 0-12.4 6.2-12.4 13.6 0 2.2.5 4.2 1.4 6-3.8 2.6-6.6 7.2-7.5 12.4-.6 3.4-.3 6.6.8 9.3-2.4 1.8-3.8 4.4-3.8 7.2 0 1.2.9 2.1 2.1 2.1h4.2c1.6 4.4 5.6 7.4 10.2 7.4h10c4.6 0 8.6-3 10.2-7.4h4.2c1.2 0 2.1-.9 2.1-2.1 0-2.8-1.4-5.4-3.8-7.2 1.1-2.7 1.4-5.9.8-9.3-.9-5.2-3.7-9.8-7.5-12.4.9-1.8 1.4-3.8 1.4-6C44.4 12.4 39.4 6.2 32 6.2z"
      />
      <ellipse cx="32" cy="39.5" rx="11.2" ry="14.6" fill="#F7F7F7" />
      <ellipse cx="26.4" cy="18.6" rx="3.5" ry="4.4" fill="#FFFFFF" />
      <ellipse cx="37.6" cy="18.6" rx="3.5" ry="4.4" fill="#FFFFFF" />
      <circle cx="27.1" cy="19.2" r="1.8" fill="#1C1C1C" />
      <circle cx="38.3" cy="19.2" r="1.8" fill="#1C1C1C" />
      <path fill="#F5A623" d="M32 22.4c-2.8 0-5.4 1.5-6.6 3.6 1.8 2.2 4.1 3.4 6.6 3.4s4.8-1.2 6.6-3.4c-1.2-2.1-3.8-3.6-6.6-3.6z" />
      <path fill="#E8940F" d="M32 24.2c-1.5 0-2.8.6-3.6 1.5.9.8 2.2 1.3 3.6 1.3s2.7-.5 3.6-1.3c-.8-.9-2.1-1.5-3.6-1.5z" />
    </svg>
  );
}
