import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { getSalesBrochureCopy } from '../data/salesBrochureCopy';
import { PRODUCT_SLUGS } from '../data/productCatalog';
import { brochureImageSrc } from '../data/platformBrochureTypes';
import { BrochureContactCta, BrochureFooter, BrochureHeader } from '../components/BrochureSheetChrome';
import { BrochureReviewBar } from '../components/BrochureReviewBar';

export function BrochureOnePager() {
  const { t, language } = useLanguage();
  const copy = getSalesBrochureCopy(language);

  useEffect(() => {
    document.documentElement.classList.add('brochure-print-active', 'brochure-print-portrait');
    document.documentElement.setAttribute('data-theme', 'light');
    return () => {
      document.documentElement.classList.remove('brochure-print-active', 'brochure-print-portrait');
    };
  }, []);

  return (
    <>
      <BrochureReviewBar variant="one-pager" />
      <div className="brochure-preview-stage">
        <article
          className={`brochure-sheet brochure-sheet-portrait brochure-sheet-one brochure-lang-${language}`}
        >
          <BrochureHeader kind={copy.documentKindOne} copy={copy} />

          <div className="brochure-hero-copy">
            <h1>{t.hero.title}</h1>
            <p>{t.hero.subtitle}</p>
          </div>
          <div className="brochure-hero-shots">
            <div className="brochure-shot-frame brochure-shot-frame--routing">
              <img src={brochureImageSrc('routing_center_board.png')} alt="IXC Routing center" />
            </div>
            <div className="brochure-shot-frame brochure-shot-frame--calls">
              <img src={brochureImageSrc('dashboard_active_calls.png')} alt="IXC Main page Active Calls" />
            </div>
          </div>

          <div className="brochure-stats">
            {copy.stats.map((s) => (
              <div key={s.label} className="brochure-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className="brochure-block-label">{copy.productsHeading}</div>
          <div className="brochure-products">
            {PRODUCT_SLUGS.filter((slug) => slug !== 'technical-specifications').map((slug) => {
              const i = PRODUCT_SLUGS.indexOf(slug);
              const card = t.products.cards[i];
              return (
                <div key={slug} className="brochure-product">
                  <strong>{card.title}</strong>
                  <span>{card.description}</span>
                </div>
              );
            })}
          </div>

          <div className="brochure-block-label">{copy.whyChooseTitle}</div>
          <div className="brochure-diffs">
            {copy.whyChoose.map((d) => (
              <div key={d.title} className="brochure-diff">
                <strong>{d.title}</strong>
                <span>{d.text}</span>
              </div>
            ))}
          </div>

          <BrochureContactCta title={copy.ctaTitle} t={t} />

          <BrochureFooter />
        </article>
      </div>
    </>
  );
}
