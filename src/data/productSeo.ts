/** Per-product title tags and meta descriptions (unique focus, commercial intent). */
export const PRODUCT_SEO: Record<string, { title: string; description: string }> = {
  lite: {
    title: 'Overwatch 2 ESP & Wallhack | Lite OW2 Cheats',
    description:
      'Buy Overwatch 2 hacks for PC with hero ESP, wallhack overlays, and ult tracking—Lite tier overwatch 2 cheat software from overwatch2hacks.net.',
  },
  pro: {
    title: 'Overwatch 2 Aimbot Download | Pro OW2 Cheats',
    description:
      'Overwatch 2 aimbot and ESP in one Pro package—OW2 cheats with smooth aim assist, trigger tools, and wallhack for PC competitive play.',
  },
  elite: {
    title: 'Best Overwatch 2 Cheats | Elite OW2 Hacks',
    description:
      'Best overwatch 2 hacks bundle: full aimbot suite, ESP, misc modules, and priority updates—buy overwatch 2 cheats Elite tier for PC.',
  },
  'hwid-spoofer': {
    title: 'HWID Spoofer for PC | Overwatch2Hacks Utility',
    description:
      'Hardware ID utility for PC gamers switching rigs—pairs with overwatch 2 cheat software checkout and portal setup at overwatch2hacks.net.',
  },
};

export function getProductSeo(
  slug: string,
  fallback: { title: string; desc: string },
): { title: string; description: string } {
  const entry = PRODUCT_SEO[slug];
  if (entry) return entry;
  return {
    title: `${fallback.title} | Overwatch2Hacks`,
    description: fallback.desc,
  };
}