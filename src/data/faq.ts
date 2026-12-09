import type { IconName } from '../components/icons/types';
import { normalizeInternalPath, productPath, ROUTES } from '../utils/path';

export type FaqTopic = 'all' | 'plans' | 'esp' | 'products' | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const productsHub = link('Products section', ROUTES.products);
const esp = link('ESP', productPath('lite'));
const aimbot = link('Aimbot', productPath('pro'));
const wallhack = link('Wallhack', productPath('elite'));
const hwid = link('HWID Spoofer', productPath('hwid-spoofer'));
const utilities = link('utilities hub', ROUTES.productsUtilities);

/** Core overwatch 2 hacks FAQ — published on /faq/ and reused site-wide. */
export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'ow2-hacks-available',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'What are the available Overwatch 2 hacks?',
    a: 'Overwatch 2 hacks are available in different configurations, with features designed around different gameplay preferences. Explore the available products on our website to compare their features and select the option that matches your requirements.',
    aHtml: `Overwatch 2 hacks are available in different configurations, with features designed around different gameplay preferences. Explore ${productsHub} to compare ${esp}, ${aimbot}, and ${wallhack}, plus ${hwid} on the ${utilities}, and select the option that matches your requirements.`,
  },
  {
    id: 'ow2-hacks-pc',
    topic: 'products',
    icon: 'faqPlatforms',
    q: 'Where can I find Overwatch 2 hacks for PC?',
    a: 'You can explore the available Overwatch 2 products directly through our website. Visit the product section to review the available options and their respective features.',
    aHtml: `You can explore overwatch 2 hacks for PC directly on overwatch2hacks.net. Visit the ${productsHub} to review ${esp}, ${aimbot}, ${wallhack}, and ${hwid} with their respective features.`,
  },
  {
    id: 'ow2-cheats-features-choose',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'What features should I look for when choosing Overwatch 2 cheats?',
    a: 'Consider the features included in each product, their configuration options, compatibility, and how they align with your individual preferences. Reviewing the available product descriptions makes it easier to compare your options.',
    aHtml: `Consider the features listed on each product page—player ESP on ${esp}, aimbot and trigger assist on ${aimbot}, and the full wallhack suite on ${wallhack}. Review configuration options, Windows compatibility, and how modules align with your preferences. Product descriptions on ${productsHub} are the comparison source before checkout.`,
  },
  {
    id: 'ow2-aimbot-esp-features',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'Are Overwatch 2 aimbot and ESP available as product features?',
    a: 'Explore our product listings to see the available targeting and player-information features. Each product page provides details about its listed capabilities.',
    aHtml: `Explore ${productsHub}: ${esp} lists hero ESP, overlays, and ultimate tracking; ${aimbot} adds aimbot, trigger assist, smoothing, and per-hero profiles on top of ESP; ${wallhack} includes the full suite. Each product page documents listed capabilities before you checkout.`,
  },
  {
    id: 'ow2-hacks-which-choose',
    topic: 'plans',
    icon: 'faqRankTiers',
    q: 'Which Overwatch 2 hacks should I choose?',
    a: 'The right choice depends on the features and configuration options you are looking for. Compare the available products and review their individual descriptions before making your selection.',
    aHtml: `The right product depends on the features you want—ESP-only on ${esp}, aimbot plus ESP on ${aimbot}, or the full wallhack suite on ${wallhack}. Compare descriptions on ${productsHub} and the Compare articles on our blog before making your selection.`,
  },
  {
    id: 'ow2-windows-compatible',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Are the Overwatch 2 products compatible with Windows PC?',
    a: 'Review the compatibility information listed on each individual product page to identify the supported operating systems and requirements.',
    aHtml: `Each product page lists system requirements—Overwatch 2 via Battle.net on supported 64-bit Windows 10 and Windows 11 builds. Open ${esp}, ${aimbot}, ${wallhack}, or ${hwid} and read the compatibility block before checkout.`,
    scopes: ['lite', 'pro', 'elite', 'hwid-spoofer'],
  },
  {
    id: 'ow2-choose-between',
    topic: 'plans',
    icon: 'faqWhichTierEsp',
    q: 'How do I choose between different OW2 cheat products?',
    a: 'Start by comparing the features, configuration options, and specifications of the available products. Select the product that most closely matches your requirements.',
    aHtml: `Start on ${productsHub}: ${esp} for vision only, ${aimbot} for aim assist, ${wallhack} for the full suite. Need a hardware reset? Use ${hwid} or the ${utilities} page.`,
  },
  {
    id: 'ow2-full-collection',
    topic: 'products',
    icon: 'faqMore',
    q: 'Where can I explore the complete Overwatch 2 product collection?',
    a: 'Visit the Products section of our website to browse the available Overwatch 2 products and access their individual descriptions.',
    aHtml: `Visit the ${productsHub} on overwatch2hacks.net to browse ESP, Aimbot, Wallhack, and ${hwid}. Each listing links to feature lists and secure checkout paths.`,
  },
];

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs;
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs;
}

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'Questions & answers',
  subtitle: 'Filter by products, plans, ESP, or setup—every answer covers overwatch 2 hacks on PC.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = ['all', 'products', 'plans', 'esp', 'setup'];

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about overwatch 2 hacks',
  subtitle: 'Answers about products, tiers, and OW2 cheat software on PC.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const general = siteFaqs.filter((f) => !f.scopes);
  const combined = kind === 'tier' ? [...scoped, ...general] : [...scoped, ...general.slice(0, 6)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function getBlogFaqs(_tag: string, slug: string): SiteFaqItem[] {
  const picks: SiteFaqItem[] = [];
  if (slug.includes('aimbot') || slug.includes('esp') || slug.includes('wallhack')) {
    picks.push(siteFaqs.find((f) => f.id === 'ow2-aimbot-esp-features')!);
    picks.push(siteFaqs.find((f) => f.id === 'ow2-cheats-features-choose')!);
  }
  if (slug.includes('buy') || slug.includes('comparing') || slug.includes('product')) {
    picks.push(siteFaqs.find((f) => f.id === 'ow2-hacks-which-choose')!);
    picks.push(siteFaqs.find((f) => f.id === 'ow2-choose-between')!);
  }
  const base = [
    siteFaqs.find((f) => f.id === 'ow2-hacks-available')!,
    siteFaqs.find((f) => f.id === 'ow2-full-collection')!,
  ];
  const merged = [...picks, ...base];
  const seen = new Set<string>();
  return merged.filter((item) => {
    if (!item || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  }).slice(0, 6);
}

export const compareRows = [
  { feature: 'Hero ESP & boxes', icon: 'comparePlayerEsp' as const, lite: true, pro: true, elite: true },
  { feature: 'Wallhack overlay', icon: 'compareWardLocator' as const, lite: true, pro: true, elite: true },
  { feature: 'Ultimate ability tracking', icon: 'compareRuneTimer' as const, lite: true, pro: true, elite: true },
  { feature: 'Stream-friendly overlay', icon: 'compareStreamproof' as const, lite: true, pro: true, elite: true },
  { feature: 'Cloud config backup', icon: 'compareCloudBackup' as const, lite: true, pro: true, elite: true },
  { feature: 'Aimbot & smoothing', icon: 'compareAutoCombo' as const, lite: false, pro: true, elite: true },
  { feature: 'Trigger assist', icon: 'compareTargetSelector' as const, lite: false, pro: true, elite: true },
  { feature: 'Per-hero aim profiles', icon: 'compareOrbwalker' as const, lite: false, pro: true, elite: true },
  { feature: 'FOV & delay tuning', icon: 'compareActivator' as const, lite: false, pro: true, elite: true },
  { feature: 'Competitive presets', icon: 'compareAbilityRadius' as const, lite: false, pro: true, elite: true },
  { feature: 'Misc automation suite', icon: 'compareAutoFarm' as const, lite: false, pro: false, elite: true },
  { feature: 'Full wallhack suite', icon: 'compareFullMapHack' as const, lite: false, pro: false, elite: true },
  { feature: 'Priority patch queue', icon: 'comparePriorityPatch' as const, lite: false, pro: false, elite: true },
  { feature: 'Direct dev Discord support', icon: 'compareDevSupport' as const, lite: false, pro: false, elite: true },
];