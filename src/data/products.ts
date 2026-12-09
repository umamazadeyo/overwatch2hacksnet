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
  ugc: [
    'overwatch-2-loader-troubleshooting',
    'overwatch-2-hwid-utility-pc',
    'how-to-buy-overwatch-2-hacks',
  ],
  'unlock-all': [
    'overwatch-2-skin-changer-guide',
    'overwatch-2-cheats-features-guide',
    'overwatch-2-stream-overlay-setup',
  ],
};

const productBase = '/products/overwatch-2-hacks/';

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Check the live banner on overwatch2hacks.net and Discord #status before purchase—especially after an Overwatch 2 client update.',
  },
  {
    num: '02',
    title: 'Choose your access tier',
    desc: 'Select Lite, Pro, Elite, or a utility that matches your goal. Review the feature list on each product page before checkout.',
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
    captionDesc: 'Local cosmetic preview via Skin Changer—client-side only.',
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
      text: 'Overwatch 2 Lite is built for players who want ESP and wallhack first. Knowing enemy positions, ultimate charge, and health readouts wins more fights than guessing—Lite delivers that stack without aimbot modules.',
    },
    { type: 'h2', text: 'Awareness-first tier' },
    {
      type: 'p',
      text: 'Lite skips aimbot and misc automation entirely. Your inputs stay yours while ESP, wallhack, and stream-friendly overlays keep you informed. Stream overlay modes hide ESP from common capture tools for content creators.',
    },
  ],
  pro: [
    {
      type: 'p',
      text: 'Overwatch 2 Pro is the sweet spot for competitive grinders. Aimbot, trigger assist, and smoothing sit on top of every Lite module—tune FOV and delay sliders using portal presets before your first ranked queue.',
    },
    { type: 'h2', text: 'Aimbot plus ESP combined' },
    {
      type: 'p',
      text: 'Pro inherits Lite ESP and wallhack, then adds aimbot, trigger assist, per-hero profiles, and competitive presets. You see the fight before it starts and land shots with settings that stay readable at default portal values.',
    },
  ],
  elite: [
    {
      type: 'p',
      text: 'Overwatch 2 Elite is the private build for operators who want the full suite—every Lite and Pro module, misc automation, Skin Changer, and priority patch delivery. Limited slots keep builds maintainable and patch cycles fast.',
    },
    { type: 'h2', text: 'Full OW2 hacks workflow' },
    {
      type: 'p',
      text: 'Elite power deserves disciplined profiles. Test in the Practice Range, start with portal conservative presets, and scale up over several sessions—not one slider sweep. Discord staff help Elite users tune before competitive queues.',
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
      text: 'Lite license holders can upgrade to Pro or Elite through the portal without losing config backups. Compare tiers on the main product hub or read the Lite vs Pro guide in the blog.',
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
      text: 'Pro is the most popular tier at overwatch2hacks.net—enough firepower for ranked and Quick Play without Elite slot limits. Pair with our aimbot competitive guide before your first session.',
    },
  ],
  elite: [
    { type: 'h2', text: 'Full suite and misc' },
    {
      type: 'p',
      text: 'All Lite and Pro modules, misc automation, Skin Changer, full wallhack suite, and priority patch queue. Use Practice Range testing before competitive—Elite includes more toggles than Lite or Pro alone.',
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
  ugc: [
    { type: 'h2', text: 'What UGC covers' },
    {
      type: 'p',
      text: 'UGC (User Governance Control) is an account workflow utility for Battle.net appeals and recovery steps. Build custom workflows, automate repeatable tasks, and track case status from one dashboard.',
    },
    { type: 'h2', text: 'Realistic expectations' },
    {
      type: 'p',
      text: 'UGC organizes evidence and follow-ups—it does not bypass platform review. Pair with HWID utility when hardware identifiers need rotation, or follow portal guidance for account recovery paths.',
    },
  ],
  'unlock-all': [
    { type: 'h2', text: 'Local preview only' },
    {
      type: 'p',
      text: 'Cosmetics display on your client for testing and content creation. Other players in your lobby see your actual inventory, not preview skins.',
    },
    { type: 'h2', text: 'Included with Elite' },
    {
      type: 'p',
      text: 'Skin Changer ships inside the Elite tier. Buy standalone here if you want cosmetic preview without full combat modules.',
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
        'Overwatch 2 Lite focuses on ESP, wallhack, ultimate tracking, and stream-friendly overlays—everything you need to read fights without aimbot modules. Settings are grouped in the portal so you can tune distance, colors, and capture modes before your first queue.',
        'Lite is the entry path for Competitive and Quick Play players who want wallhack and ESP with minimal module sprawl. No aimbot, no misc bots—just readable overlays maintained every patch at overwatch2hacks.net.',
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
        'Overwatch 2 Pro adds aimbot, trigger assist, and hero profiles on top of every Lite module. Smoothing, FOV, and activation keys live in one aimbot tab—tuned for competitive lobbies when you start with portal presets.',
        'Pro is the most popular tier: enough assist for ranked and Quick Play without Elite slot limits. Per-hero profiles keep hitscan and projectile heroes separated so you are not fighting one global slider.',
      ],
    },
  },
  elite: {
    images: slide('gpAutoKill', 'gpFarmBot', 'gpSkinChanger'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: ow2SystemRequirements,
    fullFeatures: [
      'All Lite + Pro modules',
      'Misc automation suite',
      'Full wallhack suite',
      'Skin Changer',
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
        'Overwatch 2 Elite is the private build with misc automation, Skin Changer, full wallhack, and priority patch delivery. Every Lite and Pro module is included—no caps, no upsells inside the loader.',
        'Elite slots are limited so patch cycles stay fast and builds stay maintainable. Direct dev support in Discord helps you tune conservative profiles before competitive play. Check the status banner on overwatch2hacks.net before purchase.',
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
  ugc: {
    images: slide('gpMapHack', 'gpHeroEsp', 'gpZoomHack'),
    goodToKnow:
      'Gather order email, Battle.net account details, and restriction screenshots before opening a ticket. UGC structures appeals—it does not bypass platform review.',
    limitations:
      'UGC does not guarantee account restoration. Results vary by case type. Some restrictions may require a new account path instead of appeal.',
    systemRequirements: [
      { icon: 'reqMailOrder', text: 'Order email used at checkout on overwatch2hacks.net.' },
      { icon: 'reqShieldAccount', text: 'Account details and restriction notification if available.' },
      { icon: 'reqWifiPortal', text: 'Internet access for Discord support and case dashboard.' },
    ],
    fullFeatures: [
      'Custom appeal workflows',
      'Restriction dispute automation',
      'Case documentation templates',
      'Status tracking dashboard',
      'Identity verification guide',
      'Evidence upload structure',
      'Timeline tracker',
      'Follow-up response templates',
      'Multi-platform support',
    ],
    overview: {
      title: 'Built around account recovery and appeal workflows',
      paragraphs: [
        'UGC (User Governance Control) helps you run structured appeal workflows and account recovery steps from the operator portal.',
        'Build custom dispute paths, track case status, and rebuild your presence with restriction-management tools. Support walks you through each step via Discord when you need hands-on help.',
      ],
    },
  },
  'unlock-all': {
    images: slide('gpSkinChanger', 'gpHeroEsp', 'gpMapHack'),
    goodToKnow:
      'Skin Changer previews cosmetics locally on your client. Other players in your lobby see your real inventory—not preview skins. Included with Elite tier.',
    limitations:
      'Local preview only—does not modify Battle.net store state. Other players cannot see previewed legendary or mythic skins.',
    systemRequirements: ow2SystemRequirements,
    fullFeatures: [
      'Hero skin swap',
      'Weapon skin preview',
      'Spray & highlight preview',
      'Loadout favorites export',
      'Searchable cosmetic catalog',
      'Elite bundle compatibility',
    ],
    overview: {
      title: 'Built around a local cosmetic preview workflow',
      paragraphs: [
        'Skin Changer lets you browse hero skins, weapon finishes, and highlights locally in Overwatch 2—searchable catalog, favorites, and loadout export without modifying live Battle.net purchases.',
        'Cosmetics display on your client for testing and content creation. Other players see your actual inventory, not preview skins. Included with Elite; available standalone for cosmetic preview without combat modules.',
      ],
    },
  },
};

function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayName =
      cheat.name === 'Lite' ? 'Overwatch 2 Lite' : cheat.name === 'Pro' ? 'Overwatch 2 Pro' : 'Overwatch 2 Elite';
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
    });
}

export const productPages: ProductPage[] = [...buildTierPages(), ...buildUtilityPages()];

export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides = slide(
  'gpMapHack',
  'gpScripts',
  'gpZoomHack',
  'gpSkinChanger',
  'gpAutoKill',
  'gpFarmBot',
  'gpHeroEsp',
);

export const productHub = {
  path: productBase,
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    'Overwatch 2 hacks tiers—Lite, Pro, Elite—plus HWID, UGC, and Skin Changer utilities for Battle.net PC.',
  buyUrl: checkoutPath('ow2'),
};