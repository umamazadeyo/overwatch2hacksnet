import fs from 'node:fs';

const files = process.argv.slice(2);
const needles = ['Skin Changer', 'UGC', 'unlock-all', 'Overwatch 2 Lite', 'Overwatch 2 Pro', 'Overwatch 2 Elite'];

for (const file of files) {
  const h = fs.readFileSync(file, 'utf8');
  console.log('\n===', file, '===');
  for (const s of needles) {
    const n = h.split(s).length - 1;
    if (n) console.log(s, n);
  }
  const titles = [...h.matchAll(/data-slot="card-title"[^>]*>([^<]+)/g)].map((m) => m[1].trim());
  if (titles.length) console.log('card-title:', [...new Set(titles)].join(' | '));
}