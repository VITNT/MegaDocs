// Static index for the site-wide search dialog (src/scripts/search.ts).
import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import { resources as archiveResources } from '../data/archive';
import { gradePages } from '../data/grade-pages';
import { jomleryResources } from '../data/jomlery';
import { resourceGroups } from '../data/resources';
import { gradeKm, termKm } from '../i18n';
import type { SearchEntry } from '../scripts/search-types';

const join = (parts: (string | undefined)[]) => parts.filter(Boolean).join(' · ');

function entry(
  title: string,
  context: { en: string; km: string },
  href: string,
  extra: { titleLang?: 'km'; external?: boolean; keywords?: string } = {},
): SearchEntry {
  return {
    t: title,
    ...(extra.titleLang && { tl: extra.titleLang }),
    en: context.en,
    km: context.km,
    h: href,
    ...(extra.external && { x: 1 as const }),
    s: [title, context.en, context.km, extra.keywords].join(' ').toLowerCase(),
  };
}

export const GET: APIRoute = async () => {
  const entries: SearchEntry[] = [];

  // Site pages
  const pages: [string, string, string, string][] = [
    ['Exam Notes', 'កំណត់ចំណាំប្រឡង', '/exam-notes/', 'grade 9 10 11 12 term google docs revision'],
    ['Answer Keys: Khmer Textbooks', 'ចម្លើយសៀវភៅសិក្សាខ្មែរ', '/jomlery/', 'answer key pdf textbook'],
    ['AP Exam Study Guides', 'មគ្គុទ្ទេសក៍ប្រឡង AP', '/ap/', 'advanced placement'],
    ['Digital SAT Tips', 'គន្លឹះ SAT ឌីជីថល', '/sat/', 'reading writing math'],
    ['Study Resources', 'ធនធានសិក្សា', '/resources/', 'links khan academy college board mahadthementor'],
    ['Contribute', 'ចូលរួម', '/contribute/', 'volunteer upload pdf submit blog post google form'],
    ['BacII Grade Estimator', 'កម្មវិធីប៉ាន់ស្មាននិទ្ទេសបាក់ឌុប', '/bacii/', 'bac ii score calculator grade 12'],
  ];
  for (const [en, km, href, keywords] of pages) {
    entries.push(entry(en, { en: `Page · ${en}`, km: `ទំព័រ · ${km}` }, href, { keywords }));
  }

  for (const { title, path } of gradePages) {
    entries.push(entry(title.en, { en: 'Grade overview', km: title.km }, path));
  }

  // Exam notes
  for (const resource of archiveResources) {
    entries.push(entry(
      resource.title,
      {
        en: join(['Exam Notes', resource.grade, resource.term, resource.type, resource.subject]),
        km: join(['កំណត់ចំណាំប្រឡង', gradeKm(resource.grade), termKm(resource.term), resource.type, resource.subject]),
      },
      resource.href,
      { external: true, keywords: resource.description },
    ));
  }

  // Answer keys
  for (const resource of jomleryResources) {
    entries.push(entry(
      resource.title,
      {
        en: join(['Answer Keys', resource.grade, resource.type, resource.subject]),
        km: join(['ចម្លើយ', gradeKm(resource.grade), resource.type, resource.subject]),
      },
      resource.href,
      { external: true, titleLang: resource.titleLang === 'km' ? 'km' : undefined, keywords: `${resource.description} ${resource.filename ?? ''}` },
    ));
  }

  // AP and SAT guides, with their section headings
  const guides = [
    { collection: 'ap', base: '/ap/', label: { en: 'AP guide', km: 'មគ្គុទ្ទេសក៍ AP' } },
    { collection: 'sat', base: '/sat/', label: { en: 'SAT tips', km: 'គន្លឹះ SAT' } },
  ] as const;
  for (const guide of guides) {
    const items = (await getCollection(guide.collection)).sort((a, b) => a.data.order - b.data.order);
    for (const item of items) {
      const href = `${guide.base}${item.id}/`;
      const context = { en: join([guide.label.en, item.data.short]), km: join([guide.label.km, item.data.short]) };
      entries.push(entry(item.data.title, context, href, { keywords: item.data.summary }));
      const { headings } = await render(item);
      for (const heading of headings.filter((h) => h.depth === 2 || h.depth === 3)) {
        entries.push(entry(
          `${heading.text}`,
          { en: join([guide.label.en, item.data.title]), km: join([guide.label.km, item.data.title]) },
          `${href}#${heading.slug}`,
        ));
      }
    }
  }

  // Outside resources
  for (const group of resourceGroups) {
    for (const link of group.links) {
      entries.push(entry(
        link.title,
        { en: join(['Resources', group.title.en, link.source]), km: join(['ធនធាន', group.title.km, link.source]) },
        link.href,
        { external: true, keywords: link.description },
      ));
    }
  }

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json' },
  });
};
