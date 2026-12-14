import type React from "react"
import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Onest } from "next/font/google"
import { defaultDescription, iconPath, ogImage, ogImagePath, siteName, siteUrl, themeColor, absoluteUrl, siteKeywords } from "@/lib/seo"
import { TurnstileSiteEntry } from "@/components/turnstile-site-entry"
import "./globals.css"

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  weight: ["400", "500", "600", "700"],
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
    default: "Sagent — Quick Reply Templates. One-Tap Send.",
    template: "%s | Sagent",
  },
  description: defaultDescription,
  keywords: siteKeywords,
  authors: [{ name: "Sagent Inc" }],
  creator: "Sagent Inc",
  publisher: "Sagent Inc",
  category: "productivity",
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: siteUrl,
  },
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
    title: "Sagent — Quick Reply Templates. One-Tap Send.",
    description: defaultDescription,
    images: [
      {
        ...ogImage,
        alt: "Sagent — Quick Reply Templates App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagent — Quick Reply Templates. One-Tap Send.",
    description: defaultDescription,
    images: [ogImagePath],
    site: "@sagentsales",
    creator: "@sagentsales",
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
              alternateName: ["Sagent App", "Sagent Quick Reply"],
              operatingSystem: "iOS, Android",
              applicationCategory: "BusinessApplication, ProductivityApplication",
              description: defaultDescription,
              url: siteUrl,
              downloadUrl: "https://play.google.com/store/apps/details?id=com.sagent.app",
              screenshot: absoluteUrl("/analytics-dashboard.png"),
              featureList: [
                "Save unlimited message templates",
                "One-tap send to WhatsApp, Email, Telegram, SMS",
                "Organize templates into folders by category",
                "Works via native share sheet — no new accounts needed",
                "Appointment reminder templates",
                "Follow-up message templates",
                "Booking confirmation messages",
              ],
              offers: [
                {
                  "@type": "Offer",
                  name: "Free",
                  price: "0.00",
                  priceCurrency: "USD",
                  description: "50 sends per month, all message categories, share sheet access",
                },
                {
                  "@type": "Offer",
                  name: "Pro Monthly",
                  price: "2.49",
                  priceCurrency: "USD",
                  billingIncrement: "P1M",
                  description: "Unlimited sends, no watermark, priority support",
                },
                {
                  "@type": "Offer",
                  name: "Pro Yearly",
                  price: "24.99",
                  priceCurrency: "USD",
                  billingIncrement: "P1Y",
                  description: "Unlimited sends, no watermark, priority support — save 16% vs monthly",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                ratingCount: "1050",
                bestRating: "5",
                worstRating: "1",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is Sagent?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Sagent is a mobile app that lets you save, organize, and instantly send your most-used messages across any messaging platform — WhatsApp, Gmail, LinkedIn, SMS, and more — in under 10 seconds.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How does Sagent work?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Save your messages once in Sagent, organize them into folders, then share them to any app using your phone's native share sheet. Tap a message, pick a platform, and send. No copy-pasting, no switching between apps.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Who is Sagent built for?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Anyone who sends the same messages repeatedly — sales reps, recruiters, gym owners, hair salons, freelancers, and small business owners. If you type the same thing more than once, Sagent saves you time.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does Sagent work with WhatsApp?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Sagent works via your phone's native share sheet and sends to WhatsApp, Email, Telegram, SMS, LinkedIn, and any app that supports sharing.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is the difference between Free and Pro?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Free gives you 50 sends per month, smart folders, and share sheet access. Pro unlocks unlimited sends, removes the Sent via Sagent watermark, and adds priority support — $2.49/month or $24.99/year on the web, or $3.00/month or $32.99/year in the app.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is my data safe?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Your message templates are stored locally on your device. Sagent never reads, accesses, or transmits your conversations. Pro subscribers sign in with Google solely to verify their subscription.",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-[#37322F] relative min-h-screen">
        <TurnstileSiteEntry />
        {/* Subtle Gradient Blobs for Glassmorphism Context */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#7C3AED]/5 blur-[120px]" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-[#EC4899]/5 blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] rounded-full bg-[#3B82F6]/5 blur-[120px]" />
        </div>
        {children}
      </body>
    </html>
  )
}
