// One row of /search-index.json. Keys are short to keep the file small.
export interface SearchEntry {
  /** Title */
  t: string;
  /** Title language, when the title is in Khmer */
  tl?: 'km';
  /** Context line in English and Khmer */
  en: string;
  km: string;
  /** Link */
  h: string;
  /** Set when the link leaves MegaDocs */
  x?: 1;
  /** Lowercase text the query is matched against */
  s: string;
}
