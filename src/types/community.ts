export type AssetStatus = 'final' | 'placeholder';

export interface LogoAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ObjectiveItem {
  title: string;
  description: string;
}

export type ActivityIconKey = 'quiz' | 'session' | 'workshop' | 'ctf' | 'reels' | 'lab' | 'project' | 'safety';

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  deliverable: string;
  outcome: string;
  icon: ActivityIconKey;
}

export interface PhotoSlot {
  id: 'weeklyQuiz' | 'event' | 'team' | 'extra';
  label: string;
  src: string;
  alt: string;
  caption: string;
  status: AssetStatus;
  replaceNote: string;
}

export interface AchievementSlot {
  id: string;
  title: string;
  details: string;
}

export type ReelKey = 'linux' | 'ports' | 'links';

export interface ReelItem {
  id: ReelKey;
  titleTop: string;
  titleAccent: string;
  command: string;
  href: string;
  accessibleLabel: string;
}

/** A live post returned by /api/reels or /api/updates. */
export interface InstagramPost {
  id: string;
  title: string;
  permalink: string;
  thumbnail: string;
  publishedAt: string;
  summary?: string;
  isVideo?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  kind: 'instagram' | 'email';
}

export interface CommunityData {
  meta: {
    siteName: string;
    institution: string;
    shortLocation: string;
    githubRepo: string;
    launchDeadline: string;
    imageSwapDate: string;
  };
  logos: {
    bit: LogoAsset;
    cyberspace: LogoAsset;
  };
  nav: NavItem[];
  hero: {
    title: string;
    tagline: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    hexHint: string;
    ringHexText: string;
    ringPlainText: string;
  };
  about: {
    heading: string;
    lead: string;
    body: string;
    venueLabel: string;
    venue: string;
    objectivesHeading: string;
    objectives: ObjectiveItem[];
  };
  cipher: {
    heading: string;
    description: string;
    defaultMessage: string;
    defaultKey: number;
    maxLength: number;
    inputLabel: string;
    keyLabel: string;
    crackButtonLabel: string;
    idleNote: string;
  };
  activities: {
    heading: string;
    subtitle: string;
    deliverableLabel: string;
    outcomeLabel: string;
    items: ActivityItem[];
  };
  highlights: {
    visible: boolean;
    heading: string;
    featuredQuiz: {
      title: string;
      dateRange: string;
      accuracyPercent: number;
      accuracyLabelLine1: string;
      accuracyLabelLine2: string;
      dayOnePlayers: number;
      playersLabel: string;
    };
    achievementsHeading: string;
    achievements: AchievementSlot[];
    photos: Record<PhotoSlot['id'], PhotoSlot>;
  };
  reels: {
    heading: string;
    subtitle: string;
    items: ReelItem[];
  };
  weeklyUpdate: {
    heading: string;
    subtitle: string;
    earlierHeading: string;
    profileCtaLabel: string;
    profileUrl: string;
  };
  follow: {
    heading: string;
    description: string;
    links: SocialLink[];
    staffInCharge: { label: string; name: string; email: string };
    practice: { label: string; linkLabel: string; href: string };
  };
  footer: {
    tagline: string;
  };
}
