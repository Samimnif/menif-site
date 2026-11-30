// Lists pages that exist in one language but not another.
// Run: npm run check:i18n   (also runs before every build; warns, doesn't fail)
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = 'src/content/pages';
const langs = readdirSync(root).filter((d) => statSync(join(root, d)).isDirectory());

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
  });

const byLang = Object.fromEntries(langs.map((l) => [l, new Set(walk(join(root, l)).map((p) => relative(join(root, l), p)))]));
const allPages = new Set(Object.values(byLang).flatMap((s) => [...s]));

let missing = 0;
for (const page of [...allPages].sort()) {
  const lacking = langs.filter((l) => !byLang[l].has(page));
  if (lacking.length) {
    missing++;
    console.warn(`⚠  ${page} — missing in: ${lacking.join(', ')}`);
  }
}
console.log(missing ? `${missing} page(s) need translation.` : `✓ All ${allPages.size} pages exist in ${langs.join(', ')}.`);
