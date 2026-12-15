import type { Metadata } from "next"
import { ContactPageContent, MarketingPageShell } from "@/components/sagent-marketing-sections"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Contact Sagent",
  description: "Contact the Sagent team for support, product questions, or partnership enquiries.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <MarketingPageShell>
      <ContactPageContent />
    </MarketingPageShell>
  )
}
