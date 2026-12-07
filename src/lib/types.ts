export type ServicePillar = "Performance Marketing" | "Social & Creative";

export type WorkCategory =
  | "Performance Marketing"
  | "Social & Creative"
  | "Full-Funnel Growth";

export type VideoCategory =
  | "Client Testimonial"
  | "Brand Work"
  | "Reels & Ads";

export type BookingStatus = "New" | "Scheduled" | "Completed" | "Archived";

export interface VideoShowcaseItem {
  id: string;
  title: string;
  category: VideoCategory;
  clientOrLabel: string;
  duration?: string;
  videoUrl: string;
  thumbnailUrl: string;
  featured: boolean;
}

export interface NavLinkItem {
  href: string;
  label: string;
  enabled: boolean;
}

export interface SiteSettings {
  brandName: string;
  parentAttribution: string;
  tagline: string;
  logoLightUrl?: string;
  logoDarkUrl?: string;
  preloaderLogoUrl?: string;
  headerCtaLabel?: string;
  headerCtaHref?: string;
  navLinks?: NavLinkItem[];
  footerPoweredBy?: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  location: string;
  serviceReach: string;
  parentWebsiteUrl: string;
  crmLoginUrl: string;
  social: {
    instagram: string;
    linkedin: string;
    youtube: string;
    facebook: string;
  };
  tickerItems: string[];
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroImage: string;
  secondaryHeroImage?: string;
  pillars: {
    index: string;
    title: string;
    detail: string;
  }[];
  proofStats: {
    value: string;
    label: string;
    context: string;
  }[];
}

export interface PhilosophyContent {
  eyebrow: string;
  headline: string;
  lead: string;
  image: string;
  steps: {
    index: string;
    title: string;
    description: string;
  }[];
}

export interface ServiceVideoCard {
  id: string;
  title: string;
  label: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  pillar: ServicePillar;
  title: string;
  summary: string;
  image?: string;
  platforms: string[];
  deliverables: string[];
  idealFor: string;
  videos?: ServiceVideoCard[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  clientType: string;
  category: WorkCategory;
  year: string;
  summary: string;
  challenge: string;
  execution: string;
  outcomes: {
    metric: string;
    label: string;
  }[];
  image: string;
  featured: boolean;
}

export interface AboutContent {
  eyebrow: string;
  headline: string;
  storyLead: string;
  storyBody: string;
  parentNoteTitle: string;
  parentNoteBody: string;
  studioImage: string;
  teamSectionEyebrow?: string;
  teamSectionTitle?: string;
  team: {
    id: string;
    name: string;
    role: string;
    specialty: string;
    photoUrl?: string;
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactPageContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  meetingTitle: string;
  meetingDescription: string;
  meetingDuration: string;
  availableTimeSlots: string[];
  serviceOptions: string[];
  budgetOptions: string[];
}

export interface SeoSettings {
  siteUrl: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string[];
  ogImage: string;
}

export interface BrandLogoItem {
  id: string;
  name: string;
  logoUrl?: string;
  url?: string;
}

export interface HomeSectionsConfig {
  showBrandLogos: boolean;
  brandLogosTitle: string;
  showServices: boolean;
  servicesTitle: string;
  servicesCtaLabel: string;
  showWork: boolean;
  workTitle: string;
  workCtaLabel: string;
  showTestimonials: boolean;
  testimonialsTitle: string;
  showTestimonialVideos: boolean;
  showTestimonialQuotes: boolean;
  showSocialReels?: boolean;
  showBlog?: boolean;
  blogTitle?: string;
  blogCtaLabel?: string;
  showBooking: boolean;
}

export interface SocialReelItem {
  id: string;
  title: string;
  caption?: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export interface SocialShowcaseConfig {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaUrl: string;
  reelsEyebrow: string;
  reels: SocialReelItem[];
}

export interface SubpagesContent {
  servicesEyebrow: string;
  servicesHeadline: string;
  servicesSubheadline: string;
  servicesVideosHeading: string;
  workEyebrow: string;
  workHeadline: string;
  workSubheadline: string;
  blogEyebrow?: string;
  blogHeadline?: string;
  blogSubheadline?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  seoTitle?: string;
  seoDescription?: string;
  tags: string[];
  featured: boolean;
  published: boolean;
}

export interface ThemeSettings {
  plumDeep: string;
  violetPrimary: string;
  lavenderSoft: string;
  lilacAccent: string;
  showPreloader: boolean;
}

export interface SiteContent {
  settings: SiteSettings;
  seo?: SeoSettings;
  theme?: ThemeSettings;
  homeSections?: HomeSectionsConfig;
  pages?: SubpagesContent;
  clientBrands?: BrandLogoItem[];
  blogPosts?: BlogPost[];
  socialShowcase?: SocialShowcaseConfig;
  hero: HeroContent;
  philosophy: PhilosophyContent;
  services: ServiceItem[];
  caseStudies: CaseStudy[];
  videos: VideoShowcaseItem[];
  about: AboutContent;
  testimonials: Testimonial[];
  faqs: FaqItem[];
  contact: ContactPageContent;
  updatedAt: string;
}

export interface BookingRequest {
  id: string;
  name: string;
  businessName: string;
  businessType: string;
  email: string;
  phone: string;
  serviceInterest: string;
  monthlyBudget: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: BookingStatus;
  adminNotes: string;
  createdAt: string;
}
