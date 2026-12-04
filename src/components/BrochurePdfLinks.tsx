import { Download } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import { brochurePdfHref, getSalesBrochureCopy } from '../data/salesBrochureCopy';

export function BrochurePdfLinks({ className }: { className?: string }) {
  const { language } = useLanguage();
  const copy = getSalesBrochureCopy(language);
  return (
    <div className={className} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      <a
        href={brochurePdfHref('one-pager', language)}
        className="btn btn-outline"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Download size={18} /> {copy.downloadOnePager}
      </a>
      <a
        href={brochurePdfHref('full', language)}
        className="btn btn-outline"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Download size={18} /> {copy.downloadFull}
      </a>
    </div>
  );
}
