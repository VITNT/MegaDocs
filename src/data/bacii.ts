// BacII (Grade 12 national exam) scoring model used by the estimator.
//
// Subject maxima follow the widely published MoEYS scheme (core subjects total
// 475 in both tracks). The foreign-language paper is marked out of 50 and only
// the points above 25 are added to the total as a bonus. Grade bands are the
// commonly cited 90/80/70/60/50 % of 475. MoEYS does not republish these cut
// scores every year, so the page presents results as an estimate.

export type TrackId = 'science' | 'social';

export interface BaciiSubject {
  id: string;
  en: string;
  km: string;
  max: number;
  /** Foreign language: only points above `bonusFrom` count. */
  bonusFrom?: number;
}

export interface BaciiTrack {
  id: TrackId;
  en: string;
  km: string;
  subjects: BaciiSubject[];
}

const foreignLanguage: BaciiSubject = {
  id: 'foreign',
  en: 'Foreign Language (English or French)',
  km: 'ភាសាបរទេស (អង់គ្លេស ឬបារាំង)',
  max: 50,
  bonusFrom: 25,
};

export const tracks: BaciiTrack[] = [
  {
    id: 'science',
    en: 'Science',
    km: 'វិទ្យាសាស្ត្រ',
    subjects: [
      { id: 'math', en: 'Mathematics', km: 'គណិតវិទ្យា', max: 125 },
      { id: 'physics', en: 'Physics', km: 'រូបវិទ្យា', max: 75 },
      { id: 'chemistry', en: 'Chemistry', km: 'គីមីវិទ្យា', max: 75 },
      { id: 'biology', en: 'Biology', km: 'ជីវវិទ្យា', max: 75 },
      { id: 'khmer', en: 'Khmer Literature', km: 'អក្សរសាស្ត្រខ្មែរ', max: 75 },
      { id: 'history', en: 'History', km: 'ប្រវត្តិវិទ្យា', max: 50 },
      foreignLanguage,
    ],
  },
  {
    id: 'social',
    en: 'Social Science',
    km: 'វិទ្យាសាស្ត្រសង្គម',
    subjects: [
      { id: 'khmer', en: 'Khmer Literature', km: 'អក្សរសាស្ត្រខ្មែរ', max: 125 },
      { id: 'math', en: 'Mathematics', km: 'គណិតវិទ្យា', max: 75 },
      { id: 'history', en: 'History', km: 'ប្រវត្តិវិទ្យា', max: 75 },
      { id: 'geography', en: 'Geography', km: 'ភូមិវិទ្យា', max: 75 },
      { id: 'civics', en: 'Morality and Civics', km: 'សីលធម៌-ពលរដ្ឋវិជ្ជា', max: 75 },
      { id: 'earth', en: 'Earth and Environmental Science', km: 'ផែនដី និងបរិស្ថានវិទ្យា', max: 50 },
      foreignLanguage,
    ],
  },
];

/** Core total for both tracks, before the foreign-language bonus. */
export const coreTotal = 475;

export interface GradeBand {
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  /** Lowest share of the maximum that earns this grade. */
  min: number;
  en: string;
  km: string;
}

export const gradeBands: GradeBand[] = [
  { grade: 'A', min: 0.9, en: 'Excellent', km: 'ល្អប្រសើរ' },
  { grade: 'B', min: 0.8, en: 'Very good', km: 'ល្អណាស់' },
  { grade: 'C', min: 0.7, en: 'Good', km: 'ល្អ' },
  { grade: 'D', min: 0.6, en: 'Fairly good', km: 'ល្អបង្គួរ' },
  { grade: 'E', min: 0.5, en: 'Pass', km: 'មធ្យម' },
  { grade: 'F', min: 0, en: 'Fail', km: 'ធ្លាក់' },
];

/** Lowest score that earns `band`, rounded to avoid float drift (0.9 * 475 → 427.5). */
export function bandMinimum(band: GradeBand, max: number): number {
  return Math.round(band.min * max * 1000) / 1000;
}

export function gradeFor(score: number, max: number): GradeBand {
  return gradeBands.find((band) => score >= bandMinimum(band, max)) ?? gradeBands[gradeBands.length - 1];
}
