import { t } from '../i18n';
import { checkoutForSlug, checkoutPath } from '../config/checkout';
import { productGalleryImages } from './siteImages';
import type { IconName } from '../components/icons/types';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

export const productRelatedBlogSlugs: Record<string, string[]> = {
  lite: [
    'overwatch-2-esp-wallhack-setup',
    'overwatch-2-lite-vs-pro',
    'overwatch-2-wallhack-vision-settings',
    'overwatch-2-patch-day-checklist',
  ],
  pro: [
    'overwatch-2-aimbot-competitive',
    'overwatch-2-aimbot-hero-profiles',
    'overwatch-2-lite-vs-pro',
    'overwatch-2-stream-overlay-setup',
  ],
  elite: [
    'overwatch-2-elite-tier-guide',
    'overwatch-2-cheats-features-guide',
    'overwatch-2-esp-wallhack-setup',
    'overwatch-2-patch-day-checklist',
    'how-to-buy-overwatch-2-hacks',
  ],
  'hwid-spoofer': [
    'overwatch-2-hwid-utility-pc',
    'overwatch-2-loader-troubleshooting',
    'overwatch-2-patch-day-checklist',
    'overwatch-2-external-cheat-software',
  ],
};

const productBase = '/products/overwatch-2-hacks/';

/** Delisted utilities — never catalog cards, routes, checkout, or sitemap entries. */
export const RETIRED_PRODUCT_SLUGS = new Set(['ugc', 'unlock-all']);

/** Only these slugs may appear in product grids, carousels, and /go/ static paths. */
export const CATALOG_PRODUCT_SLUGS = ['lite', 'pro', 'elite', 'hwid-spoofer'] as const;

export function isRetiredProductSlug(slug: string): boolean {
  return RETIRED_PRODUCT_SLUGS.has(slug);
}

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Open overwatch2hacks.net and Discord #status. Make sure the build is online before you buy or launch—especially after a game update.',
  },
  {
    num: '02',
    title: 'Choose your product',
    desc: 'Pick ESP, Aimbot, or Wallhack. Read the feature list on each page before you pay.',
  },
  {
    num: '03',
    title: 'Contact the team',
    desc: 'Open Discord with your order email ready if you need tier advice, Battle.net PC compatibility, or portal access help.',
  },
  {
    num: '04',
    title: 'Follow guided setup',
    desc: 'Use the operator portal, current loader build, and setup guide. Test in the Practice Range, load presets, then queue your preferred mode.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'Overwatch 2 receives frequent updates. Confirm module availability on the live status panel at overwatch2hacks.net before you purchase or launch. Overlay behavior may differ in replays and spectator views after patches.';

const sharedLimitations =
  'Feature availability can change after Overwatch 2 client or Windows updates without notice. Always run the loader version listed in your portal for the current patch build.';

const ow2SystemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: 'Supported 64-bit edition of Windows 10 or Windows 11.' },
  { icon: 'reqSteam', text: 'Current Overwatch 2 client via Battle.net with latest patches applied.' },
  { icon: 'reqSettings', text: 'Administrator access for loader installation and patch updates.' },
  { icon: 'reqWifi', text: 'Stable internet connection for portal access and patch delivery.' },
  { icon: 'reqCpu', text: 'A system that meets Overwatch 2 published hardware requirements.' },
];

type GalleryKey = keyof typeof galleryRaw;

const galleryRaw = {
  gpMapHack: {
    src: productGalleryImages.mapAwareness,
    alt: 'Overwatch 2 wallhack showing enemy heroes through cover on PC',
    caption: 'Wallhack awareness',
    captionDesc: 'Enemy hero tracking, ESP boxes, and ultimate alerts during a competitive push.',
  },
  gpScripts: {
    src: productGalleryImages.scripts,
    alt: 'Overwatch 2 aimbot smoothing on hitscan hero in PC match',
    caption: 'Aimbot modules',
    captionDesc: 'Smooth aim assist with FOV and prediction tuned for hitscan and projectile heroes.',
  },
  gpZoomHack: {
    src: productGalleryImages.zoom,
    alt: 'Overwatch 2 ESP extended field of view on courtyard map',
    caption: 'ESP field of view',
    captionDesc: 'Comfortable contrast and distance readouts for positioning in team fights.',
  },
  gpSkinChanger: {
    src: productGalleryImages.skinPreview,
    alt: 'Overwatch 2 skin preview on hero loadout screen',
    caption: 'Skin preview',
    captionDesc: 'Hero loadout preview on your PC—client-side only.',
  },
  gpAutoKill: {
    src: productGalleryImages.autoKill,
    alt: 'Overwatch 2 aimbot securing final hit on low HP target',
    caption: 'Trigger assist',
    captionDesc: 'Threshold-based trigger assist for securing eliminations at the right moment.',
  },
  gpFarmBot: {
    src: productGalleryImages.farmBot,
    alt: 'Overwatch 2 misc automation module in training range',
    caption: 'Misc automation',
    captionDesc: 'Elite misc modules for movement assists and quality-of-life overlays.',
  },
  gpHeroEsp: {
    src: productGalleryImages.heroEsp,
    alt: 'Overwatch 2 ESP with hero name tags and distance readouts',
    caption: 'Hero ESP overlay',
    captionDesc: 'Hero name tags, team colors, and distance markers on the wallhack layer.',
  },
};

function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((k) => {
    const item = galleryRaw[k];
    return {
      src: item.src,
      alt: item.alt,
      caption: item.caption,
      captionDesc: item.captionDesc,
    };
  });
}

function slugFromHref(href: string): string {
  const segment = href.replace(productBase, '').replace(/^\//, '').replace(/\/$/, '');
  return segment || 'overwatch-2-hacks';
}

const tierAbout: Record<string, ProductPage['about']> = {
  lite: [
    {
      type: 'p',
      text: 'ESP is for players who only want to see enemies on screen. You get boxes, health, and ult info without aimbot.',
    },
    { type: 'h2', text: 'ESP only' },
    {
      type: 'p',
      text: 'No aimbot on this product. You still aim yourself. Turn on stream mode if you record—ESP stays on your screen but not always on the recording.',
    },
  ],
  pro: [
    {
      type: 'p',
      text: 'Aimbot includes every ESP module plus aim and trigger help. Most ranked players pick it when they want vision and aim assist together.',
    },
    { type: 'h2', text: 'Aimbot + ESP' },
    {
      type: 'p',
      text: 'Start with small FOV and higher smoothness from the default preset. Use visible check so aimbot never locks through walls. Tweak per hero in Practice Range before ranked.',
    },
  ],
  elite: [
    {
      type: 'p',
      text: 'Wallhack is the full package: ESP, aimbot, the complete wallhack suite, extra misc tools, and faster updates. Slots are limited so the team can push fixes quickly after each game patch.',
    },
    { type: 'h2', text: 'Full wallhack workflow' },
    {
      type: 'p',
      text: 'Full-suite access deserves disciplined profiles. Test in the Practice Range, start with portal conservative presets, and scale up over several sessions—not one slider sweep. Discord staff help Wallhack customers tune before competitive queues.',
    },
  ],
};

const tierBodies: Record<string, ProductPage['body']> = {
  lite: [
    { type: 'h2', text: 'Included modules' },
    {
      type: 'p',
      text: 'Hero ESP with distance and name tags, wallhack overlay, ultimate ability tracking, stream-friendly overlay hiding, and cloud config backup. Competitive and Quick Play presets ship in the portal—load before your first queue.',
    },
    { type: 'h2', text: 'Upgrade path' },
    {
      type: 'p',
      text: 'ESP license holders can upgrade to Aimbot or Wallhack through the portal without losing config backups. Compare products on the main hub or read the comparison guides in the blog.',
    },
  ],
  pro: [
    { type: 'h2', text: 'Aimbot and assist modules' },
    {
      type: 'p',
      text: 'Aimbot with smoothing and FOV caps, trigger assist, per-hero profiles, and competitive presets. Delay and smoothing sliders tune cast timing so assists stay natural—start with portal defaults, not max sliders.',
    },
    { type: 'h2', text: 'Recommended pairing' },
    {
      type: 'p',
      text: 'Aimbot is the most popular product at overwatch2hacks.net—enough for ranked and Quick Play without Wallhack slot limits. Pair with our aimbot competitive guide before your first session.',
    },
  ],
  elite: [
    { type: 'h2', text: 'Full suite and misc' },
    {
      type: 'p',
      text: 'ESP, aimbot, extra misc tools, and the full wallhack set. Test in Practice Range before ranked—this product has more toggles than ESP or Aimbot alone.',
    },
    { type: 'h2', text: 'Availability' },
    {
      type: 'p',
      text: 'Elite shows as limited slots on the status banner. Open a Discord ticket if checkout is gated—staff confirm slot availability before purchase.',
    },
  ],
};

const utilityBodies: Record<string, ProductPage['body']> = {
  'hwid-spoofer': [
    { type: 'h2', text: 'When you need it' },
    {
      type: 'p',
      text: 'Use when a fresh Battle.net login fails on one PC but works elsewhere—hardware identification changes. Read the HWID utility guide before running any spoof workflow.',
    },
    { type: 'h2', text: 'Full workflow' },
    {
      type: 'p',
      text: 'Restore point, driver cleanup, spoof application, cold reboot, identifier verification, then load conservative cheat profiles. Full checklist ships in the portal and in our HWID blog guide.',
    },
  ],
};

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  lite: {
    images: slide('gpHeroEsp', 'gpMapHack', 'gpZoomHack'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: ow2SystemRequirements,
    fullFeatures: [
      'Hero ESP & boxes',
      'Wallhack overlay',
      'Ultimate ability tracking',
      'Health & distance readouts',
      'Team color filter',
      'Stream-friendly overlay mode',
      'Competitive preset config',
      'Quick Play preset config',
      'Cloud config backup',
      'Patch auto-updater',
    ],
    overview: {
      title: 'Built around a clear Overwatch 2 awareness workflow',
      paragraphs: [
        'Lite shows who is around you: boxes, HP, ult charge, and team colors. You set max distance and colors in your portal before you play.',
        'Good first buy if you only want wallhack and ESP. No aimbot. We update Lite after each Overwatch 2 patch—check the site status banner before you launch.',
      ],
    },
  },
  pro: {
    images: slide('gpScripts', 'gpMapHack', 'gpHeroEsp'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: ow2SystemRequirements,
    fullFeatures: [
      'All Lite ESP & wallhack modules',
      'Aimbot with smoothing',
      'Trigger assist',
      'FOV and delay tuning',
      'Per-hero aim profiles',
      'Hitscan & projectile presets',
      'Competitive default presets',
      'Practice Range test profile',
      'Cloud config backup',
      'Patch auto-updater',
      'Discord operator support',
    ],
    overview: {
      title: 'Built around a clear Overwatch 2 aimbot workflow',
      paragraphs: [
        'Pro adds aimbot and trigger help on top of everything in Lite. All sliders are in one aimbot tab—start with the ranked preset, then adjust FOV and smoothness.',
        'Most players buy Pro for ranked. You can save one profile for hitscan and one for projectile heroes so you are not fighting one global slider.',
      ],
    },
  },
  elite: {
    images: slide('gpAutoKill', 'gpFarmBot', 'gpHeroEsp'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: ow2SystemRequirements,
    fullFeatures: [
      'All Lite + Pro modules',
      'Misc automation suite',
      'Full wallhack suite',
      'Priority patch queue',
      'Direct dev Discord support',
      'Elite conservative presets',
      'Cloud config backup',
      'Patch auto-updater',
      'Private slot access',
    ],
    overview: {
      title: 'Built around a full Overwatch 2 operator workflow',
      paragraphs: [
        'Elite gives you Lite, Pro, extra misc tools, full wallhack, and updates first. One license—no extra upsells inside the loader.',
        'Elite slots are limited so fixes ship fast after patches. Ask in Discord if you need help tuning safe starter settings before ranked. Check the status banner on overwatch2hacks.net before you buy.',
      ],
    },
  },
  'hwid-spoofer': {
    images: slide('gpMapHack', 'gpHeroEsp', 'gpZoomHack'),
    goodToKnow:
      'Run the compatibility scan in the portal before spoofing. Create a Windows restore point first. Verify identifiers changed after a cold reboot before launching Overwatch 2.',
    limitations:
      'Never stack two spoof tools on one machine. Shared or work PCs may not be suitable. Follow the portal guide for driver-level steps.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11 64-bit with administrator access.' },
      { icon: 'reqRestorePoint', text: 'Ability to create a system restore point before running.' },
      { icon: 'reqShieldGuide', text: 'Follow the portal setup guide before launching Overwatch 2 after spoofing.' },
      { icon: 'reqWifi', text: 'Stable connection for portal verification tools.' },
    ],
    fullFeatures: [
      'Disk serial profile tools',
      'MAC address rotation',
      'Restore point checklist',
      'Compatibility scan',
      'Driver conflict detection',
      'Post-spoof verification',
      'Identifier diff report',
      'Cold reboot guide',
      'Portal step-by-step workflow',
      'Discord recovery support',
    ],
    overview: {
      title: 'Built around a clear hardware recovery workflow',
      paragraphs: [
        'The HWID Spoofer helps Overwatch 2 players when hardware identifiers block a clean Battle.net login on one machine. Disk and MAC profile tools ship with a restore-point checklist, compatibility scan, and post-spoof verification steps.',
        'Use this path when fresh accounts fail instantly on one PC but work elsewhere. After spoof, load a conservative cheat profile from overwatch2hacks.net before queuing Competitive.',
      ],
    },
  },
};

function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayName = cheat.title;
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
    };
  });
}

function buildUtilityPages(): ProductPage[] {
  return t.products.items
    .filter((p) => p.href !== productBase)
    .map((product) => {
      const slug = slugFromHref(product.href);
      if (RETIRED_PRODUCT_SLUGS.has(slug)) return null;
      const content = productContent[slug];
      return {
        slug,
        kind: 'utility',
        badge: product.badge,
        category: product.category,
        name: product.title,
        title: product.title,
        subtitle: product.subtitle,
        desc: product.desc,
        features: product.features,
        more: product.more,
        buyUrl: checkoutForSlug(slug),
        images: content.images,
        overview: content.overview,
        acquisition: acquisitionFor(product.title),
        goodToKnow: content.goodToKnow,
        limitations: content.limitations,
        fullFeatures: content.fullFeatures,
        systemRequirements: content.systemRequirements,
        body: utilityBodies[slug] ?? [],
        relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
      };
    })
    .filter((page): page is ProductPage => page !== null);
}

const catalogSlugSet = new Set<string>(CATALOG_PRODUCT_SLUGS);

export const productPages: ProductPage[] = [...buildTierPages(), ...buildUtilityPages()].filter((p) =>
  catalogSlugSet.has(p.slug),
);

/** Cards on homepage, hub, utilities table, and JSON-LD item lists. */
export const catalogProductPages = productPages;

export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  if (isRetiredProductSlug(slug)) return undefined;
  return productPages.find((p) => p.slug === slug);
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}

export function getAllProductSlugs() {
  return catalogProductPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides = slide(
  'gpHeroEsp',
  'gpMapHack',
  'gpScripts',
  'gpZoomHack',
  'gpAutoKill',
  'gpFarmBot',
);

export const productHub = {
  path: productBase,
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    'ESP, aimbot, and wallhack overwatch 2 hacks for Battle.net PC, plus HWID Spoofer when you need it.',
  buyUrl: checkoutPath('ow2'),
};