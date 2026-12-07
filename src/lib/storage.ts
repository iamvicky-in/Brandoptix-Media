import fs from "fs/promises";
import path from "path";
import {
  BlogPost,
  BookingRequest,
  SiteContent,
  SocialReelItem,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "site-content.json");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

const DEFAULT_SERVICE_IMAGES = [
  "/images/studio-direction.jpg",
  "/images/strategy-craft.jpg",
  "/images/reel-filming.jpg",
  "/images/creative-production.jpg",
];

const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-meta-creative-testing",
    slug: "meta-ads-creative-testing-roas",
    title: "How to Structure Meta Ads Creative Testing for Consistent ROAS in India",
    category: "Performance Marketing",
    excerpt:
      "Stop burning ad budget on random boosts. Use a 3-hook testing matrix that lowers CPA and identifies winning creative angles every week.",
    content: `## Why Creative Is Now Your Primary Targeting Lever

Modern Meta Ads algorithms rely heavily on engagement and watch-time signals rather than hyper-narrow interest stacks. When creative fails to stop the scroll in the first 2.5 seconds, even well-structured ad accounts see rising CPMs and stagnant conversion rates.

## The Weekly 3x2 Testing Framework

At Brandoptix Media, we isolate variables cleanly so performance teams know exactly what drove lower customer acquisition cost:

- Test 3 distinct opening hooks paired with 1 proven core body story
- Keep daily test budgets predictable inside dedicated ABO or structured CBO campaigns
- Graduate only statistical winners with strong thumb-stop rate and outbound CTR into scaling ad sets
- Refresh winning formats every 14 to 21 days before ad fatigue inflates frequency

## Pairing Paid Social With Fast Landing Experience

Sending cold Meta traffic to a cluttered homepage wastes paid clicks. Match the promise of your winning reel with a fast-loading offer section, clear social proof, and a friction-free inquiry form or WhatsApp handoff.`,
    coverImage: "/images/studio-direction.jpg",
    authorName: "Brandoptix Growth Team",
    authorRole: "Performance Marketing Desk",
    publishedAt: "2026-11-28",
    readTime: "4 min read",
    seoTitle: "Meta Ads Creative Testing Framework for Better ROAS | Brandoptix Media",
    seoDescription:
      "Learn how Brandoptix Media structures weekly Meta Ads creative testing in India to cut CPA, beat ad fatigue, and scale winning reels profitably.",
    tags: [
      "Meta Ads Agency",
      "Creative Testing",
      "ROAS Optimization",
      "Performance Marketing India",
    ],
    featured: true,
    published: true,
  },
  {
    id: "blog-short-form-reels",
    slug: "short-form-reels-vs-static-ads",
    title: "Why 9:16 Short-Form Reels Outperform Static Ads for Growing Brands",
    category: "Social & Reels",
    excerpt:
      "Vertical founder stories and studio reels build trust faster than static banners—especially across Instagram, YouTube Shorts, and Meta Reels placements.",
    content: `## Mobile-First Attention Belongs to Vertical Storytelling

Across Instagram, Facebook Reels, and YouTube Shorts, over 80% of mobile discovery happens in 9:16 full-screen feeds. Viewers immediately skip overly polished corporate templates in favor of authentic, story-led motion.

## What Makes a High-Converting Brand Reel

Short-form production doesn't require bloated agency retainers—just clear creative architecture:

- Open with movement or a direct problem statement in frame one
- Use tight editorial pacing (1.5–2.5 second visual pattern interrupts)
- Frame talent naturally with clean lighting, sharp captions, and crisp voice audio
- End with one specific next step rather than multiple competing CTAs

## Repurposing One Shoot Across Paid and Organic

Every Brandoptix Media studio session captures modular hooks, B-roll sequences, and client proof clips so brands get organic authority reels alongside paid ad variations from a single shoot day.`,
    coverImage: "/images/reel-filming.jpg",
    authorName: "Brandoptix Studio Desk",
    authorRole: "Video & Creative Production",
    publishedAt: "2026-11-19",
    readTime: "3 min read",
    seoTitle: "9:16 Short-Form Reels vs Static Ads for Brand Growth | Brandoptix Media",
    seoDescription:
      "Discover why 9:16 vertical video reels drive higher attention and conversions across Instagram and paid social campaigns.",
    tags: [
      "Short-Form Video",
      "Instagram Reels Production",
      "Social Media Marketing",
      "Brand Storytelling",
    ],
    featured: true,
    published: true,
  },
  {
    id: "blog-full-funnel-crm",
    slug: "full-funnel-lead-generation-crm",
    title: "Building a Full-Funnel Lead Generation Engine: From Click to CRM",
    category: "Brand Growth",
    excerpt:
      "Generating cheap leads means nothing if sales teams follow up late. Connect paid campaigns, WhatsApp qualification, and CRM pipelines seamlessly.",
    content: `## The Gap Between Ad Manager Metrics and Actual Revenue

Many businesses celebrate low cost-per-lead in Google or Meta Ads while sales teams struggle with unqualified inquiries. True performance marketing measures revenue-ready conversations, not spreadsheet vanity numbers.

## Connecting Media, Capture & Instant Follow-Up

Here is the three-layer architecture Brandoptix sets up for service and B2B clients:

- High-intent capture across Google Search + retargeting video proof on Meta & LinkedIn
- Structured inquiry cards that capture business type, monthly budget, and preferred meeting time upfront
- Instant CRM routing and calendar confirmation powered by Brandoptix workflows so hot prospects hear back within minutes`,
    coverImage: "/images/strategy-craft.jpg",
    authorName: "Brandoptix Strategy Team",
    authorRole: "Full-Funnel Systems",
    publishedAt: "2026-11-08",
    readTime: "4 min read",
    seoTitle: "Full-Funnel Lead Generation & CRM Pipeline Guide | Brandoptix Media",
    seoDescription:
      "Bridge the gap between paid ads and closed revenue with structured lead capture, fast qualification, and Brandoptix CRM routing.",
    tags: [
      "Lead Generation India",
      "Google Ads Management",
      "Full-Funnel Marketing",
      "CRM Automation",
    ],
    featured: true,
    published: true,
  },
];

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function getSiteContent(): Promise<SiteContent> {
  await ensureDataDir();
  const raw = await fs.readFile(CONTENT_FILE, "utf8");
  const parsed = JSON.parse(raw) as SiteContent;

  return {
    ...parsed,
    seo: {
      siteUrl: parsed.seo?.siteUrl || "https://media.brandoptix.in",
      defaultTitle:
        parsed.seo?.defaultTitle ||
        "Brandoptix Media — Digital Marketing & Creative Agency by Brandoptix",
      defaultDescription:
        parsed.seo?.defaultDescription ||
        "Brandoptix Media by Brandoptix delivers performance marketing (Meta, Google, LinkedIn Ads), social media management, and creative video production for growing businesses.",
      keywords:
        Array.isArray(parsed.seo?.keywords) && parsed.seo.keywords.length > 0
          ? parsed.seo.keywords
          : [
              "Brandoptix Media",
              "Brandoptix",
              "Digital Marketing Agency India",
              "Performance Marketing Agency",
              "Meta Ads Agency",
              "Google Ads Management",
              "Social Media Marketing",
              "Reels & Video Production",
              "Digital Marketing Agency Roorkee",
            ],
      ogImage: parsed.seo?.ogImage || "/images/studio-direction.jpg",
    },
    theme: {
      plumDeep: parsed.theme?.plumDeep || "#3E206D",
      violetPrimary: parsed.theme?.violetPrimary || "#6B3BB3",
      lavenderSoft: parsed.theme?.lavenderSoft || "#F3EAF9",
      lilacAccent: parsed.theme?.lilacAccent || "#A087C7",
      showPreloader: parsed.theme?.showPreloader ?? true,
    },
    homeSections: {
      showBrandLogos: parsed.homeSections?.showBrandLogos ?? true,
      brandLogosTitle:
        parsed.homeSections?.brandLogosTitle || "Trusted By Growing Brands",
      showServices: parsed.homeSections?.showServices ?? true,
      servicesTitle: parsed.homeSections?.servicesTitle || "What We Do",
      servicesCtaLabel: parsed.homeSections?.servicesCtaLabel || "All Services",
      showWork: parsed.homeSections?.showWork ?? true,
      workTitle: parsed.homeSections?.workTitle || "Selected Work",
      workCtaLabel: parsed.homeSections?.workCtaLabel || "All Case Studies",
      showTestimonials: parsed.homeSections?.showTestimonials ?? true,
      testimonialsTitle:
        parsed.homeSections?.testimonialsTitle || "Client Stories",
      showTestimonialVideos: parsed.homeSections?.showTestimonialVideos ?? true,
      showTestimonialQuotes: parsed.homeSections?.showTestimonialQuotes ?? true,
      showSocialReels: parsed.homeSections?.showSocialReels ?? true,
      showBlog: parsed.homeSections?.showBlog ?? true,
      blogTitle: parsed.homeSections?.blogTitle || "Latest Growth Insights",
      blogCtaLabel: parsed.homeSections?.blogCtaLabel || "All Articles",
      showBooking: parsed.homeSections?.showBooking ?? true,
    },
    pages: {
      servicesEyebrow: parsed.pages?.servicesEyebrow || "Our Services",
      servicesHeadline:
        parsed.pages?.servicesHeadline ||
        "Built to capture attention and convert demand.",
      servicesSubheadline:
        parsed.pages?.servicesSubheadline ||
        "Explore each service below or click any video card to watch original campaign examples.",
      servicesVideosHeading:
        parsed.pages?.servicesVideosHeading ||
        "Service Video Links (Opens Original)",
      workEyebrow: parsed.pages?.workEyebrow || "Our Work",
      workHeadline: parsed.pages?.workHeadline || "Work That Drives Results",
      workSubheadline:
        parsed.pages?.workSubheadline ||
        "Click any case study card to read the full breakdown and measurable outcomes.",
      blogEyebrow: parsed.pages?.blogEyebrow || "Growth Journal & SEO Insights",
      blogHeadline:
        parsed.pages?.blogHeadline ||
        "Practical playbooks on paid ads, reels & brand growth.",
      blogSubheadline:
        parsed.pages?.blogSubheadline ||
        "Actionable strategies, creative frameworks, and campaign lessons from the Brandoptix Media team.",
    },
    hero: {
      ...parsed.hero,
      secondaryHeroImage:
        parsed.hero?.secondaryHeroImage || "/images/reel-filming.jpg",
    },
    about: {
      ...parsed.about,
      teamSectionEyebrow: parsed.about?.teamSectionEyebrow || "Studio Team",
      teamSectionTitle:
        parsed.about?.teamSectionTitle || "The people behind your campaigns.",
    },
    settings: {
      ...parsed.settings,
      logoLightUrl:
        parsed.settings?.logoLightUrl ||
        "/brand/brandoptix-media-logo-light.svg",
      logoDarkUrl:
        parsed.settings?.logoDarkUrl || "/brand/brandoptix-media-logo-dark.svg",
      preloaderLogoUrl:
        parsed.settings?.preloaderLogoUrl ||
        "/brand/brandoptix-media-logo-dark.svg",
      headerCtaLabel: parsed.settings?.headerCtaLabel || "Book a Call",
      headerCtaHref: parsed.settings?.headerCtaHref || "/contact#book",
      footerPoweredBy:
        parsed.settings?.footerPoweredBy || "Powered by Brandoptix",
      navLinks:
        Array.isArray(parsed.settings?.navLinks) &&
        parsed.settings.navLinks.length > 0
          ? parsed.settings.navLinks
          : [
              { href: "/", label: "Home", enabled: true },
              { href: "/services", label: "Services", enabled: true },
              { href: "/work", label: "Work", enabled: true },
              { href: "/blog", label: "Blog", enabled: true },
              { href: "/about", label: "About", enabled: true },
              { href: "/contact", label: "Contact", enabled: true },
            ],
    },
    videos: Array.isArray(parsed.videos) ? parsed.videos : [],
    blogPosts: Array.isArray(parsed.blogPosts)
      ? parsed.blogPosts
      : DEFAULT_BLOG_POSTS,
    socialShowcase: {
      eyebrow: parsed.socialShowcase?.eyebrow || "Studio Reels",
      title:
        parsed.socialShowcase?.title ||
        "Stories, shoots & campaign cuts from our desk.",
      description:
        parsed.socialShowcase?.description ||
        "Click any reel cover to open the video directly.",
      ctaLabel: parsed.socialShowcase?.ctaLabel || "Watch More Reels",
      ctaUrl:
        parsed.socialShowcase?.ctaUrl ||
        parsed.settings?.social?.instagram ||
        "https://www.instagram.com/brandoptix/",
      reelsEyebrow: parsed.socialShowcase?.reelsEyebrow || "our reels",
      reels:
        Array.isArray(parsed.socialShowcase?.reels) &&
        parsed.socialShowcase.reels.length > 0
          ? parsed.socialShowcase.reels
          : ([
              {
                id: "reel-1",
                title: "Behind the Studio Lights",
                caption: "Production Day · 9:16 Reel",
                videoUrl: "https://www.instagram.com/brandoptix/",
                thumbnailUrl: "/images/studio-direction.jpg",
              },
              {
                id: "reel-2",
                title: "Shoot Setup & Framing",
                caption: "Creator Session · Brandoptix",
                videoUrl: "https://www.instagram.com/brandoptix/",
                thumbnailUrl: "/images/reel-filming.jpg",
              },
              {
                id: "reel-3",
                title: "Creative Hook Breakdown",
                caption: "Paid Social Sprint",
                videoUrl: "https://www.instagram.com/brandoptix/",
                thumbnailUrl: "/images/strategy-craft.jpg",
              },
              {
                id: "reel-4",
                title: "Client Campaign Launch",
                caption: "Studio Cut · 9:16",
                videoUrl: "https://www.instagram.com/brandoptix/",
                thumbnailUrl: "/images/creative-production.jpg",
              },
            ] satisfies SocialReelItem[]),
    },
    clientBrands:
      Array.isArray(parsed.clientBrands) && parsed.clientBrands.length > 0
        ? parsed.clientBrands
        : [
            {
              id: "br-brandoptix",
              name: "Brandoptix",
              url: "https://brandoptix.in",
            },
            { id: "br-binita", name: "Binita Ramchandani" },
            { id: "br-greenleaf", name: "GreenLeaf Store" },
            { id: "br-patel", name: "Patel Enterprises" },
            { id: "br-globalvision", name: "GlobalVision" },
          ],
    services: Array.isArray(parsed.services)
      ? parsed.services.map((s, idx) => ({
          ...s,
          image:
            s.image ||
            DEFAULT_SERVICE_IMAGES[idx % DEFAULT_SERVICE_IMAGES.length],
          videos: Array.isArray(s.videos) ? s.videos : [],
        }))
      : [],
  };
}

export async function saveSiteContent(content: SiteContent): Promise<SiteContent> {
  await ensureDataDir();
  const updated: SiteContent = {
    ...content,
    updatedAt: new Date().toISOString(),
  };
  const tmpFile = `${CONTENT_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(updated, null, 2), "utf8");
  await fs.rename(tmpFile, CONTENT_FILE);
  return updated;
}

export async function getBookings(): Promise<BookingRequest[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(BOOKINGS_FILE, "utf8");
    const items = JSON.parse(raw) as BookingRequest[];
    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return [];
  }
}

export async function saveBookings(bookings: BookingRequest[]): Promise<void> {
  await ensureDataDir();
  const tmpFile = `${BOOKINGS_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(bookings, null, 2), "utf8");
  await fs.rename(tmpFile, BOOKINGS_FILE);
}

export async function addBooking(
  input: Omit<BookingRequest, "id" | "status" | "adminNotes" | "createdAt">
): Promise<BookingRequest> {
  const existing = await getBookings();
  const created: BookingRequest = {
    ...input,
    id: `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    status: "New",
    adminNotes: "",
    createdAt: new Date().toISOString(),
  };
  await saveBookings([created, ...existing]);
  return created;
}
