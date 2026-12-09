import fs from 'node:fs';

const postsPath = 'src/data/blog/posts.ts';
const raw = fs.readFileSync(postsPath, 'utf8');

const blockRe =
  /\{\s*tag:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?slug:\s*"([^"]+)"[\s\S]*?desc:\s*"([^"]+)"[\s\S]*?date:\s*"([^"]+)"[\s\S]*?readTime:\s*"([^"]+)"([\s\S]*?)\n    body:/g;

const posts = [];
let m;
while ((m = blockRe.exec(raw)) !== null) {
  const extra = m[7];
  posts.push({
    tag: m[1],
    title: m[2],
    slug: m[3],
    desc: m[4],
    date: m[5],
    readTime: m[6],
    featured: /featured:\s*true/.test(extra),
  });
}

const items = posts.map((p) => {
  const lines = [
    '      {',
    `        tag: ${JSON.stringify(p.tag)},`,
    `        title: ${JSON.stringify(p.title)},`,
    `        slug: ${JSON.stringify(p.slug)},`,
    `        image: blogPostImage(${JSON.stringify(p.slug)}),`,
    `        desc: ${JSON.stringify(p.desc)},`,
    `        date: ${JSON.stringify(p.date)},`,
    `        readTime: ${JSON.stringify(p.readTime)},`,
  ];
  if (p.featured) lines.push('        featured: true,');
  lines.push('      },');
  return lines.join('\n');
});

const block = `    items: [\n${items.join('\n')}\n    ],`;

const enPath = 'src/i18n/en.ts';
let en = fs.readFileSync(enPath, 'utf8');
const replaced = en.replace(
  /(  blog: \{[\s\S]*?)    items: \[[\s\S]*?\n    \],(\n  \},\n  toolkit:)/,
  `$1${block}$2`,
);
if (replaced === en) {
  console.error('Could not find blog.items block in en.ts');
  process.exit(1);
}
fs.writeFileSync(enPath, replaced);
console.log(`Synced ${posts.length} blog items into en.ts`);