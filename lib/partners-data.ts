export type AssetCategory =
  | "Logos & Brand"
  | "App Screenshots"
  | "Social Media"
  | "Banners & Display"
  | "Copy & Messaging"

export type AssetFormat = "PNG" | "SVG" | "JPG" | "ZIP" | "PDF" | "TXT"

export interface MarketingAsset {
  id: string
  title: string
  description: string
  category: AssetCategory
  format: AssetFormat
  fileSize: string
  /** Placeholder download href — replace with real CDN URLs */
  downloadHref: string
  /** Optional second format variant (e.g. SVG alongside PNG) */
  altFormat?: AssetFormat
  altDownloadHref?: string
  /** Preview background colour / gradient used instead of an image */
  previewGradient: string
  previewEmoji: string
  /** Optional real image shown in the asset preview */
  previewImage?: string
  previewImageClassName?: string
  tags: string[]
}

export const marketingAssets: MarketingAsset[] = ([
  // ── Logos & Brand ──────────────────────────────────────────────────────────
  {
    id: "logo-primary-light",
    title: "Primary Logo — Light",
    description:
      "Full-colour Sagent wordmark for use on light and white backgrounds. Includes clear-space guidelines in the accompanying PDF.",
    category: "Logos & Brand",
    format: "PNG",
    altFormat: "SVG",
    fileSize: "142 KB",
    downloadHref: "/downloads/sagent-logo-primary-light.png",
    altDownloadHref: "/downloads/sagent-logo-primary-light.svg",
    previewGradient: "from-[#F5F2F9] to-[#EDE9F6]",
    previewEmoji: "🟣",
    tags: ["logo", "wordmark", "light background"],
  },
  {
    id: "logo-primary-dark",
    title: "Primary Logo — Dark",
    description:
      "White-on-dark Sagent wordmark for use on dark, coloured, or photographic backgrounds.",
    category: "Logos & Brand",
    format: "PNG",
    altFormat: "SVG",
    fileSize: "138 KB",
    downloadHref: "/downloads/sagent-logo-primary-dark.png",
    altDownloadHref: "/downloads/sagent-logo-primary-dark.svg",
    previewGradient: "from-[#1A1512] to-[#0A0A0A]",
    previewEmoji: "⬜",
    tags: ["logo", "wordmark", "dark background"],
  },
  {
    id: "logo-icon-only",
    title: "App Icon Mark",
    description:
      "Standalone Sagent icon mark for favicons, profile pictures, and compact placements where the full wordmark doesn't fit.",
    category: "Logos & Brand",
    format: "PNG",
    fileSize: "64 KB",
    downloadHref: "/icon.png",
    previewGradient: "from-[#EDE9F6] to-[#D8CEFF]",
    previewEmoji: "✳️",
    previewImage: "/icon.png",
    previewImageClassName: "h-20 w-20 rounded-2xl object-cover shadow-md",
    tags: ["icon", "mark", "compact"],
  },
  {
    id: "brand-guidelines",
    title: "Brand Guidelines PDF",
    description:
      "Complete brand standards document covering logo usage, colour palette, typography, photography style, and tone-of-voice examples.",
    category: "Logos & Brand",
    format: "PDF",
    fileSize: "3.2 MB",
    downloadHref: "/downloads/sagent-brand-guidelines.pdf",
    previewGradient: "from-[#FFF7ED] to-[#FFEDD5]",
    previewEmoji: "📐",
    tags: ["guidelines", "brand", "typography", "colours"],
  },

  // ── App Screenshots ────────────────────────────────────────────────────────
  {
    id: "screenshots-android",
    title: "Sagent App Screenshots",
    description:
      "High-resolution Sagent app screenshot showing the Pro subscription experience. Provided at 1080 × 2124 px.",
    category: "App Screenshots",
    format: "JPG",
    fileSize: "1.5 MB",
    downloadHref: "/sagent-pro.jpg",
    previewGradient: "from-[#E8F5E9] to-[#C8E6C9]",
    previewEmoji: "📱",
    previewImage: "/sagent-pro.jpg",
    previewImageClassName: "h-full w-auto object-cover",
    tags: ["android", "google play", "screenshots"],
  },
  {
    id: "screenshots-mockups",
    title: "Send Anywhere Screenshot",
    description:
      "High-resolution Sagent send flow screenshot showing message sharing across supported apps.",
    category: "App Screenshots",
    format: "JPG",
    fileSize: "1.2 MB",
    downloadHref: "/send-anywhere.jpg",
    previewGradient: "from-[#EDE9F6] to-[#C5B5F5]",
    previewEmoji: "🖼️",
    previewImage: "/send-anywhere.jpg",
    previewImageClassName: "h-full w-auto object-cover",
    tags: ["mockup", "device", "marketing render"],
  },

  // ── Social Media ───────────────────────────────────────────────────────────
  {
    id: "social-static-pack",
    title: "Social Static Post Pack",
    description:
      "Ready-to-post square (1080 × 1080) and portrait (1080 × 1350) graphics for Instagram, Facebook, and LinkedIn. Includes 12 unique designs.",
    category: "Social Media",
    format: "ZIP",
    fileSize: "18.6 MB",
    downloadHref: "/downloads/sagent-social-static.zip",
    previewGradient: "from-[#FCE4EC] to-[#F8BBD0]",
    previewEmoji: "📸",
    tags: ["instagram", "facebook", "linkedin", "square", "portrait"],
  },
  {
    id: "social-stories-pack",
    title: "Stories & Reels Templates",
    description:
      "Vertical (1080 × 1920) story frames for Instagram and TikTok. Six editable designs featuring Sagent product shots and benefit headlines.",
    category: "Social Media",
    format: "ZIP",
    fileSize: "14.2 MB",
    downloadHref: "/downloads/sagent-stories.zip",
    previewGradient: "from-[#F3E5F5] to-[#E1BEE7]",
    previewEmoji: "🎞️",
    tags: ["stories", "reels", "vertical", "instagram", "tiktok"],
  },
  {
    id: "social-cover-images",
    title: "Social Cover Images",
    description:
      "Facebook cover (820 × 312), LinkedIn banner (1584 × 396), and Twitter/X header (1500 × 500) in Sagent's brand colours.",
    category: "Social Media",
    format: "ZIP",
    fileSize: "5.8 MB",
    downloadHref: "/downloads/sagent-social-covers.zip",
    previewGradient: "from-[#E3F2FD] to-[#BBDEFB]",
    previewEmoji: "🖊️",
    tags: ["cover", "banner", "facebook", "linkedin", "twitter"],
  },

  // ── Banners & Display ──────────────────────────────────────────────────────
  {
    id: "web-banners-standard",
    title: "Web Banner Set — Standard IAB",
    description:
      "Full set of standard IAB display ad sizes: leaderboard (728 × 90), medium rectangle (300 × 250), wide skyscraper (160 × 600), and half-page (300 × 600).",
    category: "Banners & Display",
    format: "ZIP",
    fileSize: "7.3 MB",
    downloadHref: "/downloads/sagent-web-banners-iab.zip",
    previewGradient: "from-[#E8EAF6] to-[#C5CAE9]",
    previewEmoji: "📊",
    tags: ["display ads", "IAB", "leaderboard", "rectangle"],
  },
  {
    id: "email-header-banner",
    title: "Email Newsletter Header",
    description:
      "600 px–wide email header banner in both light and dark variants. Compatible with all major email clients.",
    category: "Banners & Display",
    format: "ZIP",
    fileSize: "2.1 MB",
    downloadHref: "/downloads/sagent-email-header.zip",
    previewGradient: "from-[#FFF8E1] to-[#FFECB3]",
    previewEmoji: "📧",
    tags: ["email", "newsletter", "header"],
  },

  // ── Copy & Messaging ───────────────────────────────────────────────────────
  {
    id: "approved-copy-deck",
    title: "Approved Marketing Copy Deck",
    description:
      "Pre-approved headline options, taglines, app-store descriptions, feature bullet points, and social captions — all reviewed by our legal and brand teams.",
    category: "Copy & Messaging",
    format: "PDF",
    fileSize: "1.1 MB",
    downloadHref: "/downloads/sagent-copy-deck.pdf",
    previewGradient: "from-[#E8F5E9] to-[#A5D6A7]",
    previewEmoji: "✍️",
    tags: ["copy", "headlines", "taglines", "captions"],
  },
  {
    id: "affiliate-link-guide",
    title: "Affiliate & UTM Link Guide",
    description:
      "Step-by-step guide to building your partner tracking links with correct UTM parameters, plus link examples for common placements.",
    category: "Copy & Messaging",
    format: "PDF",
    fileSize: "0.8 MB",
    downloadHref: "/downloads/sagent-affiliate-link-guide.pdf",
    previewGradient: "from-[#F9FBE7] to-[#F0F4C3]",
    previewEmoji: "🔗",
    tags: ["affiliate", "UTM", "tracking", "links"],
  },
] satisfies MarketingAsset[]).filter((asset) => !asset.downloadHref.startsWith("/downloads/"))

export const assetCategories: AssetCategory[] = [
  "Logos & Brand",
  "App Screenshots",
  "Social Media",
  "Banners & Display",
  "Copy & Messaging",
]
