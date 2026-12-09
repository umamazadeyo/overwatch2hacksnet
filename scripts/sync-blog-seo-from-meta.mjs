import fs from 'node:fs';

const seoSource = fs.readFileSync(new URL('../src/data/blog/seoMeta.ts', import.meta.url), 'utf8');
const metaBySlug = Object.fromEntries(
  [...seoSource.matchAll(
    /'([^']+)':\s*\{\s*heading:\s*'([^']*)',[\s\S]*?description:\s*\n\s*'([^']*)'/g,
  )].map((m) => [m[1], { heading: m[2], description: m[3] }]),
);

const postsPath = new URL('../src/data/blog/posts.ts', import.meta.url);
let posts = fs.readFileSync(postsPath, 'utf8');
for (const [slug, meta] of Object.entries(metaBySlug)) {
  const slugBlock = new RegExp(
    `slug:\\s*"${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?(?=\\n\\s*\\},)`,
    'm',
  );
  posts = posts.replace(slugBlock, (block) => {
    let next = block.replace(/title:\s*"[^"]*"/, `title: ${JSON.stringify(meta.heading)}`);
    next = next.replace(/desc:\s*"[^"]*"/, `desc: ${JSON.stringify(meta.description)}`);
    return next;
  });
}
fs.writeFileSync(postsPath, posts);

const enPath = new URL('../src/i18n/en.ts', import.meta.url);
let en = fs.readFileSync(enPath, 'utf8');
for (const [slug, meta] of Object.entries(metaBySlug)) {
  const re = new RegExp(
    `(slug:\\s*'${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'[\\s\\S]*?title:\\s*)'[^']*'`,
    'm',
  );
  en = en.replace(re, `$1${JSON.stringify(meta.heading)}`);
  const reDesc = new RegExp(
    `(slug:\\s*'${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'[\\s\\S]*?desc:\\s*)'[^']*'`,
    'm',
  );
  en = en.replace(reDesc, `$1${JSON.stringify(meta.description)}`);
}
fs.writeFileSync(enPath, en);
console.log('Synced blog SEO from seoMeta into posts.ts and en.ts');