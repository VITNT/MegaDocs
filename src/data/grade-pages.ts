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
    en: 'Review Grade 10 exam notes for all four terms, including geography, biology, civics, history, earth science, physics and Khmer. Choose a term to narrow the list.',
    km: 'រំលឹកកំណត់ចំណាំប្រឡងថ្នាក់ទី ១០ សម្រាប់ត្រីមាសទាំងបួន រួមមានភូមិវិទ្យា ជីវវិទ្យា សីលធម៌ ប្រវត្តិវិទ្យា ផែនដីវិទ្យា រូបវិទ្យា និងភាសាខ្មែរ។ ជ្រើសត្រីមាសដើម្បីមើលឯកសារ។',
  },
  'Grade 9': {
    en: 'Prepare for the Grade 9 diploma exam with the Phum Diplome Doc (PDD) and notes for geography, biology, history and earth science. Term exam notes are also available for Terms 1, 2 and 4.',
    km: 'ត្រៀមប្រឡងឌីប្លូមថ្នាក់ទី ៩ ជាមួយ Phum Diplome Doc (PDD) និងកំណត់ចំណាំភូមិវិទ្យា ជីវវិទ្យា ប្រវត្តិវិទ្យា និងផែនដីវិទ្យា។ ក៏មានកំណត់ចំណាំប្រឡងសម្រាប់ត្រីមាសទី ១ ទី ២ និងទី ៤ ផងដែរ។',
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
