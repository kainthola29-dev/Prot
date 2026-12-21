export interface NavItem {
  name: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  id?: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  fullDescription?: string;
  deliverables?: string[];
  methodology?: { step: string; title: string; desc: string }[];
  metrics?: { label: string; value: string }[];
  tools?: string[];
  featuredProjects?: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  relation: string;
  quote: string;
  avatar?: string;
  rating?: number;
  linkedin?: string;
}

export interface ProjectSection {
  title: string;
  content: string;
}

export interface VideoItem {
  id?: string;
  url: string;
  title?: string;
  caption?: string;
  aspectRatio?: "16:9" | "9:16" | "4:3" | "1:1";
}

export interface ProjectMediaPlaceholder {
  type: "video" | "image";
  title: string;
  caption?: string;
  aspectRatio?: "16:9" | "4:3" | "1:1" | "9:16";
  src?: string;
  videoUrl?: string;
}

export interface CampaignSection {
  id: string;
  title: string;
  badge?: string;
  agenda: string;
  myRole: string;
  videos: VideoItem[];
}

export interface TeamStructure {
  totalMembers: string;
  leadershipNote: string;
  breakdown: { role: string; count: number; description?: string }[];
}

export interface ArticleByline {
  title: string;
  url: string;
  category?: string;
  date?: string;
  description?: string;
}

export interface SocialPostItem {
  url: string;
  title: string;
  caption?: string;
  date?: string;
}

export interface SocialCampaign {
  id?: string;
  title: string;
  badge?: string;
  description: string;
  posts: SocialPostItem[];
}

export interface PhotoItem {
  src: string;
  title: string;
  caption: string;
  aspectRatio?: string;
  tag?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  organization: string;
  period: string;
  description: string;
  gradient?: string;
  image?: string;
  imageAlt?: string;
  hideHeroImage?: boolean;
  badge?: string;
  stats?: { label: string; value: string }[];
  videoUrl?: string;
  videoAspect?: "16:9" | "9:16";
  videoCaption?: string;
  videoSectionTitle?: string;
  videoSectionSubtitle?: string;
  videos?: VideoItem[];
  campaignSections?: CampaignSection[];
  teamStructure?: TeamStructure;
  mediaPlaceholders?: ProjectMediaPlaceholder[];
  bylines?: ArticleByline[];
  printArticleCount?: number;
  socialCampaigns?: SocialCampaign[];
  photography?: PhotoItem[];
  overview?: {
    context?: string;
    objective?: string;
    role?: string;
    strategy?: string[];
    execution?: string[];
    results?: string[];
    lessons?: string[];
    sections?: ProjectSection[];
    fullContent?: string;
  };
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  organization: string;
  date: string;
  heroGradient: string;
  image?: string;
  imageAlt?: string;
  videoUrl?: string;
  videoCaption?: string;
  videos?: VideoItem[];
  metrics: { label: string; value: string }[];
  sections: {
    challenge: string;
    context: string;
    researchInsights?: string[];
    strategy: string[];
    myRole?: string;
    scopeBreakdown?: {
      personal: string[];
      team: string[];
      organizational: string;
    };
    execution: string[];
    results: string[];
    lessons: string[];
    businessImpact: string;
    verificationNote?: string;
  };
}

export interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  skills: string[];
  isCurrent?: boolean;
  isFuture?: boolean;
  isPlaceholder?: boolean;
}

export interface ArticleSection {
  id?: string;
  heading: string;
  paragraphs: string[];
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
    note?: string;
  };
}

export interface AffiliateCard {
  productName: string;
  badge?: string;
  verdict: string;
  priceRange?: string;
  pros: string[];
  cons: string[];
  affiliateUrl?: string;
  buttonText?: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  gradient?: string;
  image?: string;
  imageAlt?: string;
  videoUrl?: string;
  videoCaption?: string;
  videos?: VideoItem[];
  quote?: string;
  toc?: { id: string; label: string }[];
  content?: string[];
  sections?: ArticleSection[];
  takeaways?: string[];
  glossary?: { term: string; definition: string }[];
  affiliateCard?: AffiliateCard;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
