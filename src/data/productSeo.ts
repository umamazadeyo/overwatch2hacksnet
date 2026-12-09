/** Per-product title tags and meta descriptions (unique focus, commercial intent). */
export const PRODUCT_SEO: Record<string, { title: string; description: string }> = {
  lite: {
    title: 'ESP for Overwatch 2 PC | Player ESP & Overlays',
    description:
      'Buy ESP for Overwatch 2 on PC—hero ESP, wallhack overlay, and ultimate tracking from overwatch2hacks.net.',
  },
  pro: {
    title: 'Aimbot for Overwatch 2 PC | ESP & Aim Assist',
    description:
      'Aimbot and ESP for Overwatch 2 on PC—smooth aim assist, trigger tools, and vision modules at overwatch2hacks.net.',
  },
  elite: {
    title: 'Wallhack for Overwatch 2 PC | Full OW2 Suite',
    description:
      'Full wallhack suite for Overwatch 2 on PC—ESP, aimbot, misc modules, and priority updates at overwatch2hacks.net.',
  },
  'hwid-spoofer': {
    title: 'HWID Spoofer for PC | Overwatch2Hacks Utility',
    description:
      'HWID Spoofer for PC when Battle.net login fails after hardware changes—pairs with OW2 cheat checkout at overwatch2hacks.net.',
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