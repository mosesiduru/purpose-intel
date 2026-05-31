import type {
  Episode,
  EpisodeDraft,
  Guest,
  MembershipTier,
  Playlist,
  SocialPost,
  Testimonial,
  Topic,
} from "./types";

const deploymentUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.NEXT_PUBLIC_VERCEL_URL ||
  "purpose-intel.vercel.app";

const siteUrl = deploymentUrl.startsWith("http") ? deploymentUrl : `https://${deploymentUrl}`;

export const siteConfig = {
  name: "Purpose Intel",
  tagline: "Intelligence for a purposeful life.",
  byline: "Purpose Intel by Moses Iduru",
  description:
    "A faith-rooted media platform helping people live with clarity, alignment, and intentional impact.",
  url: siteUrl.replace(/\/$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  socialLinks: [
    { name: "YouTube", href: "https://www.youtube.com/@mosesiduru356" },
    { name: "Instagram", href: "https://www.instagram.com/moses_iduru" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/moses-iduru-610b82211" },
    { name: "Facebook", href: "https://web.facebook.com/mosesiduru3" },
    { name: "WhatsApp", href: "https://wa.link/53kjq9" },
  ],
  platforms: [
    { name: "YouTube", href: "https://www.youtube.com/@mosesiduru356" },
    { name: "RSS", href: "/rss.xml" },
  ],
  upcomingPlatforms: ["Apple Podcasts", "Spotify"],
  newsletter: {
    name: "Intel Notes",
    cta: "Get Purpose Intel in your inbox.",
    success: "You're on the list. Intel Notes will be sent when the first issue goes live.",
  },
  membership: {
    mode: "waitlist",
    price: "Coming soon",
    cta: "Join the Purpose Intel waitlist",
  },
};

export const aboutContent = {
  intro:
    "Purpose Intel is a faith-rooted media platform by Moses Iduru created to help people live with clarity, alignment, and intentional impact.",
  body:
    "In a world full of noise, pressure, and performance, Purpose Intel exists to bring people back to what matters: identity, obedience, discipline, calling, and purpose. Through short-form insights, long-form podcast episodes, written reflections, and practical frameworks, Purpose Intel helps builders, leaders, creators, and everyday believers think clearly, act intentionally, and move in alignment.",
  close: "This is not motivational noise. This is intelligence for a purposeful life.",
  mission:
    "To help people discover, align with, and live out God-given purpose through clear thinking, biblical wisdom, and practical insight.",
  vision:
    "To become a trusted media brand for faith-driven people who want to live intentionally, work meaningfully, and leave impact.",
};

export const topics: Topic[] = [
  {
    id: "purpose",
    name: "Purpose",
    slug: "purpose",
    description: "Calling, assignment, clarity, and the patterns that reveal why a life is being shaped.",
    color: "from-orange-500 to-amber-300",
  },
  {
    id: "faith",
    name: "Faith",
    slug: "faith",
    description: "Biblical wisdom, obedience, trust, and spiritual formation for everyday decisions.",
    color: "from-cyan-400 to-orange-400",
  },
  {
    id: "alignment",
    name: "Alignment",
    slug: "alignment",
    description: "Renewed thinking, direction, and the difference between movement and meaningful progress.",
    color: "from-emerald-400 to-orange-300",
  },
  {
    id: "identity",
    name: "Identity",
    slug: "identity",
    description: "Living from who God is forming you to become, not from pressure or performance.",
    color: "from-indigo-400 to-orange-300",
  },
  {
    id: "discipline",
    name: "Discipline",
    slug: "discipline",
    description: "Practical rhythms, consistency, stewardship, and obedience that gives effort direction.",
    color: "from-rose-400 to-orange-300",
  },
  {
    id: "impact",
    name: "Impact",
    slug: "impact",
    description: "Meaningful work, leadership, service, and leaving a life-giving imprint.",
    color: "from-lime-400 to-orange-300",
  },
];

export const guests: Guest[] = [
  {
    id: "moses-iduru",
    name: "Moses Iduru",
    slug: "moses-iduru",
    role: "Creator and Host",
    avatar: "/assets/brand/purposeintel_app_icon.png",
    bio:
      "Moses Iduru is the creator and host of Purpose Intel, where he explores purpose, faith, alignment, identity, discipline, and impact.",
    expertise: ["purpose", "faith", "alignment", "identity", "discipline", "impact"],
    links: siteConfig.socialLinks.map((link) => ({ title: link.name, url: link.href, type: "social" })),
  },
];

export const hostBio =
  "Moses Iduru is the creator and host of Purpose Intel, a faith-rooted content platform exploring purpose, faith, alignment, identity, discipline, and impact. His work blends biblical insight, practical reflection, and clear communication to help people move beyond pressure and into intentional living.";

export const episodes: Episode[] = [
  {
    id: "ep-001",
    title: "A New Year Doesn't Change Direction - Alignment Does",
    slug: "new-year-alignment",
    description:
      "Many people enter a new year expecting transformation, but real change starts with renewed thinking, not a renewed calendar. In this opening episode of Purpose Intel, Moses Iduru explores why alignment matters more than resolutions and how to begin the year with clarity, obedience, and direction.",
    summary:
      "Moses Iduru opens Purpose Intel with a faith-rooted reflection on renewed thinking, alignment, and why a new calendar alone does not create transformation.",
    audioUrl: null,
    coverImage: "/assets/episode-cover-decision.png",
    guestId: "moses-iduru",
    topicIds: ["alignment", "purpose", "faith"],
    tags: ["new year", "alignment", "purpose", "Romans 12:2", "mindset", "faith"],
    transcript: [],
    chapters: [
      { title: "Introduction", start: 0 },
      { title: "Why new years do not automatically create change", start: 120 },
      { title: "The difference between movement and alignment", start: 390 },
      { title: "Romans 12:2 and renewed thinking", start: 660 },
      { title: "What needs to be realigned before results change", start: 1020 },
      { title: "Practical reflection and closing", start: 1320 },
    ],
    resources: [{ title: "Romans 12:2", type: "scripture" }],
    publishedAt: null,
    duration: null,
    season: 1,
    episodeNumber: 1,
    popularity: 100,
    status: "coming-soon",
    badges: ["Coming Soon", "Beginner-Friendly"],
  },
  {
    id: "ep-002",
    title: "Purpose Is Not Guessed - It Is Revealed",
    slug: "purpose-is-revealed",
    description:
      "Purpose is not random, vague, or self-invented. This episode explores the difference between chasing purpose under pressure and recognizing the patterns, assignments, burdens, and preparation that reveal it over time.",
    summary:
      "A clear reflection on purpose as something revealed through patterns, assignments, burdens, preparation, and God's formation over time.",
    audioUrl: null,
    coverImage: "/assets/episode-cover-systems.png",
    guestId: "moses-iduru",
    topicIds: ["purpose", "identity", "faith"],
    tags: ["purpose", "calling", "identity", "Jeremiah 1:5", "clarity"],
    transcript: [],
    chapters: [],
    resources: [{ title: "Jeremiah 1:5", type: "scripture" }],
    publishedAt: null,
    duration: null,
    season: 1,
    episodeNumber: 2,
    popularity: 95,
    status: "coming-soon",
    badges: ["Coming Soon"],
  },
  {
    id: "ep-003",
    title: "Obedience Accelerates Destiny",
    slug: "obedience-accelerates-destiny",
    description:
      "Effort matters, but obedience gives effort direction. This episode examines how delayed obedience can slow growth, cloud clarity, and keep people busy without alignment.",
    summary:
      "A practical look at obedience, discipline, and why movement without alignment can keep people busy but unclear.",
    audioUrl: null,
    coverImage: "/assets/episode-cover-discipline.png",
    guestId: "moses-iduru",
    topicIds: ["faith", "discipline", "impact"],
    tags: ["obedience", "destiny", "discipline", "purpose", "faith"],
    transcript: [],
    chapters: [],
    resources: [{ title: "1 Samuel 15:22", type: "scripture" }],
    publishedAt: null,
    duration: null,
    season: 1,
    episodeNumber: 3,
    popularity: 90,
    status: "coming-soon",
    badges: ["Coming Soon", "Deep Dive"],
  },
];

export const playlists: Playlist[] = [
  {
    id: "launch-series",
    title: "Launch Series",
    slug: "launch-series",
    description: "The opening Purpose Intel episodes on alignment, purpose, obedience, and faith-rooted direction.",
    episodeSlugs: ["new-year-alignment", "purpose-is-revealed", "obedience-accelerates-destiny"],
    accent: "from-orange-500 to-amber-300",
  },
  {
    id: "purpose-and-calling",
    title: "Purpose and Calling",
    slug: "purpose-and-calling",
    description: "Episodes for recognizing assignment, identity, preparation, and meaningful impact.",
    episodeSlugs: ["purpose-is-revealed", "new-year-alignment"],
    accent: "from-cyan-400 to-orange-400",
  },
  {
    id: "obedience-and-discipline",
    title: "Obedience and Discipline",
    slug: "obedience-and-discipline",
    description: "Practical reflections on giving effort direction through obedience, discipline, and alignment.",
    episodeSlugs: ["obedience-accelerates-destiny", "new-year-alignment"],
    accent: "from-rose-400 to-orange-300",
  },
];

export const testimonials: Testimonial[] = [];

export const membershipTiers: MembershipTier[] = [
  {
    id: "waitlist",
    name: "Purpose Intel Membership",
    price: "Coming soon",
    cadence: "waitlist",
    description: "Join the waitlist for future member resources, reflections, frameworks, and deeper Purpose Intel material.",
    features: [
      "Launch updates",
      "Intel Notes announcements",
      "Future member resources",
      "Early access when membership opens",
    ],
    highlighted: true,
    cta: siteConfig.membership.cta,
  },
];

export const launchPost: SocialPost = {
  title: "Purpose Intel #001 - New Year Alignment",
  text: "DID YOU KNOW?\nA new year doesn't change direction - alignment does.\nRomans 12:2",
  caption:
    "Many people enter a new year expecting change, but transformation starts with renewed thinking, not renewed calendars.",
  reflection: "What needs alignment before you expect results?",
  hashtags: ["#PurposeIntel", "#Purpose", "#BiblicalInsight", "#FaithAndWork", "#IntentionalLiving"],
};

export const episodeDraftTemplate: EpisodeDraft = {
  title: "Episode title",
  slug: "episode-slug",
  description: "One concise paragraph describing the promise of the episode.",
  audioUrl: null,
  coverImage: "/assets/episode-cover-decision.png",
  guestId: "moses-iduru",
  transcript: [],
  chapters: [{ title: "Opening", start: 0 }],
  tags: ["tag"],
  resources: [{ title: "Scripture or resource title", type: "scripture" }],
};

export function getGuest(id: string) {
  return guests.find((guest) => guest.id === id);
}

export function getEpisode(slug: string) {
  return episodes.find((episode) => episode.slug === slug);
}

export function getTopic(slugOrId: string) {
  return topics.find((topic) => topic.slug === slugOrId || topic.id === slugOrId);
}

export function getPublishedAudioEpisodes() {
  return episodes.filter((episode) => episode.status === "published" && Boolean(episode.audioUrl));
}
