export type EpisodeBadge = "Recommended Next" | "Beginner-Friendly" | "Deep Dive";

export type TranscriptEntry = {
  id: string;
  start: number;
  end: number;
  speaker: string;
  text: string;
};

export type Chapter = {
  title: string;
  start: number;
};

export type ResourceLink = {
  title: string;
  url: string;
  type: "article" | "book" | "tool" | "research" | "worksheet";
};

export type Guest = {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatar: string;
  expertise: string[];
  links: ResourceLink[];
};

export type Topic = {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
};

export type Episode = {
  id: string;
  title: string;
  slug: string;
  description: string;
  summary: string;
  audioUrl: string;
  coverImage: string;
  guestId: string;
  topicIds: string[];
  tags: string[];
  transcript: TranscriptEntry[];
  chapters: Chapter[];
  resources: ResourceLink[];
  publishedAt: string;
  duration: number;
  season: number;
  episodeNumber: number;
  popularity: number;
  badges: EpisodeBadge[];
};

export type Playlist = {
  id: string;
  title: string;
  slug: string;
  description: string;
  episodeSlugs: string[];
  accent: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type MembershipTier = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type EpisodeDraft = {
  title: string;
  slug: string;
  description: string;
  audioUrl: string;
  coverImage: string;
  guestId: string;
  transcript: TranscriptEntry[];
  chapters: Chapter[];
  tags: string[];
  resources: ResourceLink[];
};
