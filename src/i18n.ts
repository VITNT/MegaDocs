// Shared English/Khmer helpers used both at build time and in client scripts.
export type Lang = 'en' | 'km';

export const langStorageKey = 'megadocs-lang';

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
