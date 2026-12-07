import type { Metadata, Viewport } from "next";
import { Preloader } from "@/components/Preloader";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { getSiteContent } from "@/lib/storage";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#3E206D",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const baseUrl = (
    content.seo?.siteUrl || "https://media.brandoptix.in"
  ).replace(/\/+$/, "");
  const title =
    content.seo?.defaultTitle ||
    "Brandoptix Media — Digital Marketing & Creative Agency by Brandoptix";
  const description =
    content.seo?.defaultDescription ||
    "Brandoptix Media by Brandoptix combines performance marketing, social media management, and creative video production for growing businesses.";
  const ogImage = content.seo?.ogImage || "/images/studio-direction.jpg";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${content.settings.brandName}`,
    },
    description,
    keywords: content.seo?.keywords || [
      "Brandoptix Media",
      "Brandoptix",
      "Digital Marketing Agency",
      "Performance Marketing",
      "Meta Ads",
      "Google Ads",
      "Social Media Management",
      "Video Production",
    ],
    authors: [{ name: "Brandoptix Media", url: baseUrl }],
    creator: "Brandoptix Media by Brandoptix",
    publisher: "Brandoptix",
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: baseUrl,
      siteName: content.settings.brandName,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: `${content.settings.brandName} — ${content.settings.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();
  const baseUrl = (
    content.seo?.siteUrl || "https://media.brandoptix.in"
  ).replace(/\/+$/, "");
  const preloaderLogoUrl =
    content.settings.preloaderLogoUrl ||
    content.settings.logoDarkUrl ||
    "/brand/brandoptix-media-logo-dark.svg";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: content.settings.brandName,
    url: baseUrl,
    image: `${baseUrl}${content.seo?.ogImage || "/images/studio-direction.jpg"}`,
    logo: `${baseUrl}${content.settings.logoLightUrl || "/brand/brandoptix-media-logo-light.svg"}`,
    description:
      content.seo?.defaultDescription || content.settings.tagline,
    email: content.settings.email,
    telephone: content.settings.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Roorkee",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
    parentOrganization: {
      "@type": "Organization",
      name: "Brandoptix",
      url: content.settings.parentWebsiteUrl,
    },
    sameAs: [
      content.settings.social.instagram,
      content.settings.social.linkedin,
      content.settings.social.youtube,
      content.settings.social.facebook,
    ].filter(Boolean),
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=IBM+Plex+Mono:wght@400;500&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={
          {
            "--plum-deep": content.theme?.plumDeep || "#3E206D",
            "--violet-primary": content.theme?.violetPrimary || "#6B3BB3",
            "--lavender-soft": content.theme?.lavenderSoft || "#F3EAF9",
            "--lilac-accent": content.theme?.lilacAccent || "#A087C7",
          } as React.CSSProperties
        }
        className="min-h-full flex flex-col bg-[#FFFFFF] text-[#241142]"
      >
        <SeoJsonLd data={orgSchema} />
        {(content.theme?.showPreloader ?? true) && (
          <Preloader logoUrl={preloaderLogoUrl} />
        )}
        <div className="page-smooth-enter flex min-h-full flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
