import { gradeKm } from '../i18n';
import { grades, resources } from './archive';

export function gradeSlug(grade: string) {
  return grade.toLowerCase().replace(' ', '-');
}

const notes = {
  'Grade 12': {
    en: 'Open the Grade 12 Term 1 exam notes in Google Docs to review before your first term exam.',
    km: 'បើកកំណត់ចំណាំប្រឡងថ្នាក់ទី ១២ ត្រីមាសទី ១ ក្នុង Google Docs ដើម្បីរំលឹកមេរៀនមុនពេលប្រឡង។',
  },
  'Grade 11': {
    en: 'Browse Grade 11 exam notes for all four terms, including biology, chemistry, physics and mathematics. Choose a term to narrow the list.',
    km: 'រកមើលកំណត់ចំណាំប្រឡងថ្នាក់ទី ១១ សម្រាប់ត្រីមាសទាំងបួន រួមមានជីវវិទ្យា គីមីវិទ្យា រូបវិទ្យា និងគណិតវិទ្យា។ ជ្រើសត្រីមាសដើម្បីមើលឯកសារ។',
  },
  'Grade 10': {
    en: 'Review Grade 10 geography, biology, civics and history for Terms 3 and 4. Earth science notes are also available for Term 4.',
    km: 'រំលឹកមេរៀនភូមិវិទ្យា ជីវវិទ្យា សីលធម៌ និងប្រវត្តិវិទ្យាថ្នាក់ទី ១០ សម្រាប់ត្រីមាសទី ៣ និងទី ៤។ ត្រីមាសទី ៤ ក៏មានកំណត់ចំណាំផែនដីវិទ្យាផងដែរ។',
  },
  'Grade 9': {
    en: 'Prepare for the Grade 9 diploma exam with the Phum Diplome Doc (PDD) collection of revision notes and past exam materials.',
    km: 'ត្រៀមប្រឡងឌីប្លូមថ្នាក់ទី ៩ ជាមួយបណ្តុំកំណត់ចំណាំ និងវិញ្ញាសាប្រឡងឆ្នាំមុនៗក្នុង Phum Diplome Doc (PDD)។',
  },
};

export const gradePages = [
  ...grades.filter(grade => resources.some(row => row.grade === grade)).map(grade => ({
    library: 'exam-notes' as const,
    grade,
    title: { en: `${grade} Exam Notes`, km: `កំណត់ចំណាំប្រឡង${gradeKm(grade)}` },
    description: notes[grade],
  })),
].map(page => ({ ...page, path: `/${page.library}/${gradeSlug(page.grade)}/` }));
