import fs from 'node:fs';

const html = fs.readFileSync(process.argv[2], 'utf8');
const section = html.split('id="products"')[1]?.split('id="why-setup"')[0] ?? html;
const titles = [...section.matchAll(/hover:text-primary">([^<]+)<\/a>/g)].map((m) => m[1].trim());
console.log('Product links in products section:', titles);