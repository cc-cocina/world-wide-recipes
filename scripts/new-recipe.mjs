// Usage: npm run new -- "Abuela's Tamales"
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Give the recipe a name, like: npm run new -- "Abuela\'s Tamales"');
  process.exit(1);
}
const slug = title
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const path = `src/content/recipes/${slug}.md`;
if (existsSync(path)) {
  console.error(`${path} already exists.`);
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const text = readFileSync('templates/new-recipe.md', 'utf8')
  .replace('title: My New Recipe', `title: ${JSON.stringify(title)}`)
  .replace(/added: \d{4}-\d{2}-\d{2}/, `added: ${today}`);
writeFileSync(path, text);
console.log(`Created ${path}. Open it, fill it in, then run: npm run dev`);
