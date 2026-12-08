// One-time migration: turns the hardcoded `articles` array into one JSON file per article.
// Run from the repo root:  npx tsx scripts/migrate-articles.ts
// Delete this file afterwards.
import fs from 'node:fs';
import path from 'node:path';

// >>> ADJUST THIS IMPORT to the real path of your articles file <<<
import { articles } from '../lib/articles';

const dir = path.join(process.cwd(), 'content', 'articles');
fs.mkdirSync(dir, { recursive: true });

articles.forEach(({ slug, ...rest }, i) => {
  // "order" keeps today's order for articles that share a date
  const data = { ...rest, images: [], order: i + 1 };
  fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify(data, null, 2) + '\n', 'utf8');
});

console.log(`Wrote ${articles.length} article files to content/articles/`);
