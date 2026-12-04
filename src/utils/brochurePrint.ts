import { stripLangPrefix } from '../i18n/localePath';

export function isBrochurePrintPath(pathname: string): boolean {
  const { path } = stripLangPrefix(pathname);
  return path === '/brochure/one-pager' || path === '/brochure/full';
}
