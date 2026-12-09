/**
 * Central titles/descriptions for high-traffic routes.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Overwatch 2 Hacks and Cheats for PC',
    description:
      'Get Overwatch 2 hacks and cheats for PC, featuring aimbot, player ESP, wallhack and other gameplay features. Explore available products, Windows compatibility and setup guides.',
  },
  '/products/overwatch-2-hacks/': {
    title: 'Buy Overwatch 2 Hacks | OW2 Cheats & Utilities',
    description:
      'Buy overwatch 2 cheats and utilities—Lite ESP, Pro aimbot, Elite OW2 hacks, HWID tools, and skin preview at overwatch2hacks.net.',
  },
  '/products/overwatch-2-hacks/elite/': {
    title: 'Best Overwatch 2 Cheats | Elite OW2 Hacks',
    description:
      'Best overwatch 2 hacks in one Elite package—full aimbot suite, overwatch 2 ESP, wallhack, and misc modules for PC.',
  },
  '/products/overwatch-2-hacks/lite/': {
    title: 'Overwatch 2 ESP Download | Lite Wallhack Hacks',
    description:
      'Overwatch 2 ESP download path on Lite tier—overwatch 2 wallhack and hero tracking for PC competitive play.',
  },
  '/products/overwatch-2-hacks/pro/': {
    title: 'Overwatch 2 Aimbot Download | Pro OW2 Cheats',
    description:
      'Overwatch 2 aimbot download with ESP included—OW2 cheats Pro tier overwatch 2 cheat software for PC.',
  },
  '/products/overwatch-2-hacks/hwid-spoofer/': {
    title: 'HWID Spoofer Utility | Overwatch2Hacks',
    description:
      'PC hardware utility for players using overwatch 2 hacks—portal setup and checkout at overwatch2hacks.net.',
  },
  '/products/overwatch-2-hacks/unlock-all/': {
    title: 'Overwatch 2 Skin Changer Utility',
    description:
      'Cosmetic preview utility for Overwatch 2 PC—listed with overwatch 2 cheats and OW2 hack tiers.',
  },
  '/products/overwatch-2-hacks/ugc/': {
    title: 'UGC Account Workflow Utility',
    description:
      'Account workflow tools for PC players—companion utilities alongside overwatch 2 cheat software products.',
  },
  '/products/overwatch-2-hacks/utilities/': {
    title: 'OW2 Utilities | HWID, UGC & Skin Tools',
    description:
      'Utilities that pair with overwatch 2 hacks—HWID, UGC, and skin preview next to OW2 cheats tiers.',
  },
  '/blog/': {
    title: 'Overwatch 2 Hacks Guides | OW2 Cheats Blog',
    description:
      'Guides for overwatch 2 aimbot, overwatch 2 ESP, wallhack setup, and buy overwatch 2 cheats workflows on PC.',
  },
  '/forum/': {
    title: 'Overwatch 2 Community Forum | OW2 Hacks',
    description:
      'Discuss overwatch 2 cheats setup, OW2 hack modules, heroes, and guides with the overwatch2hacks.net community.',
  },
  '/faq/': {
    title: 'Overwatch 2 Hacks FAQ | OW2 Cheats & Products',
    description:
      'FAQ for overwatch 2 hacks—available tiers, ESP, aimbot features, Windows PC compatibility, and the full product collection at overwatch2hacks.net.',
  },
  '/terms/': {
    title: 'Terms & Conditions | Overwatch2Hacks',
    description:
      'License and use terms for overwatch 2 hacks and OW2 cheat software sold through overwatch2hacks.net.',
  },
  '/privacy/': {
    title: 'Privacy Policy | Overwatch2Hacks',
    description:
      'How overwatch2hacks.net handles analytics, cookies, and contact data when you browse or request support.',
  },
  '/about/': {
    title: 'About Overwatch2Hacks | OW2 Cheats Resource',
    description:
      'What Overwatch2Hacks publishes: overwatch 2 hacks tiers, utilities, guides, and OW2 cheat software notes for PC.',
  },
  '/support/': {
    title: 'Support | Overwatch2Hacks',
    description:
      'Get help with overwatch 2 cheat software setup, checkout, and loader questions for OW2 hacks on PC.',
  },
  '/cheats/': {
    title: 'Overwatch 2 Cheats Tiers | OW2 Hacks',
    description:
      'Compare overwatch 2 cheats Lite, Pro, and Elite—overwatch 2 hacks aimbot and ESP tiers for PC.',
  },
  '/cheats/compare/': {
    title: 'Compare Overwatch 2 Hacks | Lite Pro Elite',
    description:
      'Side-by-side overwatch 2 hacks tiers—ESP, aimbot, and full OW2 cheats feature comparison for PC.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}