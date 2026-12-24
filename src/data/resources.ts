// Outside study resources shown on /resources/ and in global search.
// Every link opens in a new tab. Link descriptions are English only.
//
// Crediting rules: write descriptions in our own words, never paste text or
// images from the source. Set `author` whenever a named person or channel made
// the work and `source` is only where it is published. The page builds an APA
// citation from these fields.

export interface ExternalLink {
  title: string;
  /** Who publishes it, shown above the title. */
  source: string;
  /** Who made it, when that is not the publisher. */
  author?: string;
  /** The author as written in the citation, when the card shows it differently. */
  citeAuthor?: string;
  /** The work's own title, when the card uses a shorter one. */
  citeTitle?: string;
  /** Kind of work, shown in brackets in the citation. */
  format?: string;
  description: string;
  href: string;
}

export interface ResourceGroup {
  id: string;
  icon: string;
  color: 'green' | 'purple' | 'blue' | 'peach';
  title: { en: string; km: string };
  description: { en: string; km: string };
  links: ExternalLink[];
}

/** APA 7 citation parts. None of these pages give a publication date, so all use "n.d.". */
export function citation(link: ExternalLink) {
  const author = link.author ?? link.source;
  return {
    author: link.citeAuthor ?? author,
    title: link.citeTitle ?? link.title,
    format: link.format,
    publisher: author === link.source ? undefined : link.source,
  };
}

/** MahadtheMentor's public AP guides, from beacons.ai/mahadthementor. */
const mentorGuides: ExternalLink[] = [
  { title: 'Guide #7: All About APs', source: 'MahadtheMentor', citeTitle: 'MahadtheMentor Guide #7: All About APs', format: 'Google Doc', description: 'Study resources for each AP course, organized by subject, including prep books and practice.', href: 'https://docs.google.com/document/d/1nciTvBjgy6046nihfJ_URzAzqgJngIuAbJx-jcFx3Ks/edit' },
  { title: 'Master AP CED Sheet (2026)', source: 'MahadtheMentor', citeTitle: 'MahadtheMentor Guide: Master AP CED Sheet (2026)', format: 'Google Sheet', description: 'A spreadsheet linking the Course and Exam Description (CED) for each AP course.', href: 'https://docs.google.com/spreadsheets/d/1E1ubrak2knKTNodgmp703s3svMA6qiqPx47IaapWt6o/edit' },
  { title: '2026 AP Exam Score Breakdowns', source: 'MahadtheMentor', format: 'Google Doc', description: 'Score distributions for the 2026 AP exams.', href: 'https://docs.google.com/document/d/1Sn_tKck6J4YKf5SuVTv8k67ZKa3bH1rF/edit?rtpof=true&sd=true' },
  { title: '2026 AP Top 5 Highest-Failing Exams', source: 'MahadtheMentor', format: 'Google Doc', description: 'The five 2026 AP exams with the highest share of failing scores.', href: 'https://docs.google.com/document/d/1DPS5Pe9g0nKyJnTwuxdZKkv_UulbuwG7/edit?rtpof=true&sd=true' },
];

/** MahadtheMentor's "Road to A 5" study guides, one per AP subject. */
const roadToA5: ExternalLink[] = [
  { title: 'AP Biology', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Biology 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Biology exam.', href: 'https://docs.google.com/document/d/1ZXZs4YeHuTGjp-dQDKl-8xY-Pj8XgOdM/edit?rtpof=true&sd=true' },
  { title: 'AP Calculus AB', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Calculus AB 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Calculus AB exam.', href: 'https://docs.google.com/document/d/1RH9eJ-d7kRtCZjtVkanlz7xD2aJg_SQ6/edit?rtpof=true&sd=true' },
  { title: 'AP Calculus BC', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Calculus BC 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Calculus BC exam.', href: 'https://docs.google.com/document/d/1OlXcYmPi3Jvfcbc-HLQSiXWSquf5xPNg/edit?rtpof=true&sd=true' },
  { title: 'AP Chemistry', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Chemistry 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Chemistry exam.', href: 'https://docs.google.com/document/d/1q7_u5236snXuOm4QescONXyT-t9AtCEx/edit?rtpof=true&sd=true' },
  { title: 'AP Computer Science Principles', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Computer Science Principles 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Computer Science Principles exam.', href: 'https://docs.google.com/document/d/1bKc5A27GIAACPB9atDl-DVIzRcXfgZ9Z/edit?rtpof=true&sd=true' },
  { title: 'AP English Language and Composition', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP English Language and Composition 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP English Language and Composition exam.', href: 'https://docs.google.com/document/d/1GbqTAOFyQW7ALbnFvGMozoDv-30v8pqd/edit?rtpof=true&sd=true' },
  { title: 'AP English Literature and Composition', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP English Literature and Composition 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP English Literature and Composition exam.', href: 'https://docs.google.com/document/d/1GavBqoyCi_zZI9rfNbVWeZKZvQDxAzCL/edit?rtpof=true&sd=true' },
  { title: 'AP Environmental Science', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Environmental Science 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Environmental Science exam.', href: 'https://docs.google.com/document/d/1KBQhtd5e9-nIaK5FNaQQI0mm9SFm3mmI/edit?rtpof=true&sd=true' },
  { title: 'AP European History', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP European History 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP European History exam.', href: 'https://docs.google.com/document/d/1lRxQ6_oxQ1KDt6eZ27qVDW6BH17CHRhs/edit?rtpof=true&sd=true' },
  { title: 'AP Human Geography', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Human Geography 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Human Geography exam.', href: 'https://docs.google.com/document/d/11sXju2iVjFfc5O1jCqgkIjGDrXYIG8g-/edit?rtpof=true&sd=true' },
  { title: 'AP Macroeconomics', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Macroeconomics 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Macroeconomics exam.', href: 'https://docs.google.com/document/d/1ZG_sEnkvw_GgKTVn_kIfRVbBgc2mmd3K/edit?rtpof=true&sd=true' },
  { title: 'AP Microeconomics', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Microeconomics 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Microeconomics exam.', href: 'https://docs.google.com/document/d/1GiESURn1WfiBkTvb-9SgbfCjPVvaRu9B/edit?rtpof=true&sd=true' },
  { title: 'AP Physics 1', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Physics 1 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Physics 1 exam.', href: 'https://docs.google.com/document/d/1_2fWG6EAHlG0XC0pkQK5GnBpDRQwu8Wd/edit?rtpof=true&sd=true' },
  { title: 'AP Precalculus', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Precalculus 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Precalculus exam.', href: 'https://docs.google.com/document/d/1r0J1rrh7KAipbP4YevwDaEILQgFonh2M/edit?rtpof=true&sd=true' },
  { title: 'AP Psychology', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Psychology 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Psychology exam.', href: 'https://docs.google.com/document/d/1zUi7jadSu_nZVYN3rWvgRUpo2P5U2j2C/edit?rtpof=true&sd=true' },
  { title: 'AP Statistics', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP Statistics 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP Statistics exam.', href: 'https://docs.google.com/document/d/15jiLMjxAanTjNN7nWuNohdZhiWaOPwO5/edit?rtpof=true&sd=true' },
  { title: 'AP US Government and Politics', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP US Government and Politics 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP US Government and Politics exam.', href: 'https://docs.google.com/document/d/14u7A4fHHWegZaEwhjcvdE34dr6bWXjgj/edit?rtpof=true&sd=true' },
  { title: 'AP United States History', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP United States History 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP United States History exam.', href: 'https://docs.google.com/document/d/1b_1-Tx3Oo1oFKUFtVtKFgxL0b3UHEqdo/edit?rtpof=true&sd=true' },
  { title: 'AP World History: Modern', source: 'MahadtheMentor', citeTitle: 'Road to A 5 AP World History Modern 2026', format: 'Google Doc', description: 'Road to A 5 study guide for the 2026 AP World History: Modern exam.', href: 'https://docs.google.com/document/d/1JakqSl6V2IE6VUOUrug8tue7sn0_0lgT/edit?rtpof=true&sd=true' },
];

const groups: ResourceGroup[] = [
  {
    id: 'mahadthementor',
    icon: '✎',
    color: 'peach',
    title: { en: 'MahadtheMentor guides', km: 'មគ្គុទ្ទេសក៍ MahadtheMentor' },
    description: {
      en: 'Free Google Docs guides from MahadtheMentor on choosing and preparing for AP exams.',
      km: 'មគ្គុទ្ទេសក៍ Google Docs ឥតគិតថ្លៃពី MahadtheMentor អំពីការជ្រើសរើស និងការត្រៀមប្រឡង AP។',
    },
    links: mentorGuides,
  },
  {
    id: 'road-to-a-5',
    icon: '5',
    color: 'blue',
    title: { en: 'Road to A 5 guides', km: 'មគ្គុទ្ទេសក៍ Road to A 5' },
    description: {
      en: "MahadtheMentor's 2026 study guides, one for each AP subject.",
      km: 'មគ្គុទ្ទេសក៍សិក្សាឆ្នាំ ២០២៦ របស់ MahadtheMentor សម្រាប់មុខវិជ្ជា AP នីមួយៗ។',
    },
    links: roadToA5,
  },
  {
    id: 'khan-academy',
    icon: 'K',
    color: 'green',
    title: { en: 'Khan Academy', km: 'Khan Academy' },
    description: {
      en: 'Free video lessons and practice for AP courses and the SAT.',
      km: 'វីដេអូមេរៀន និងលំហាត់ឥតគិតថ្លៃ សម្រាប់មុខវិជ្ជា AP និង SAT។',
    },
    links: [
      { title: 'Official Digital SAT Prep', source: 'Khan Academy', citeTitle: 'Official SAT® Prep', description: 'Official SAT practice built with College Board, with lessons for every skill on the test.', href: 'https://www.khanacademy.org/test-prep/digital-sat' },
      { title: 'AP Calculus AB', source: 'Khan Academy', citeTitle: 'AP®/College Calculus AB', description: 'Limits, derivatives, and integrals, with practice for each unit.', href: 'https://www.khanacademy.org/math/ap-calculus-ab' },
      { title: 'AP Calculus BC', source: 'Khan Academy', citeTitle: 'AP®/College Calculus BC', description: 'Everything in AB plus series, parametric, polar, and vector topics.', href: 'https://www.khanacademy.org/math/ap-calculus-bc' },
      { title: 'AP Statistics', source: 'Khan Academy', citeTitle: 'AP®/College Statistics', description: 'Data, probability, sampling, and inference, unit by unit.', href: 'https://www.khanacademy.org/math/ap-statistics' },
      { title: 'AP Physics 1', source: 'Khan Academy', citeTitle: 'AP®/College Physics 1', description: 'Kinematics, forces, energy, momentum, and rotation.', href: 'https://www.khanacademy.org/science/ap-college-physics-1' },
      { title: 'AP Chemistry', source: 'Khan Academy', citeTitle: 'AP®/College Chemistry', description: 'Atomic structure, bonding, reactions, equilibrium, and thermodynamics.', href: 'https://www.khanacademy.org/science/ap-chemistry-beta' },
      { title: 'AP Biology', source: 'Khan Academy', citeTitle: 'AP®/College Biology', description: 'Cells, genetics, evolution, and ecology, aligned to the AP units.', href: 'https://www.khanacademy.org/science/ap-biology' },
      { title: 'AP Microeconomics', source: 'Khan Academy', citeTitle: 'AP®/College Microeconomics', description: 'Supply and demand, market structures, and factor markets.', href: 'https://www.khanacademy.org/economics-finance-domain/ap-microeconomics' },
      { title: 'AP Computer Science Principles', source: 'Khan Academy', citeTitle: 'AP®/College Computer Science Principles', description: 'Data, algorithms, programming, networks, and the impact of computing.', href: 'https://www.khanacademy.org/computing/ap-computer-science-principles' },
    ],
  },
  {
    id: 'ap',
    icon: 'AP',
    color: 'purple',
    title: { en: 'AP exam resources', km: 'ធនធានប្រឡង AP' },
    description: {
      en: 'Official College Board material first, then the review sites and channels students use most.',
      km: 'ឯកសារផ្លូវការរបស់ College Board ជាមុនសិន បន្ទាប់មកគេហទំព័ររំលឹកមេរៀន និងប៉ុស្តិ៍ដែលសិស្សប្រើច្រើនបំផុត។',
    },
    links: [
      { title: 'AP Students course pages', source: 'College Board', citeTitle: 'AP Courses and Exams', description: 'Exam format, dates, and past free-response questions with scoring guidelines for every AP course.', href: 'https://apstudents.collegeboard.org/courses' },
      { title: 'AP Classroom', source: 'College Board', citeTitle: 'My AP', description: 'AP Daily videos and topic questions assigned by your teacher.', href: 'https://myap.collegeboard.org/' },
      { title: 'Fiveable', source: 'Fiveable', format: 'Website', description: 'Unit study guides and cram sessions for most AP subjects.', href: 'https://fiveable.me/' },
      { title: 'Knowt', source: 'Knowt', format: 'Website', description: 'Flashcards, notes, and practice questions, including AP sets.', href: 'https://knowt.com/' },
      { title: "Heimler's History", source: 'YouTube', author: "Heimler's History", citeTitle: 'Home', format: 'YouTube channel', description: 'Review videos for the AP history and government courses.', href: 'https://www.youtube.com/@heimlershistory' },
      { title: 'Bozeman Science', source: 'YouTube', author: 'Paul Andersen', citeAuthor: 'Andersen, P. [Bozeman Science]', citeTitle: 'Home', format: 'YouTube channel', description: 'Clear explainer videos for AP Biology, Chemistry, Physics, and Environmental Science.', href: 'https://www.youtube.com/@Bozemanscience1' },
      { title: 'The Organic Chemistry Tutor', source: 'YouTube', author: 'The Organic Chemistry Tutor', citeTitle: 'Home', format: 'YouTube channel', description: 'Worked examples for calculus, physics, and chemistry problems.', href: 'https://www.youtube.com/@TheOrganicChemistryTutor' },
      { title: 'Skew The Script AP Stats', source: 'Skew The Script', citeTitle: 'Classic AP Stats Lessons', description: 'A free AP Statistics curriculum with slides and real-world lessons.', href: 'https://skewthescript.org/ap-stats-curriculum' },
      { title: 'r/APStudents', source: 'Reddit', format: 'Online forum', description: 'Student community with study tips, resource lists, and exam discussion.', href: 'https://www.reddit.com/r/APStudents/' },
    ],
  },
  {
    id: 'sat',
    icon: 'SAT',
    color: 'blue',
    title: { en: 'SAT resources', km: 'ធនធាន SAT' },
    description: {
      en: 'Official practice for the digital SAT. Pair these with the MegaDocs SAT tips.',
      km: 'លំហាត់ផ្លូវការសម្រាប់ SAT ឌីជីថល។ ប្រើជាមួយគន្លឹះ SAT របស់ MegaDocs។',
    },
    links: [
      { title: 'Bluebook', source: 'College Board', citeTitle: 'Bluebook Digital Testing', description: 'The app you take the SAT in. It has full-length adaptive practice tests.', href: 'https://bluebook.collegeboard.org/' },
      { title: 'SAT Suite Educator Question Bank', source: 'College Board', description: 'Official questions you can filter by section, skill, and difficulty.', href: 'https://satsuiteeducatorquestionbank.collegeboard.org/' },
      { title: 'SAT practice and preparation', source: 'College Board', citeTitle: 'SAT Suite Practice and Preparation', description: 'Official practice tests, sample questions, and the test structure.', href: 'https://satsuite.collegeboard.org/practice' },
      { title: 'Desmos Graphing Calculator', source: 'Desmos', citeTitle: 'Graphing Calculator', description: 'The same graphing calculator built into Bluebook. Practise with it before test day.', href: 'https://www.desmos.com/calculator' },
      { title: 'r/Sat', source: 'Reddit', format: 'Online forum', description: 'Student community for SAT strategy, score reports, and study plans.', href: 'https://www.reddit.com/r/Sat/' },
    ],
  },
  {
    id: 'general',
    icon: '✦',
    color: 'peach',
    title: { en: 'Free textbooks and courses', km: 'សៀវភៅ និងវគ្គសិក្សាឥតគិតថ្លៃ' },
    description: {
      en: 'Full textbooks and university courses to go deeper than an exam guide.',
      km: 'សៀវភៅពេញលេញ និងវគ្គសិក្សាសាកលវិទ្យាល័យ ដើម្បីរៀនឲ្យស៊ីជម្រៅជាងមគ្គុទ្ទេសក៍ប្រឡង។',
    },
    links: [
      { title: 'OpenStax', source: 'Rice University', description: 'Free, peer-reviewed textbooks for math, science, and social science, including AP editions.', href: 'https://openstax.org/subjects' },
      { title: 'MIT OpenCourseWare', source: 'MIT', description: 'Lectures, notes, and problem sets from real MIT courses.', href: 'https://ocw.mit.edu/' },
      { title: 'CrashCourse', source: 'YouTube', author: 'CrashCourse', citeTitle: 'Home', format: 'YouTube channel', description: 'Fast, friendly video series on history, science, economics, and more.', href: 'https://www.youtube.com/@crashcourse' },
    ],
  },
  {
    id: 'hack-club',
    icon: 'H',
    color: 'green',
    title: { en: 'Hack Club', km: 'Hack Club' },
    description: {
      en: 'Free coding projects from Hack Club, a nonprofit for teenagers who like to make things.',
      km: 'គម្រោងសរសេរកូដឥតគិតថ្លៃពី Hack Club ដែលជាអង្គការមិនរកប្រាក់ចំណេញ សម្រាប់យុវវ័យដែលចូលចិត្តបង្កើតស្នាដៃ។',
    },
    links: [
      { title: 'Hack Club Jams', source: 'Hack Club', citeTitle: 'Jams', description: 'Project tutorials on websites, games, AI, 3D, and circuit boards. Filter by topic, difficulty, or length.', href: 'https://jams.hackclub.com/' },
      { title: 'Hack Club Workshops', source: 'Hack Club', description: 'Step-by-step coding tutorials to follow at your own pace, from a first website to machine learning.', href: 'https://workshops.hackclub.com/' },
    ],
  },
];

export const resourceGroups = groups.filter((group) => group.links.length > 0);
