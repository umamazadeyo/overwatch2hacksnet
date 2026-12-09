export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

export const forumCategories = [
  { name: 'General', tone: 'purple', icon: 'users' },
  { name: 'Guides & Builds', tone: 'blue', icon: 'navBlog' },
  { name: 'Patch Talk', tone: 'orange', icon: 'refresh' },
  { name: 'Community', tone: 'green', icon: 'messageCircle' },
] as const;

function guideDiscussion(input: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryTone: ForumPost['categoryTone'];
  sourceTitle: string;
  sourcePath: string;
  upvotes: number;
  answer: string;
  detail: string;
  tip: string;
}): ForumPost {
  const { answer, detail, tip, ...post } = input;
  return {
    ...post,
    author: 'guide_team',
    age: '2 days ago',
    commentsCount: 1,
    upvotes: post.upvotes ?? 14,
    flair: 'Guide Q&A',
    body: [answer, detail],
    comments: [{ author: 'guide_team', age: 'From the guide', score: 0, body: tip }],
  };
}

const additionalGuidePosts: ForumPost[] = [
  guideDiscussion({
    slug: 'what-does-ow2-esp-include',
    title: 'What does ESP include in the wallhack setup guide?',
    upvotes: 73,
    excerpt: 'Hero boxes, ultimate alerts, and team-color filters covered in the ESP walkthrough.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Overwatch 2 ESP and wallhack setup',
    sourcePath: '/blog/overwatch-2-esp-wallhack-setup/',
    answer:
      'The guide covers hero ESP, health readouts, ultimate tracking, and wallhack opacity. Exact toggles depend on Lite or Elite tier.',
    detail:
      'It recommends starting with a restrained layout and enabling only the information you can read during a team fight.',
    tip: 'Keep the overlay uncluttered: begin with core indicators, then adjust distance and colors one at a time.',
  }),
  guideDiscussion({
    slug: 'how-to-set-up-ow2-overlay',
    title: 'How should I set up the ESP overlay for the first time?',
    upvotes: 58,
    excerpt: 'Enable basic ESP in the loader, confirm in Practice Range, then tune one setting at a time.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Overwatch 2 ESP and wallhack setup',
    sourcePath: '/blog/overwatch-2-esp-wallhack-setup/',
    answer:
      'Use the setup guide to enable ESP, pick readable colors, and check that boxes do not cover your crosshair space.',
    detail:
      'Test in the Practice Range before relying on overlays in Competitive. A simple configuration beats enabling every toggle immediately.',
    tip: 'If the screen feels crowded, reduce the number of indicators before changing their size.',
  }),
  guideDiscussion({
    slug: 'what-wallhack-vision-feels-comfortable',
    title: 'What wallhack vision settings feel comfortable?',
    upvotes: 44,
    excerpt: 'The vision guide focuses on contrast and opacity without hiding payload routes.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Overwatch 2 wallhack vision settings',
    sourcePath: '/blog/overwatch-2-wallhack-vision-settings/',
    answer:
      'There is no single ideal opacity for every monitor. The guide recommends adjusting gradually and checking that choke points stay visible.',
    detail: 'Keep separate Quick Play and Competitive cloud profiles so wider ESP range does not leak into ranked presets.',
    tip: 'Change one slider at a time and play a short Practice Range session before saving.',
  }),
  guideDiscussion({
    slug: 'how-do-aimbot-delay-settings-work',
    title: 'How do smoothing sliders affect aimbot?',
    upvotes: 32,
    excerpt: 'A practical question about FOV, smoothing, and conservative Competitive tuning.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Overwatch 2 aimbot for competitive play',
    sourcePath: '/blog/overwatch-2-aimbot-competitive/',
    answer:
      'Smoothing controls how quickly assist follows targets. The guide recommends portal Competitive presets before custom values.',
    detail: 'Pair aimbot tuning with readable ESP from the wallhack setup guide so you are not adjusting blind.',
    tip: 'Note each profile you try in the portal so you can roll back to the last stable setup.',
  }),
  guideDiscussion({
    slug: 'how-to-practice-hero-aimbot-profiles',
    title: 'What is a good way to practice per-hero aimbot profiles?',
    upvotes: 29,
    excerpt: 'Use Practice Range drills per role before copying profiles to Competitive.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Overwatch 2 aimbot hero profiles',
    sourcePath: '/blog/overwatch-2-aimbot-hero-profiles/',
    answer:
      'Pick one hero role at a time—hitscan, projectile, tank, or support—and duplicate the portal preset before editing.',
    detail: 'The guide explains different FOV starting points per role so you are not using one global slider.',
    tip: 'Save cloud backups after each role feels stable.',
  }),
  guideDiscussion({
    slug: 'what-is-in-the-elite-ow2-tier',
    title: 'What additional tools are included in Elite?',
    upvotes: 67,
    excerpt: 'Misc automation, Skin Changer, and priority patches on top of Lite and Pro.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Overwatch 2 Elite tier guide',
    sourcePath: '/blog/overwatch-2-elite-tier-guide/',
    answer:
      'Elite includes every Lite and Pro module plus misc automation, Skin Changer, expanded wallhack options, and priority patch delivery.',
    detail: 'The guide suggests mastering Lite or Pro presets before enabling the full misc suite.',
    tip: 'Compare Elite features against your goals on the product page before checkout.',
  }),
  guideDiscussion({
    slug: 'how-do-lite-and-pro-differ-ow2',
    title: 'How do Lite and Pro differ in practice?',
    upvotes: 53,
    excerpt: 'Lite is ESP and wallhack; Pro adds aimbot and trigger assist.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Overwatch 2 Lite vs Pro',
    sourcePath: '/blog/overwatch-2-lite-vs-pro/',
    answer:
      'Lite focuses on ESP, wallhack, and ultimate tracking without crosshair assist. Pro adds aimbot, trigger assist, and per-hero profiles.',
    detail: 'The comparison helps you decide if awareness alone is enough or if you want gunfight modules too.',
    tip: 'Read the full Lite vs Pro article before picking a tier at checkout.',
  }),
  guideDiscussion({
    slug: 'what-to-know-about-ow2-skin-changer',
    title: 'What should I know about Skin Changer?',
    upvotes: 38,
    excerpt: 'Local cosmetic preview only—other players see your real inventory.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Overwatch 2 skin changer guide',
    sourcePath: '/blog/overwatch-2-skin-changer-guide/',
    answer:
      'Skin Changer previews cosmetics on your client for content creation and loadout testing.',
    detail: 'Follow the current portal setup steps and keep combat modules separate if you only bought the utility.',
    tip: 'Elite includes Skin Changer plus full combat modules if you want both.',
  }),
  guideDiscussion({
    slug: 'how-to-fix-ow2-loader-issues',
    title: 'What should I do if the loader will not show overlays?',
    upvotes: 24,
    excerpt: 'Start with administrator launch, correct game display mode, and portal build version.',
    category: 'Patch Talk',
    categoryTone: 'orange',
    sourceTitle: 'Overwatch 2 loader troubleshooting',
    sourcePath: '/blog/overwatch-2-loader-troubleshooting/',
    answer:
      'The troubleshooting guide covers launch order, borderless fullscreen, and downloading the loader build that matches the status banner.',
    detail: 'Avoid third-party loader copies—use only the portal download tied to your order email.',
    tip: 'Restart loader and Battle.net together after changing display modes.',
  }),
  guideDiscussion({
    slug: 'how-does-external-ow2-loader-work',
    title: 'What does external cheat software mean for Overwatch 2?',
    upvotes: 46,
    excerpt: 'Overlays draw from a separate Windows process alongside Battle.net.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Overwatch 2 external cheat software',
    sourcePath: '/blog/overwatch-2-external-cheat-software/',
    answer:
      'External means the loader runs outside the Overwatch 2 install folder and paints ESP and aimbot layers on top of the game window.',
    detail: 'Cloud config sync keeps presets when you reinstall Windows or move PCs with a portal HWID reset.',
    tip: 'Read the PC loader workflow article for launch order details.',
  }),
  guideDiscussion({
    slug: 'how-to-check-stream-overlay-capture',
    title: 'How can I check whether OBS captures ESP?',
    upvotes: 21,
    excerpt: 'Record a short local clip before going live.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Overwatch 2 stream overlay setup',
    sourcePath: '/blog/overwatch-2-stream-overlay-setup/',
    answer:
      'Enable stream-friendly modes, record with your exact OBS scene, and review playback for leaked boxes or wallhack lines.',
    detail: 'Test game capture and display capture separately on multi-monitor setups.',
    tip: 'Do not trust the OBS preview alone—watch a saved file.',
  }),
  guideDiscussion({
    slug: 'what-to-do-after-hwid-change-ow2',
    title: 'What should I check after changing PCs or hardware?',
    upvotes: 33,
    excerpt: 'Portal HWID reset and verification before relaunching the loader.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'HWID utility for Overwatch 2 on PC',
    sourcePath: '/blog/overwatch-2-hwid-utility-pc/',
    answer:
      'Start with the HWID utility guide and portal verification scan after any hardware swap or spoof workflow.',
    detail: 'Request a portal HWID reset through Discord if your license still binds to the old machine.',
    tip: 'Use official support paths instead of random third-party tools.',
  }),
  guideDiscussion({
    slug: 'what-to-check-before-installing-ow2-tools',
    title: 'What should I review before installing?',
    upvotes: 18,
    excerpt: 'Status banner, tier features, and setup articles on overwatch2hacks.net.',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'Overwatch 2 cheats features guide',
    sourcePath: '/blog/overwatch-2-cheats-features-guide/',
    answer:
      'Read the features guide, confirm Battle.net PC compatibility, and check the live status banner.',
    detail: 'Linked setup articles explain ESP, aimbot, and stream overlay modules per tier.',
    tip: 'Use product pages as the source of truth for included modules.',
  }),
  guideDiscussion({
    slug: 'how-to-choose-ow2-product-tier',
    title: 'How do I choose the right Overwatch 2 hacks tier?',
    upvotes: 48,
    excerpt: 'Compare Lite, Pro, and Elite before secure checkout.',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'How to buy overwatch 2 hacks',
    sourcePath: '/blog/how-to-buy-overwatch-2-hacks/',
    answer:
      'The buying guide walks tier choice, checkout, portal login, and first loader download.',
    detail: 'It links to Lite vs Pro and features articles so you pick ESP-only or aimbot bundles intentionally.',
    tip: 'Use the site support page for billing questions—avoid posting order emails publicly.',
  }),
];

export const forumPosts: ForumPost[] = [
  {
    slug: 'where-to-start-with-overwatch-2-hacks',
    category: 'General',
    categoryTone: 'purple',
    title: 'Where should I start with overwatch 2 hacks on PC?',
    excerpt: 'From the getting started guide: check status, pick a tier, then portal loader setup.',
    author: 'guide_team',
    age: '2 hours ago',
    commentsCount: 3,
    upvotes: 128,
    flair: 'Guide Q&A',
    sourceTitle: 'Overwatch 2 hacks getting started on PC',
    sourcePath: '/blog/overwatch-2-hacks-getting-started/',
    body: [
      'Start on overwatch2hacks.net: read the status banner, choose Lite for ESP, Pro for aimbot plus ESP, or Elite for the full suite.',
      'After checkout, use only the operator portal loader, import a conservative preset, and validate in the Practice Range before Competitive.',
    ],
    comments: [
      {
        author: 'payload_captain',
        age: '1 hour ago',
        score: 24,
        body: 'The getting started article links Lite, Pro, and Elite product pages—helpful before checkout.',
      },
      {
        author: 'support_mains',
        age: '48 min. ago',
        score: 11,
        body: 'Practice Range first saved me from messy ESP sliders in ranked.',
      },
      {
        author: 'hitscan_habit',
        age: '35 min. ago',
        score: 8,
        body: 'Status banner + patch checklist is the habit I keep now.',
      },
    ],
  },
  {
    slug: 'how-to-use-ow2-cheat-software-portal',
    category: 'General',
    categoryTone: 'purple',
    title: 'How does the operator portal unlock the loader?',
    excerpt: 'Checkout unlocks portal access—download only from there.',
    author: 'guide_team',
    age: '4 hours ago',
    commentsCount: 2,
    upvotes: 86,
    flair: 'Guide Q&A',
    sourceTitle: 'How to use Overwatch 2 cheat software',
    sourcePath: '/blog/how-to-use-overwatch-2-cheat-software/',
    body: [
      'Secure checkout on overwatch2hacks.net ties your email to portal credentials. The portal hosts the current loader, preset bundles, and cloud backup.',
      'Never use loader files from DMs or comment links—the cheat software guide stresses portal-only downloads.',
    ],
    comments: [
      {
        author: 'battle_net_pc',
        age: '3 hours ago',
        score: 17,
        body: 'Run as administrator on Win11 was the step I missed first time.',
      },
      {
        author: 'cloud_configs',
        age: '2 hours ago',
        score: 9,
        body: 'Cloud backup made moving laptops painless after a portal HWID reset.',
      },
    ],
  },
  {
    slug: 'practice-range-before-competitive-ow2',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Should I test ESP in Practice Range before Competitive?',
    excerpt: 'Yes—validate colors, distance caps, and stream modes offline first.',
    author: 'guide_team',
    age: '6 hours ago',
    commentsCount: 2,
    upvotes: 64,
    flair: 'Guide Q&A',
    sourceTitle: 'Overwatch 2 hack tuning tips',
    sourcePath: '/blog/overwatch-2-hack-tuning-tips/',
    body: [
      'The tuning guide recommends Practice Range sessions to set ESP distance and aimbot smoothing before ranked queue.',
      'Save separate cloud profiles for Quick Play and Competitive once settings feel readable.',
    ],
    comments: [
      {
        author: 'visual_clarity',
        age: '5 hours ago',
        score: 13,
        body: 'Lowering wallhack opacity in Practice Range helped me see payload corners again.',
      },
      {
        author: 'fov_tinkerer',
        age: '4 hours ago',
        score: 6,
        body: 'Hero-specific aimbot profiles article pairs well with tuning tips.',
      },
    ],
  },
  {
    slug: 'what-to-check-after-ow2-patch',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'What should I check before playing after an Overwatch 2 patch?',
    excerpt: 'Status, new loader build, reload cloud presets.',
    author: 'guide_team',
    age: '9 hours ago',
    commentsCount: 2,
    upvotes: 42,
    flair: 'Guide Q&A',
    sourceTitle: 'Overwatch 2 patch day checklist',
    sourcePath: '/blog/overwatch-2-patch-day-checklist/',
    body: [
      'Check overwatch2hacks.net and Discord #status until your tier shows online, then download the matching loader from the portal.',
      'Import the latest preset bundle before re-applying personal sliders from cloud backup.',
    ],
    comments: [
      {
        author: 'patch_day_grind',
        age: '8 hours ago',
        score: 12,
        body: 'Quick Play smoke test after patches is now mandatory for me.',
      },
      {
        author: 'loader_reload',
        age: '7 hours ago',
        score: 7,
        body: 'Replacing the whole loader folder fixed silent overlay failures last patch.',
      },
    ],
  },
  {
    slug: 'ow2-lite-or-pro-for-aimbot',
    category: 'Community',
    categoryTone: 'green',
    title: 'Lite or Pro: which tier includes aimbot?',
    excerpt: 'Lite is ESP only; Pro adds aimbot and trigger assist.',
    author: 'guide_team',
    age: '12 hours ago',
    commentsCount: 1,
    upvotes: 31,
    flair: 'Guide Q&A',
    sourceTitle: 'Overwatch 2 Lite vs Pro',
    sourcePath: '/blog/overwatch-2-lite-vs-pro/',
    body: [
      'Lite covers ESP, wallhack, ultimate tracking, and stream-friendly overlays without crosshair modules.',
      'Pro includes everything in Lite plus aimbot, trigger assist, smoothing, and per-hero Competitive presets.',
    ],
    comments: [
      {
        author: 'tier_compare',
        age: '10 hours ago',
        score: 10,
        body: 'The comparison article plus product compare table made the choice obvious.',
      },
    ],
  },
  {
    slug: 'how-to-learn-aimbot-profiles-offline',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'How can I tune aimbot without jumping into ranked?',
    excerpt: 'Use Practice Range per hero role, then copy profiles to Competitive.',
    author: 'guide_team',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 27,
    flair: 'Guide Q&A',
    sourceTitle: 'Overwatch 2 aimbot hero profiles',
    sourcePath: '/blog/overwatch-2-aimbot-hero-profiles/',
    body: [
      'Duplicate portal presets for hitscan and projectile roles, tweak one slider per session, and save cloud backups when tracking feels stable.',
      'Pair with the competitive aimbot article for base smoothing before customizing FOV.',
    ],
    comments: [
      {
        author: 'projectile_main',
        age: '20 hours ago',
        score: 10,
        body: 'Separate profiles for Pharah and Soldier saved so much rollback time.',
      },
      {
        author: 'support_ult_track',
        age: '18 hours ago',
        score: 5,
        body: 'Keeping ESP strong on support profiles matters more than max aim assist.',
      },
    ],
  },
  ...additionalGuidePosts,
];

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}