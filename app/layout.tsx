import type React from "react"
import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Onest, Plus_Jakarta_Sans } from "next/font/google"
import { defaultDescription, iconPath, ogImage, ogImagePath, siteName, siteUrl, themeColor, absoluteUrl } from "@/lib/seo"
import { Providers } from "./providers"
import "./globals.css"

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: "Sagent — Send faster. Close more.",
    template: "%s | Sagent",
  },
  description: defaultDescription,
  keywords: [
    "message sharing app",
    "sales messaging tool",
    "WhatsApp sales tool",
    "send messages faster",
    "sales templates",
    "message templates",
    "mobile sales app",
    "recruiter tool",
    "support agent tool",
    "fast messaging",
    "message organizer",
    "Sagent",
  ],
  authors: [{ name: "Sagent Inc" }],
  creator: "Sagent Inc",
  publisher: "Sagent Inc",
  category: "productivity",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [{ url: iconPath, type: "image/png" }],
    shortcut: [iconPath],
    apple: [{ url: iconPath, type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "Sagent — Send faster. Close more.",
    description: defaultDescription,
    images: [
      {
        ...ogImage,
        alt: "Sagent — Send faster. Close more.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagent — Send faster. Close more.",
    description: defaultDescription,
    images: [ogImagePath],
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
}

export const viewport: Viewport = {
  themeColor,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${onest.variable} ${instrumentSerif.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Sagent",
              operatingSystem: "iOS, Android",
              applicationCategory: "BusinessApplication, ProductivityApplication",
              description: defaultDescription,
              offers: {
                "@type": "Offer",
                price: "0.00",
                priceCurrency: "USD",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                ratingCount: "1050",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Sagent",
              url: siteUrl,
              logo: absoluteUrl("/icon.png"),
              sameAs: [
                "https://facebook.com/gosagent",
                "https://x.com/sagentsales",
                "https://instagram.com/sagentsales",
                "https://youtube.com/sagentsales",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: siteUrl,
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: siteName,
              url: siteUrl,
              description: defaultDescription,
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${siteUrl}/search?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className={`${onest.variable} ${plusJakartaSans.variable} ${instrumentSerif.variable} font-sans antialiased bg-white text-[#37322F] relative min-h-screen`}>
        {/* Subtle Gradient Blobs for Glassmorphism Context */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#7C3AED]/5 blur-[120px]" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-[#EC4899]/5 blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] rounded-full bg-[#3B82F6]/5 blur-[120px]" />
        </div>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
