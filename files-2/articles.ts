import fs from 'node:fs';
import path from 'node:path';

export type ArticleImage = { file: string | null; alt: string };

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: string;
  location: string;
  excerpt: string;
  body: string[];
  source: string;
  sourceLabel: string;
  tag: string;
  cover: string | null;
  images: ArticleImage[];
};

type RawArticle = Partial<Omit<Article, 'slug'>> & { order?: number | null };

const dir = path.join(process.cwd(), 'content', 'articles');

// "17. 01. 2018." -> timestamp (unparseable dates sort last)
function dateValue(d: string): number {
  const m = d.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
  return m ? Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : 0;
}

function load(): Article[] {
  if (!fs.existsSync(dir)) return [];
  const items = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const slug = f.replace(/\.json$/, '');
      const raw = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as RawArticle;
      const article: Article = {
        slug,
        title: raw.title ?? slug,
        date: raw.date ?? '',
        category: raw.category ?? '',
        location: raw.location ?? '',
        excerpt: raw.excerpt ?? '',
        body: raw.body ?? [],
        source: raw.source ?? '',
        sourceLabel: raw.sourceLabel ?? '',
        tag: raw.tag ?? '',
        cover: raw.cover ?? null,
        images: (raw.images ?? []).filter((i) => i && i.file),
      };
      return { article, order: raw.order ?? 999 };
    });
  // newest first; same date -> "order" (smaller first), then slug
  items.sort(
    (a, b) =>
      dateValue(b.article.date) - dateValue(a.article.date) ||
      a.order - b.order ||
      a.article.slug.localeCompare(b.article.slug)
  );
  return items.map((i) => i.article);
}

export const articles: Article[] = load();

export const categories = [
  'SVE',
  'RADIO & CONTEST',
  'DX & CONTEST',
  'RADIO TEHNIKA',
  'ZNANOST & TEHNOLOGIJA',
  'PUTOVANJA',
  'DX AKTIVNOST',
];
