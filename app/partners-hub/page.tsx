import type { Metadata } from "next"
import { MarketingPageShell } from "@/components/sagent-marketing-sections"
import { PartnersHub } from "@/components/partners-hub"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Partners Hub",
  description:
    "Download Sagent marketing materials — logos, app screenshots, social graphics, display banners, and pre-approved copy. Everything partners need to start driving installs.",
  path: "/partners-hub",
})

export default function PartnersHubPage() {
  return (
    <MarketingPageShell>
      <PartnersHub />
    </MarketingPageShell>
  )
}
