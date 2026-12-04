import { COMPANY_ADDRESS_LINE, COMPANY_LEGAL_NAME, COMPANY_WEBSITE } from '../company';
import type { SalesBrochureCopy } from '../data/salesBrochureCopy';
import type { Translations } from '../i18n/translations';

export function BrochureContactCta({
  title,
  t,
  variant = 'default',
}: {
  title: string;
  t: Translations;
  variant?: 'default' | 'full';
}) {
  return (
    <div className={`brochure-cta${variant === 'full' ? ' brochure-cta--full' : ''}`}>
      <div>
        <h2>{title}</h2>
        <ul className="brochure-cta-contacts">
          <li>
            <span className="brochure-cta-lbl">{t.common.email}</span>
            <a href="mailto:sales@ixc.ua">sales@ixc.ua</a>
          </li>
          <li>
            <span className="brochure-cta-lbl">{t.common.telegram}</span>
            <a href="https://t.me/alex12alex">@alex12alex</a>
          </li>
          <li>
            <span className="brochure-cta-lbl">{t.common.whatsapp}</span>
            <a href="https://wa.me/13056806411">+1 305 680 6411</a>
          </li>
          <li>
            <span className="brochure-cta-lbl">{t.common.teams}</span>
            <a href="https://teams.microsoft.com/l/chat/0/0?users=sales@ixc.ua">sales@ixc.ua</a>
          </li>
          <li>
            <span className="brochure-cta-lbl">Web</span>
            <a href="https://ixc.ua">ixc.ua</a>
          </li>
          <li className="brochure-cta-span">
            <span className="brochure-cta-lbl">{t.common.office}</span>
            <span>{COMPANY_ADDRESS_LINE}</span>
          </li>
        </ul>
      </div>
      <img
        className="brochure-qr"
        src={`${import.meta.env.BASE_URL}brochure/qr-ixc-ua.svg`}
        alt="https://ixc.ua"
      />
    </div>
  );
}

export function BrochureHeader({
  kind,
  copy,
}: {
  kind: string;
  copy: SalesBrochureCopy;
}) {
  return (
    <header className="brochure-hdr">
      <div className="brochure-brand">
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="IXC" />
        <span className="brochure-brand-name">IXC Softswitch</span>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div className="brochure-kind">{kind}</div>
        <div className="brochure-trust">{copy.trustLine}</div>
      </div>
    </header>
  );
}

export function BrochureFooter() {
  return (
    <footer className="brochure-ftr">
      <span>
        <strong>ixc.ua</strong> · {COMPANY_WEBSITE.replace('https://', '')}
      </span>
      <span>
        <strong>sales@ixc.ua</strong>
      </span>
      <span>{COMPANY_ADDRESS_LINE}</span>
      <span>{COMPANY_LEGAL_NAME}</span>
      <span>© 1999–{new Date().getFullYear()}</span>
    </footer>
  );
}
