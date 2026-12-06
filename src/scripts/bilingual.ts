// Client-side counterpart of T.astro: writes both languages into an element.
export function bilingual(en: string, km: string): DocumentFragment {
  const fragment = document.createDocumentFragment();
  const english = document.createElement('span');
  english.dataset.t = 'en';
  english.textContent = en;
  const khmer = document.createElement('span');
  khmer.dataset.t = 'km';
  khmer.lang = 'km';
  khmer.textContent = km;
  fragment.append(english, khmer);
  return fragment;
}

export function setBilingual(element: Element, en: string, km: string): void {
  element.replaceChildren(bilingual(en, km));
}
