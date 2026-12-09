import fs from 'node:fs';

/** Plain-language pass — keeps length, drops jargon. */
export function simplifyText(text) {
  if (!text || typeof text !== 'string') return text;

  let t = text;

  const removePhrases = [
    /\[UGC\]\([^)]+\)[^.]*\./gi,
    /\[Skin Changer\]\([^)]+\)[^.]*\./gi,
    /\[utilities hub\]\([^)]+\)[^.]*\./gi,
    /HWID Spoofer, UGC, and (standalone )?Skin Changer[^.]*\./gi,
    /HWID, UGC, and Skin Changer[^.]*\./gi,
    /plus standalone utilities on the \[utilities hub\][^.]*\./gi,
    /Standalone Skin Changer[^.]*\./gi,
    /Skin Changer \(in-suite\)/gi,
    /, Skin Changer,/gi,
    / and Skin Changer/gi,
    /Skin Changer and /gi,
    /misc automation, Skin Changer/gi,
    /Skin Changer utility[^.]*\./gi,
  ];
  for (const re of removePhrases) t = t.replace(re, (m) => {
    if (m.includes('Skin Changer (')) return '';
    if (m.startsWith(' and Skin')) return '';
    if (m.startsWith(', Skin')) return '';
    return '';
  });

  const pairs = [
    [/This guide covers/gi, 'This page explains'],
    [/operators comparing/gi, 'players comparing'],
    [/operators /gi, 'players '],
    [/Operators /g, 'Players '],
    [/operator portal/gi, 'your portal'],
    [/Operator portal/gi, 'Your portal'],
    [/external loader delivery/gi, 'loader download'],
    [/patch auto-updater/gi, 'auto update after patches'],
    [/secure checkout on-site/gi, 'checkout on the site'],
    [/secure checkout/gi, 'checkout'],
    [/gunfight assistance/gi, 'aim help'],
    [/awareness-only tooling/gi, 'ESP only'],
    [/misc automation suite/gi, 'extra tools'],
    [/priority patch delivery/gi, 'updates first'],
    [/priority patch queue/gi, 'faster updates'],
    [/conservative presets/gi, 'safe starter settings'],
    [/conservative Competitive preset/gi, 'safe ranked starter settings'],
    [/queue Competitive/gi, 'play ranked'],
    [/queuing Competitive/gi, 'playing ranked'],
    [/The sections below compare/gi, 'Below we compare'],
    [/overwatch2hacks\.net ships as external cheat software/gi, 'Our tools run outside the game'],
    [/ship as external cheat software/gi, 'run outside the game'],
    [/Battle\.net PC/gi, 'PC (Battle.net)'],
    [/workflow/gi, 'steps'],
    [/tooling/gi, 'tools'],
    [/leverage/gi, 'use'],
    [/utilize/gi, 'use'],
    [/robust/gi, 'solid'],
    [/comprehensive/gi, 'full'],
    [/Additionally,/gi, 'Also,'],
    [/Furthermore,/gi, 'Also,'],
    [/In order to/gi, 'To'],
    [/prior to/gi, 'before'],
    [/subsequently/gi, 'then'],
    [/implementation/gi, 'setup'],
    [/functionality/gi, 'features'],
    [/landscape/gi, 'options'],
    [/evaluate overwatch 2 hacks before checkout/gi, 'pick a tier before you buy'],
    [/disciplined profiles/gi, 'careful settings'],
    [/module sprawl/gi, 'too many menus'],
    [/readable at default portal values/gi, 'easy to read with default settings'],
    [/three cheat tiers—Lite, Pro, and Elite—plus standalone utilities[^.]*\./gi,
      'three tiers: Lite, Pro, and Elite. Lite is ESP. Pro adds aimbot. Elite is everything.'],
    [/Elite layers misc automation, expanded wallhack controls, and priority patch delivery/gi,
      'Elite adds extra tools, more wallhack options, and faster updates'],
    [/Lite focuses on vision\. Pro adds aimbot, trigger assist, and per-hero profiles\./gi,
      'Lite shows enemies on screen. Pro adds aimbot, trigger help, and settings per hero.'],
    [/None of those labels change the checkout flow: you complete checkout on the site, then unlock the your portal/gi,
      'Checkout is the same for every tier. Pay on the site, then open your portal.'],
    [/then unlock the your portal/gi, 'then open your portal'],
    [/visible check/gi, 'visible check'],
  ];

  for (const [from, to] of pairs) t = t.replace(from, to);

  t = t.replace(/\s{2,}/g, ' ').replace(/ \./g, '.').replace(/,,/g, ',').trim();
  return t;
}

function processJsonTextFields(filePath) {
  let raw = fs.readFileSync(filePath, 'utf8');
  const out = raw.replace(/"text": "((?:\\.|[^"\\])*)"/g, (_m, inner) => {
    let decoded;
    try {
      decoded = JSON.parse(`"${inner}"`);
    } catch {
      return _m;
    }
    const next = simplifyText(decoded);
    if (next === decoded) return _m;
    return `"text": ${JSON.stringify(next)}`;
  });
  if (out !== raw) {
    fs.writeFileSync(filePath, out);
    console.log('Simplified text fields in', filePath);
  }
}

function processDescFields(filePath) {
  let raw = fs.readFileSync(filePath, 'utf8');
  const out = raw.replace(/desc: "((?:\\.|[^"\\])*)"/g, (_m, inner) => {
    let decoded;
    try {
      decoded = JSON.parse(`"${inner}"`);
    } catch {
      return _m;
    }
    const next = simplifyText(decoded);
    if (next === decoded) return _m;
    return `desc: ${JSON.stringify(next)}`;
  });
  if (out !== raw) fs.writeFileSync(filePath, out);
}

for (const f of ['src/data/blog/commercialPosts.ts', 'src/data/blog/posts.ts']) {
  processJsonTextFields(f);
  processDescFields(f);
}