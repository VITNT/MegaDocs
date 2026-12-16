// Shared English/Khmer helpers used both at build time and in client scripts.
export type Lang = 'en' | 'km';

export function pageLanguage(pathname: string): Lang {
  return /^\/km(?:\/|$)/.test(pathname) ? 'km' : 'en';
}

export function pageLinks(pathname: string) {
  const lang = pageLanguage(pathname);
  const en = pathname.replace(/^\/km(?=\/|$)/, '').replace(/\/?$/, '/');
  const km = '/km' + en;
  const link = (href: string) => lang === 'km' && href.startsWith('/') && !href.startsWith('//')
    ? '/km' + href : href;
  return { lang, en, km, link };
}

const khmerNumerals = '០១២៣៤៥៦៧៨៩';

export function khmerDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (digit) => khmerNumerals[Number(digit)]);
}

export function gradeKm(grade: string): string {
  return grade.replace(/^Grade (\d+)$/, (_, n: string) => `ថ្នាក់ទី ${khmerDigits(n)}`);
}

export function termKm(term: string): string {
  if (term === 'All terms') return 'គ្រប់ត្រីមាស';
  return term.replace(/^Term (\d+)$/, (_, n: string) => `ត្រីមាសទី ${khmerDigits(n)}`);
}

export function documentCount(count: number): { en: string; km: string } {
  return {
    en: `${count} document${count === 1 ? '' : 's'}`,
    km: `ឯកសារ ${khmerDigits(count)}`,
  };
}
