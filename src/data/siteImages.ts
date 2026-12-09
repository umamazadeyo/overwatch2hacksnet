/** Overwatch / Zadeyo assets under public/images/blog (no responsive width variants). */
const blog = '/images/blog';

export const SITE_FAVICON = `${blog}/owfavicon.png`;

export const blogAssets = {
  overwatch1: `${blog}/overwatch1.webp`,
  overwatch2: `${blog}/overwatch2.webp`,
  overwatch3: `${blog}/overwatch3.webp`,
  overwatch4: `${blog}/overwatch4.webp`,
  worldvfxBan: `${blog}/worldvfx-cheating-in-overwatch-but-i-just-cant-get-banned-1itw0vkptt0-1058x595-1.webp`,
  crispCourtyard: `${blog}/crisp-gold-sight-sci-fi-courtyard-1.webp`,
  icyHangar: `${blog}/icy-hangar-training-bay-hud.webp`,
  havanaPayload: `${blog}/havana-night-payload-showdown.webp`,
  zadeyoVisuals: `${blog}/zadeyo-overwatch2-1-visuals.webp`,
  zadeyoAimbot: `${blog}/zadeyo-overwatch2-2-aimbot.webp`,
  zadeyoMisc: `${blog}/zadeyo-overwatch2-3-misc.webp`,
} as const;

/** Default social / hero imagery */
export const DEFAULT_HERO_IMAGE = blogAssets.zadeyoVisuals;

/** Product & homepage gallery sources */
export const productGalleryImages = {
  mapAwareness: blogAssets.havanaPayload,
  scripts: blogAssets.zadeyoAimbot,
  zoom: blogAssets.crispCourtyard,
  skinPreview: blogAssets.overwatch3,
  autoKill: blogAssets.zadeyoAimbot,
  farmBot: blogAssets.zadeyoMisc,
  heroEsp: blogAssets.zadeyoVisuals,
} as const;

export const blogPostImageBySlug: Record<string, string> = {
  'overwatch-2-hacks-getting-started': blogAssets.overwatch1,
  'overwatch-2-hack-tuning-tips': blogAssets.overwatch2,
  'how-to-use-overwatch-2-cheat-software': blogAssets.overwatch3,
  'overwatch-2-cheats-features-guide': blogAssets.zadeyoVisuals,
  'overwatch-2-hacks-for-pc-loader': blogAssets.overwatch4,
  'overwatch-2-lite-vs-pro': blogAssets.zadeyoMisc,
  'overwatch-2-elite-tier-guide': blogAssets.zadeyoAimbot,
  'overwatch-2-aimbot-competitive': blogAssets.zadeyoAimbot,
  'overwatch-2-esp-wallhack-setup': blogAssets.havanaPayload,
  'overwatch-2-wallhack-vision-settings': blogAssets.crispCourtyard,
  'overwatch-2-skin-changer-guide': blogAssets.overwatch3,
  'overwatch-2-patch-day-checklist': blogAssets.icyHangar,
  'overwatch-2-hwid-utility-pc': blogAssets.worldvfxBan,
  'how-to-buy-overwatch-2-hacks': blogAssets.overwatch2,
  'overwatch-2-aimbot-hero-profiles': blogAssets.zadeyoAimbot,
  'overwatch-2-loader-troubleshooting': blogAssets.icyHangar,
  'overwatch-2-external-cheat-software': blogAssets.zadeyoMisc,
  'overwatch-2-stream-overlay-setup': blogAssets.zadeyoVisuals,
  'best-overwatch-2-hacks-comparing-options': blogAssets.overwatch1,
  'where-to-buy-overwatch-2-hacks-pc': blogAssets.overwatch2,
  'overwatch-2-cheats-choosing-features': blogAssets.overwatch3,
  'overwatch-2-aimbot-comparing-options': blogAssets.overwatch4,
  'overwatch-2-esp-exploring-features': blogAssets.zadeyoVisuals,
  'overwatch-2-wallhack-product-features': blogAssets.zadeyoAimbot,
  'best-overwatch-2-cheats-competitive': blogAssets.zadeyoMisc,
  'overwatch-2-hacks-windows-pc-comparison': blogAssets.havanaPayload,
  'overwatch-2-aimbot-esp-combination': blogAssets.crispCourtyard,
  'overwatch-2-cheat-software-product-comparison': blogAssets.icyHangar,
  'ow2-hacks-product-options': blogAssets.overwatch1,
  'ow2-cheats-pc-comparing-tools': blogAssets.overwatch2,
  'overwatch-2-hacks-complete-product-comparison': blogAssets.overwatch3,
  'overwatch-2-cheats-find-right-product': blogAssets.overwatch4,
  'overwatch-2-hacks-features-product-options': blogAssets.zadeyoVisuals,
};

export function blogPostImage(slug: string): string {
  return blogPostImageBySlug[slug] ?? blogAssets.overwatch2;
}