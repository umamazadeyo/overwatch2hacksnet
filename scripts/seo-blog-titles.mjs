import fs from 'node:fs';
const seoPath = new URL('../src/data/blog/seoMeta.ts', import.meta.url);
const seoSource = fs.readFileSync(seoPath, 'utf8');
const blogSeo = Object.fromEntries(
  [...seoSource.matchAll(
    /'([^']+)':\s*\{\s*heading:\s*'([^']*)',\s*title:\s*'([^']*)',\s*description:\s*\n\s*'([^']*)'/gs,
  )].map((m) => [m[1], { heading: m[2], description: m[4] }]),
);

const postsPath = new URL('../src/data/blog/posts.ts', import.meta.url);
let content = fs.readFileSync(postsPath, 'utf8');

for (const [slug, meta] of Object.entries(blogSeo)) {
  const re = new RegExp(`(slug:\\s*"${slug}",\\s*\\n\\s*image:[^\\n]+\\n)`, 'm');
  if (!re.test(content)) {
    const re2 = new RegExp(`(slug:\\s*"${slug}",\\s*\\n\\s*title:\\s*)"[^"]*"`, 'm');
    content = content.replace(re2, `$1${JSON.stringify(meta.heading)}`);
    continue;
  }
  const blockRe = new RegExp(
    `(slug:\\s*"${slug}",\\s*\\n\\s*)title:\\s*"[^"]*"`,
    'm',
  );
  content = content.replace(blockRe, `$1title: ${JSON.stringify(meta.heading)}`);
  const descRe = new RegExp(
    `(slug:\\s*"${slug}",[\\s\\S]*?title:[^\\n]+\\n\\s*)desc:\\s*"[^"]*"`,
    'm',
  );
  content = content.replace(descRe, `$1desc: ${JSON.stringify(meta.description)}`);
}

fs.writeFileSync(postsPath, content);
console.log('Updated blog titles and descriptions from seoMeta.');