import type { Metadata } from "next"

export const siteUrl = "https://gosagent.com"
export const siteName = "Sagent"
export const themeColor = "#EDE9F6"

export const defaultDescription =
  "Sagent is the quick reply template app for small businesses. Save message templates once and send instantly to WhatsApp, Email, Telegram or any app — in one tap. Built for gym owners, hair salons, freelancers and anyone who sends the same messages every day."

export const iconPath = "/icon.png"
export const ogImagePath = "/analytics-dashboard.png"
export const ogImage = {
  url: ogImagePath,
  width: 1024,
  height: 569,
  alt: "Sagent — Quick Reply Templates App",
}

// Full keyword pool drawn from ASO research
export const siteKeywords = [
  // Core product
  "quick reply app",
  "message template app",
  "canned response app",
  "saved reply app",
  "text template app",
  // Use-case
  "send messages faster",
  "one tap send",
  "repeat message app",
  "message library",
  "share sheet messaging",
  // Platform integrations
  "whatsapp quick reply",
  "whatsapp business tool",
  "telegram quick reply",
  "send to whatsapp email sms",
  // Audience
  "small business messaging app",
  "freelancer productivity app",
  "gym owner messaging app",
  "salon client messages app",
  "personal trainer app",
  "client messaging app",
  "crm for freelancers",
  // Intent
  "follow up message templates",
  "appointment reminder templates",
  "booking confirmation message",
  "customer follow up app",
  "business texting app",
  "small business communication tool",
  // Brand
  "Sagent",
  "gosagent",
]

export const seoRoutes = [
  {
    path: "/",
    title: "Sagent — Quick Reply Templates. One-Tap Send.",
    description: defaultDescription,
    priority: 1,
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Sagent",
    description:
      "Sagent stores your message templates locally on your device. Learn how we handle your data and protect your privacy.",
    priority: 0.3,
  },
  {
    path: "/terms",
    title: "Terms & Conditions | Sagent",
    description:
      "Review Sagent's terms and conditions for using our quick reply message template app.",
    priority: 0.3,
  },
  {
    path: "/success",
    title: "Payment Successful | Sagent Pro",
    description:
      "Your payment was processed successfully. Welcome to Sagent Pro — unlimited sends, no watermark.",
    priority: 0,
    noIndex: true,
  },
] as const

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString()
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  publishedTime,
  modifiedTime,
  authors,
}: {
  title: string
  description: string
  path: string
  noIndex?: boolean
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
}): Metadata {
  const url = absoluteUrl(path)

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName,
      title,
      description,
      images: [
        {
          ...ogImage,
          alt: title,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImagePath],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : undefined,
  }
}
