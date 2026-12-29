import { LocaleLink as Link } from '../components/LocaleLink';
import { HashScrollLink } from '../components/HashScrollLink';
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  Download,
  FileText,
  History,
  HelpCircle,
  Sparkles,
  Palette
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import { SectionHeading } from '../components/SectionHeading';
import { PRODUCT_SLUGS, productCardTitle } from '../data/productCatalog';
import { getIxcSipPageCopy } from '../data/ixcSipPageCopy';
import { useIxcSipRelease } from '../hooks/useIxcSipRelease';
import { IxcSipDownloads } from '../components/IxcSipDownloads';
import { IxcSipMarkdown } from '../components/IxcSipMarkdown';
import { IxcSipScreens } from '../components/IxcSipScreens';
import { AndroidLogo, AppleLogo, WindowsLogo } from '../components/OsLogos';
import { IXCSIP_PLAY_STORE } from '../data/ixcSipRelease';

const HERO_CARDS = [
  { src: '/products/ixcsip-ui/windows-ixc-night-dialer.webp', alt: 'ixcSIP Windows IXC Night dialer' },
  { src: '/products/ixcsip-ui/macos-ixc-day-dialer.webp', alt: 'ixcSIP macOS IXC Day dialer' },
  { src: '/products/ixcsip-ui/macos-heatwave-dialer.webp', alt: 'ixcSIP Heatwave dialer' },
  { src: '/products/ixcsip-ui/macos-lilac-soda-contacts.webp', alt: 'ixcSIP Lilac Soda contacts' }
] as const;

export function IxcSipPage() {
  const { language, t } = useLanguage();
  const copy = getIxcSipPageCopy(language);
  const { release, loading } = useIxcSipRelease();
  const title = productCardTitle(t, 'ixcsip');
  const currentIndex = PRODUCT_SLUGS.indexOf('ixcsip');
  const prevSlug = currentIndex > 0 ? PRODUCT_SLUGS[currentIndex - 1] : null;
  const nextSlug = currentIndex < PRODUCT_SLUGS.length - 1 ? PRODUCT_SLUGS[currentIndex + 1] : null;

  const versionText = release?.version
    ? `${copy.versionLabel} ${release.version}`
    : loading
      ? copy.versionLoading
      : copy.versionUnavailable;

  return (
    <div className="page-content">
      <section className="page-hero ixcsip-page-hero">
        <div className="container">
          <p className="page-breadcrumb">
            <Link to="/">{t.nav.home}</Link> / <Link to="/#products">{t.nav.products}</Link> / {title}
          </p>
          <div className="ixcsip-hero">
            <div className="ixcsip-hero-copy">
              <p className="ixcsip-edition">{copy.freeEdition}</p>
              <h1>{title}</h1>
              <p className="page-hero-subtitle">{copy.bannerLead}</p>
              <p className="ixcsip-version" aria-live="polite">
                {versionText}
              </p>
              <div className="ixcsip-hero-platforms" aria-label={`${copy.windows}, ${copy.macos}, ${copy.ios}, ${copy.android}`}>
                <span><WindowsLogo size={22} title="" /> {copy.windows}</span>
                <span><AppleLogo size={22} title="" /> {copy.macos}</span>
                <span><AppleLogo size={22} title="" /> {copy.ios}</span>
                <a href={IXCSIP_PLAY_STORE} target="_blank" rel="noopener noreferrer">
                  <AndroidLogo size={22} title="" /> {copy.android}
                </a>
              </div>
              <a href="#download" className="btn btn-primary ixcsip-hero-cta">
                {copy.downloadTitle} <ArrowRight size={18} />
              </a>
            </div>
            <div className="ixcsip-hero-stack" aria-hidden="true">
              {HERO_CARDS.map((card, i) => (
                <img
                  key={card.src}
                  className={`ixcsip-hero-card ixcsip-hero-card-${i + 1}`}
                  src={card.src}
                  alt=""
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="download">
        <SectionHeading spacious icon={<Download size={32} />} title={copy.downloadTitle} subtitle={copy.downloadIntro} />
        <IxcSipDownloads copy={copy} release={release} />
        <p className="ixcsip-platforms-note">{copy.platformsNote}</p>
      </section>

      <section className="section container" id="screens">
        <SectionHeading spacious icon={<Palette size={32} />} title={copy.screensTitle} subtitle={copy.screensIntro} />
        <IxcSipScreens copy={copy} />
      </section>

      <section className="section container">
        <SectionHeading spacious icon={<Phone size={32} />} title={copy.overviewTitle} />
        <div className="product-detail-grid product-detail-grid--with-heading">
          <div className="product-description">
            {copy.overview.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <h3 className="ixcsip-subhead">{copy.startTitle}</h3>
            <ol className="ixcsip-steps">
              {copy.startSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3 className="ixcsip-subhead">{copy.compatTitle}</h3>
            <p>{copy.compatText}</p>
          </div>
          <div className="product-features glass">
            <h3>{copy.whyTitle}</h3>
            <ul className="feature-list">
              {copy.whyItems.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="var(--accent-color)" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading spacious icon={<CheckCircle2 size={32} />} title={copy.featuresTitle} />
        <div className="product-features glass">
          <ul className="feature-list ixcsip-feature-grid">
            {copy.features.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} color="var(--accent-color)" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container" id="paid">
        <SectionHeading spacious icon={<Sparkles size={32} />} title={copy.paidTitle} subtitle={copy.paidIntro} />
        <div className="product-features glass">
          <ul className="feature-list">
            {copy.paidFeatures.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} color="var(--accent-color)" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="ixcsip-paid-actions">
            <HashScrollLink to={{ pathname: '/', hash: 'get-in-touch' }} className="btn btn-primary">
              {t.productPage.contactSales} <ArrowRight size={18} />
            </HashScrollLink>
            <a href="mailto:sales@ixc.ua" className="btn btn-outline">
              sales@ixc.ua
            </a>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading spacious icon={<HelpCircle size={32} />} title={copy.faqTitle} />
        <div className="ixcsip-faq">
          {copy.faq.map((item) => (
            <details key={item.q} className="blog-faq-item glass">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section container" id="specifications">
        <SectionHeading spacious icon={<FileText size={32} />} title={copy.specsTitle} subtitle={copy.docsEnglishNote} />
        <div className="ixcsip-doc glass">
          {release?.specifications ? (
            <IxcSipMarkdown
              content={release.specifications
                .split('\n')
                .filter((line) => !/PJSIP/i.test(line) && !/\.zip\b/i.test(line))
                .join('\n')}
            />
          ) : (
            <p className="ixcsip-doc-status">
              {loading ? copy.docsLoading : release?.specsMissing ? copy.docsPending : copy.docsError}
            </p>
          )}
        </div>
      </section>

      <section className="section container" id="changelog">
        <SectionHeading spacious icon={<History size={32} />} title={copy.changelogTitle} subtitle={copy.docsEnglishNote} />
        <div className="ixcsip-doc glass">
          {release?.changelog ? (
            <IxcSipMarkdown content={release.changelog} />
          ) : (
            <p className="ixcsip-doc-status">
              {loading ? copy.docsLoading : release?.changelogMissing ? copy.docsPending : copy.docsError}
            </p>
          )}
        </div>
      </section>

      <section className="section container">
        <div className="product-nav">
          {prevSlug ? (
            <Link to={`/products/${prevSlug}`} className="product-nav-link glass">
              <ArrowLeft size={18} />
              <div>
                <span className="product-nav-label">{t.productPage.previous}</span>
                <span className="product-nav-title">{productCardTitle(t, prevSlug)}</span>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextSlug ? (
            <Link to={`/products/${nextSlug}`} className="product-nav-link product-nav-next glass">
              <div>
                <span className="product-nav-label">{t.productPage.next}</span>
                <span className="product-nav-title">{productCardTitle(t, nextSlug)}</span>
              </div>
              <ArrowRight size={18} />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>
    </div>
  );
}
