import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE, SOCIAL_LINKS, baseUrl, SERVICE_PAGES } from "@/lib/site";
import Script from "next/script";
import { RED_APPLE_JSON_LD } from "@/lib/seo/localSchema";
import { PRIMARY_KEYWORDS, CONTENT_CATEGORY, CITY } from "@/lib/seo/adsTargeting";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";

/* Apple-display-led metadata from the ads single source. Deduplicated
   case-insensitively against the legacy keyword list so no term is repeated
   (repetition is a keyword-stuffing signal, and none of this is visible copy). */
const SEO_KEYWORDS = [
  "iPhone repair Bangalore", "iPhone screen replacement Halasuru", "iPhone back glass repair",
  "iPad repair Bangalore", "MacBook repair Halasuru", "Apple Watch repair Bengaluru",
  "AirPods repair", "iPhone battery replacement", "board-level storage IC repair", "Mac repair store",
  "Apple repair specialist Bangalore", "Red Apple Mobile Repair Store",
  ...PRIMARY_KEYWORDS,
  `${CONTENT_CATEGORY} ${CITY}`,
].filter((k, i, all) => all.findIndex((x) => x.toLowerCase() === k.toLowerCase()) === i);

/* GA4 — dormant until NEXT_PUBLIC_GA_ID is set in Vercel.
   No env var -> nothing is rendered, zero bytes shipped. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GTAG_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const BING_UET_ID = process.env.NEXT_PUBLIC_BING_UET_ID || "";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
/* Plus Jakarta Sans gives headings a premium, modern 2026 voice while the
   `--font-space` variable name keeps every existing heading style intact. */
const space = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  /* en-IN self-referencing hreflang for local-search eligibility. Sub-routes
     that export their own `alternates` must restate it (Next replaces the
     whole object per route — see services/[slug]/generateMetadata). */
  alternates: {
    canonical: baseUrl,
    languages: { "en-IN": baseUrl },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  title: {
    default: "Red Apple Mobile Repair — Apple Device Repairs, Mastered | Halasuru, Bengaluru",
    template: "%s | Red Apple Mobile Repair Store",
  },
  description: "Independent Apple repair studio on MG Road, Halasuru, Bengaluru. iPhone front glass restoration on TBK machinery, OLED displays, MacBook logic boards, iPad, Watch & AirPods. 6 Months written warranty.",
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  category: CONTENT_CATEGORY,
  /* Legacy but still read by some local-search crawlers. */
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "12.9767;77.6245",
    ICBM: "12.9767, 77.6245",
    // Apple Maps deep link for the Halasuru store (public; no secrets).
    "apple-maps": "https://maps.apple.com/?q=Red+Apple+Mobile+Repair+Halasuru+Bengaluru",
  },
  openGraph: {
    title: "Red Apple Mobile Repair — Apple Device Repairs, Mastered | Halasuru, Bengaluru",
    description: "Independent Apple repair studio on MG Road, Halasuru, Bengaluru. iPhone front glass restoration on TBK machinery, OLED displays, MacBook logic boards, iPad, Watch & AirPods. 6 Months written warranty.",
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-card.jpg`,
        width: 1200,
        height: 630,
        alt: "Red Apple Mobile Repair Store — Halasuru, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Red Apple Mobile Repair — Apple Device Repairs, Mastered | Halasuru, Bengaluru",
    description: "Independent Apple repair studio on MG Road, Halasuru, Bengaluru. iPhone front glass restoration on TBK machinery, OLED displays, MacBook logic boards, iPad, Watch & AirPods. 6 Months written warranty.",
    images: [`${baseUrl}/og-card.jpg`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true }, "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = {
  themeColor: "#dc2626",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* Service schema — one entry per repair we publish, so each shows as a service. */
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Apple device repair",
  provider: { "@id": baseUrl + "/#business" },
  areaServed: { "@type": "City", name: "Bengaluru" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Repair services",
    itemListElement: SERVICE_PAGES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title },
      url: `${baseUrl}/services/${s.slug}`,
    })),
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Store"],
  "@id": `${baseUrl}/#business`,
  name: SITE.legalName,
  alternateName: SITE.shortName,
  // Google reads `logo` from the Organization/Company entity to build the
  // logo it can show beside a search result. Absolute URL, >=112px square.
  logo: {
    "@type": "ImageObject",
    url: `${baseUrl}/icon-512.png`,
    width: 512,
    height: 512,
    caption: SITE.legalName,
  },
  image: [`${baseUrl}/logo.png`, `${baseUrl}/og-image.png`],
  url: baseUrl,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address,
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: SITE.pincode,
    addressCountry: SITE.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  openingHours: SITE.hoursSchema,
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "10:00", closes: "23:59"
  }],
  areaServed: [
    { "@type": "City", name: "Bengaluru" },
    { "@type": "Place", name: "Halasuru" },
    { "@type": "Place", name: "Indiranagar" },
    { "@type": "Place", name: "MG Road" },
    {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: 12.9767, longitude: 77.6245 },
      geoRadius: 15000,
    },
  ],
  hasMap: SITE.mapsUrl,
  sameAs: SOCIAL_LINKS.map((s) => s.href).filter(Boolean),
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
  knowsAbout: [
    "iPhone screen replacement",
    "iPhone battery replacement",
    "iPhone back glass repair",
    "iPad repair",
    "MacBook logic board repair",
    "Apple Watch repair",
    "AirPods repair",
    "Front glass restoration",
    "Board-level storage IC repair",
    "Signed firmware restore",
    "Owner-verified factory restore assistance",
  ],
};

/* Organization is a separate entity so Google can attach the brand logo,
   contact point and social profiles to the business in search results. */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${baseUrl}/#organization`,
  name: SITE.legalName,
  alternateName: SITE.shortName,
  url: baseUrl,
  logo: {
    "@type": "ImageObject",
    url: `${baseUrl}/icon-512.png`,
    width: 512,
    height: 512,
  },
  image: `${baseUrl}/og-image.png`,
  description: "Independent Apple repair studio on MG Road, Halasuru, Bengaluru. iPhone front glass restoration on TBK machinery, OLED displays, MacBook logic boards, iPad, Watch & AirPods. 6 Months written warranty.",
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address,
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: SITE.pincode,
    addressCountry: SITE.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "hi", "kn"],
  },
  sameAs: SOCIAL_LINKS.map((s) => s.href).filter(Boolean),
};

const serviceListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICE_PAGES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    url: `${baseUrl}/services/${s.slug}`,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <Script id="red-apple-theme-init" strategy="beforeInteractive">{`(function(){try{var saved=localStorage.getItem("ra-theme");var mode=saved==="dark"?"dark":"light";document.documentElement.dataset.theme=mode;}catch(_){document.documentElement.dataset.theme="light";}})();`}</Script>
      </head>
      <body className={`${inter.variable} ${space.variable} ${mono.variable} bg-white text-[var(--text)] antialiased`}>
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
          strategy="beforeInteractive"
        />
        <Script id="anchor-smooth-scroll" strategy="afterInteractive">
          {`document.addEventListener("click",function(e){const a=e.target.closest("a[href^=\"#\"]");if(!a)return;const id=decodeURIComponent(a.getAttribute("href").slice(1));if(!id)return;const target=document.getElementById(id);if(!target)return;e.preventDefault();target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});history.replaceState(null,"",a.getAttribute("href"));});`}
        </Script>
        {children}
        <PWAInstallPrompt />
        {/* Single JSON-LD array: existing entities are preserved and the local
            MobilePhoneRepair entity is merged in as one extra node. None of the
            other nodes carries an aggregateRating, so the 4.9/1103 rating in
            RED_APPLE_JSON_LD stays unique on the page. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([localBusinessSchema, organizationSchema, serviceSchema, RED_APPLE_JSON_LD]) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }} />

        {META_PIXEL_ID ? (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
          </Script>
        ) : null}
        {BING_UET_ID ? (
          <>
            <Script id="bing-uet-init" strategy="afterInteractive">
              {`window.uetq=window.uetq||[];window.uetq.push('config',{ti:'${BING_UET_ID}'});`}
            </Script>
            <Script src="https://bat.bing.com/bat.js" strategy="afterInteractive" />
          </>
        ) : null}
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:true});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}

