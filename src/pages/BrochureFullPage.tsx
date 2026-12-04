import { useEffect, type ReactNode } from 'react';
import {
  Cpu, GitBranch, Radio, Shield, TestTube, Music2,
  Lock, Plug, Settings, Gauge, Receipt, Monitor,
  Upload, Activity, Route, Mic, UserCircle, Beaker,
  Database, Headphones,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import { getSalesBrochureCopy } from '../data/salesBrochureCopy';
import { PRODUCT_SLUGS } from '../data/productCatalog';
import { getProductPageCopy } from '../data/productPageCopy';
import { brochureImageSrc } from '../data/platformBrochureTypes';
import { certificateDocuments } from '../certificatesData';
import { BrochureContactCta, BrochureFooter, BrochureHeader } from '../components/BrochureSheetChrome';
import { BrochureReviewBar } from '../components/BrochureReviewBar';

const FEATURE_ICONS = [
  <Cpu size={22} key="0" />,
  <GitBranch size={22} key="1" />,
  <Radio size={22} key="2" />,
  <Shield size={22} key="3" />,
  <TestTube size={22} key="4" />,
  <Music2 size={22} key="5" />,
  <Lock size={22} key="6" />,
  <Plug size={22} key="7" />,
  <Settings size={22} key="8" />,
  <Gauge size={22} key="9" />,
  <Receipt size={22} key="10" />,
  <Monitor size={22} key="11" />,
  <Upload size={22} key="12" />,
  <Activity size={22} key="13" />,
  <Route size={22} key="14" />,
  <Mic size={22} key="15" />,
  <UserCircle size={22} key="16" />,
  <Beaker size={22} key="17" />,
  <Database size={22} key="18" />,
  <Headphones size={22} key="19" />,
];

const NEW_UI_SHOTS = [
  'routing_center_board.png',
  'dashboard_active_calls.png',
  'callpath_routing_history.png',
  'routing_center_destination.png',
] as const;

function Sheet({
  kind,
  copy,
  children,
  className,
}: {
  kind: string;
  copy: ReturnType<typeof getSalesBrochureCopy>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`brochure-sheet brochure-sheet-portrait${className ? ` ${className}` : ''}`}>
      <BrochureHeader kind={kind} copy={copy} />
      {children}
      <BrochureFooter />
    </article>
  );
}

export function BrochureFullPage() {
  const { t, language } = useLanguage();
  const copy = getSalesBrochureCopy(language);
  const spec = getProductPageCopy(language, 'technical-specifications');
  const softswitch = getProductPageCopy(language, 'softswitch');
  const recording = getProductPageCopy(language, 'ixc-recording');
  const sms = getProductPageCopy(language, 'sms-platform');
  const opsSlugs = ['white-black-list', 'monitoring-tool', 'ixc-autotester', 'google-api'] as const;

  useEffect(() => {
    document.documentElement.classList.add('brochure-print-active', 'brochure-print-portrait');
    document.documentElement.setAttribute('data-theme', 'light');
    return () => {
      document.documentElement.classList.remove('brochure-print-active', 'brochure-print-portrait');
    };
  }, []);

  const featuresA = t.features.items.slice(0, 10);
  const featuresB = t.features.items.slice(10);

  return (
    <>
      <BrochureReviewBar variant="full" />
      <div className="brochure-preview-stage">
        <Sheet kind={copy.documentKindFull} copy={copy} className="brochure-cover">
          <div className="brochure-full-hero">
            <p className="brochure-kind">{copy.documentKindFull}</p>
            <h1>{t.hero.title}</h1>
            <p>{t.hero.subtitle}</p>
            <div className="brochure-cover-stats brochure-cover-stats--all">
              {copy.stats.map((s) => (
                <div key={s.label} className="brochure-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="brochure-hero-shots brochure-cover-shots">
              <div className="brochure-shot-frame brochure-shot-cover brochure-shot-cover--routing">
                <img src={brochureImageSrc('routing_center_board.png')} alt="IXC Routing center" />
              </div>
              <div className="brochure-shot-frame brochure-shot-cover brochure-shot-cover--calls">
                <img src={brochureImageSrc('dashboard_active_calls.png')} alt="IXC Main page Active Calls" />
              </div>
              <div className="brochure-shot-frame brochure-shot-cover brochure-shot-cover--callpath">
                <img src={brochureImageSrc('callpath_routing_history.png')} alt="IXC Call path and routing history" />
              </div>
              <div className="brochure-shot-frame brochure-shot-cover brochure-shot-cover--dest">
                <img src={brochureImageSrc('routing_center_destination.png')} alt="IXC Routing center destinations" />
              </div>
            </div>
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.about.missionTitle}</div>
          <p className="brochure-mission">{t.about.missionText}</p>
          <p style={{ fontSize: '0.8rem', color: '#4a627a', marginBottom: 12 }}>{t.about.subtitle}</p>
          <div className="brochure-block-label">{t.about.whyTitle}</div>
          <div className="brochure-grid-2" style={{ marginBottom: 10 }}>
            {t.about.strengths.map((s) => (
              <div key={s.title} className="brochure-card">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
          <div className="brochure-block-label">{copy.whyChooseTitle}</div>
          <div className="brochure-grid-2" style={{ marginBottom: 10 }}>
            {copy.whyChoose.map((s) => (
              <div key={s.title} className="brochure-card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="brochure-block-label">{t.about.whatWeDoTitle}</div>
          <div className="brochure-grid-2">
            {t.about.capabilities.map((c) => (
              <div key={c.title} className="brochure-card">
                <h3>{c.title}</h3>
                <p>{c.description}</p>
              </div>
            ))}
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.features.title}</div>
          <p style={{ fontSize: '0.95rem', color: '#4a627a', margin: '0 0 10px' }}>{t.features.subtitle}</p>
          <div className="brochure-feat-grid">
            {featuresA.map((item, i) => (
              <div key={item.title} className="brochure-feat">
                <span className="brochure-feat-icon">{FEATURE_ICONS[i]}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.desc}
                    {i === 7 ? ` ${copy.apiNote}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.features.title}</div>
          <div className="brochure-feat-grid">
            {featuresB.map((item, i) => (
              <div key={item.title} className="brochure-feat">
                <span className="brochure-feat-icon">{FEATURE_ICONS[i + 10]}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.products.title}</div>
          <div className="brochure-product-block brochure-product-block--fill">
            <h2>{t.products.cards[0].title}</h2>
            <p>{softswitch.subtitle}</p>
            <ul className="brochure-spec-list">
              {softswitch.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.products.title}</div>
          <div className="brochure-products-stack brochure-products-stack--fill">
            {[
              { title: t.products.cards[1].title, copy: recording },
              { title: t.products.cards[6].title, copy: sms },
            ].map((block) => (
              <div key={block.title} className="brochure-product-block">
                <h2>{block.title}</h2>
                <p>{block.copy.subtitle}</p>
                <ul className="brochure-spec-list">
                  {block.copy.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{copy.productsHeading}</div>
          <div className="brochure-grid-2 brochure-ops-grid">
            {opsSlugs.map((slug) => {
              const i = PRODUCT_SLUGS.indexOf(slug);
              const card = t.products.cards[i];
              const page = getProductPageCopy(language, slug);
              return (
                <div key={slug} className="brochure-card">
                  <h3>{card.title}</h3>
                  <p style={{ marginBottom: 8 }}>{page.subtitle}</p>
                  <ul>
                    {page.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.aiIntegration.title}</div>
          <p className="brochure-mission">{t.aiIntegration.subtitle}</p>
          <div className="brochure-grid-3" style={{ marginBottom: 12 }}>
            {copy.commercial.map((d) => (
              <div key={d.title} className="brochure-card">
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
          <div className="brochure-club">
            <div className="brochure-block-label">{t.ixcClub.title}</div>
            <p className="brochure-club-lead">{t.ixcClub.pageSubtitle}</p>
            <div className="brochure-grid-2 brochure-club-grid">
              {t.ixcClub.flowSteps.map((s) => (
                <div key={s.title} className="brochure-card">
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{copy.walkthroughTitle}</div>
          <p style={{ fontSize: '0.85rem', color: '#4a627a', margin: '0 0 8px' }}>
            {copy.walkShots.map((s) => s.title).join(' · ')}
          </p>
          <div className="brochure-shots">
            {copy.walkShots.map((shot, i) => (
              <figure key={shot.title}>
                <img src={brochureImageSrc(NEW_UI_SHOTS[i])} alt={shot.title} />
                <figcaption>
                  <strong>{shot.title}.</strong> {shot.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{copy.specTitle}</div>
          <p style={{ fontSize: '0.78rem', color: '#4a627a', margin: '0 0 8px' }}>{spec.subtitle}</p>
          <div className="brochure-block-label">{copy.specHighlightsTitle}</div>
          <ul className="brochure-spec-list">
            {spec.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.productPage.realTimeReporting}</div>
          <table className="brochure-table">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.productPage.realTimeReporting}</th>
              </tr>
            </thead>
            <tbody>
              {(spec.realTimeReporting ?? []).map((row, i) => (
                <tr key={row}>
                  <td>{i + 1}</td>
                  <td>{row}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="brochure-block-label" style={{ marginTop: 14 }}>
            {t.productPage.callRoutingDepending}
          </div>
          <table className="brochure-table">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.productPage.callRoutingDepending}</th>
              </tr>
            </thead>
            <tbody>
              {(spec.callRoutingDepending ?? []).map((row, i) => (
                <tr key={row}>
                  <td>{i + 1}</td>
                  <td>{row}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Sheet>

        <Sheet kind={copy.documentKindFull} copy={copy}>
          <div className="brochure-block-label">{t.about.certificatesTitle}</div>
          <p className="brochure-cert-lead">{t.about.certificatesSubtitle}</p>
          <div className="brochure-cert-grid">
            {certificateDocuments.map((doc, i) => {
              const meta = t.about.certificatesDocuments[i];
              return (
                <figure key={doc.images[0]} className="brochure-cert-item">
                  <img
                    src={`${import.meta.env.BASE_URL}${doc.images[0].replace(/^\//, '')}`}
                    alt={meta?.title}
                  />
                  <figcaption>
                    <strong>{meta?.title}</strong>
                    <span>
                      {t.about.certificatesNoLabel} {meta?.certificateNo}
                    </span>
                    <span>
                      {t.about.certificatesDateLabel} {meta?.registeredDate}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <div className="brochure-block-label">{t.team.title}</div>
          <div className="brochure-people">
            <img src={`${import.meta.env.BASE_URL}founder.jpeg`} alt={copy.founderName} />
            <div>
              <h3>{copy.founderName}</h3>
              <p className="brochure-people-role">{t.team.founderRole}</p>
              <p className="brochure-people-bio">{t.team.founderBio}</p>
            </div>
          </div>
          <BrochureContactCta title={copy.contactTitle} t={t} variant="full" />
        </Sheet>
      </div>
    </>
  );
}
