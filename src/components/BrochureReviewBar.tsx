import { Download } from 'lucide-react';
import { LocaleLink } from './LocaleLink';
import { useLanguage } from '../i18n/LanguageProvider';
import { brochurePdfHref, getSalesBrochureCopy } from '../data/salesBrochureCopy';
import { languageNames, languages } from '../i18n/translations';
import { localizePath } from '../i18n/localePath';

export function BrochureReviewBar({ variant }: { variant: 'one-pager' | 'full' }) {
  const { language } = useLanguage();
  const copy = getSalesBrochureCopy(language);
  const path = variant === 'one-pager' ? '/brochure/one-pager' : '/brochure/full';
  const otherPath = variant === 'one-pager' ? '/brochure/full' : '/brochure/one-pager';
  const otherLabel = variant === 'one-pager' ? copy.documentKindFull : copy.documentKindOne;
  const pdfHref = brochurePdfHref(variant, language);
  const pdfName = `ixc-${variant}.${language}.pdf`;
  const downloadLabel = variant === 'one-pager' ? copy.downloadOnePager : copy.downloadFull;

  return (
    <div className="brochure-review-bar">
      <span>
        {copy.reviewHint}: {variant === 'one-pager' ? copy.documentKindOne : copy.documentKindFull}
      </span>
      <span className="brochure-review-bar-actions">
        {languages.map((lang) => (
          <a
            key={lang}
            href={localizePath(path, lang)}
            className={lang === language ? 'is-active' : undefined}
          >
            {languageNames[lang]}
          </a>
        ))}
        <LocaleLink to={otherPath}>{otherLabel}</LocaleLink>
        <a className="brochure-download-btn" href={pdfHref} download={pdfName}>
          <Download size={16} /> {downloadLabel}
        </a>
      </span>
    </div>
  );
}
