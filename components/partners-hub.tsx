"use client"

import { useState } from "react"
import Link from "next/link"
import { marketingAssets, assetCategories, type AssetCategory, type MarketingAsset } from "@/lib/partners-data"

// ── Format badge colour map ──────────────────────────────────────────────────
const formatColours: Record<string, string> = {
  PNG: "bg-[#E8F5E9] text-[#2E7D32]",
  SVG: "bg-[#E3F2FD] text-[#1565C0]",
  JPG: "bg-[#FFF8E1] text-[#E65100]",
  ZIP: "bg-[#F3E5F5] text-[#6A1B9A]",
  PDF: "bg-[#FCE4EC] text-[#880E4F]",
  TXT: "bg-[#E0F2F1] text-[#00695C]",
}

function FormatBadge({ format }: { format: string }) {
  return (
    <span
      className={`inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
        formatColours[format] ?? "bg-[rgba(237,233,246,0.8)] text-[#605A57]"
      }`}
    >
      {format}
    </span>
  )
}

// ── Download icon SVG ────────────────────────────────────────────────────────
function DownloadIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 1v8m0 0L5.5 6.5M8 9l2.5-2.5M2.5 11.5v1A1.5 1.5 0 004 14h8a1.5 1.5 0 001.5-1.5v-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// ── Asset card ───────────────────────────────────────────────────────────────
function AssetCard({ asset }: { asset: MarketingAsset }) {
  return (
    <article className="h-full flex flex-col border border-[rgba(55,50,47,0.12)] rounded-xl overflow-hidden bg-white hover:shadow-lg hover:border-[#B8B3AE] transition-all duration-200 group">
      {/* Preview strip */}
      <div
        className={`w-full h-32 bg-gradient-to-br ${asset.previewGradient} flex items-center justify-center shrink-0`}
        aria-hidden={asset.previewImage ? undefined : "true"}
      >
        {asset.previewImage ? (
          <img
            src={asset.previewImage}
            alt={`${asset.title} preview`}
            className={asset.previewImageClassName ?? "h-full w-full object-cover"}
          />
        ) : (
          <span className="text-5xl">{asset.previewEmoji}</span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category + format badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-medium text-[#605A57] bg-[rgba(237,233,246,0.8)] px-3 py-1 rounded-full">
            {asset.category}
          </span>
          <div className="flex items-center gap-1.5">
            <FormatBadge format={asset.format} />
            {asset.altFormat && <FormatBadge format={asset.altFormat} />}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-[#37322F] leading-snug group-hover:text-[#2A2520] transition-colors">
          {asset.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#605A57] leading-6 flex-1">{asset.description}</p>

        {/* File size + tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <span className="text-[11px] text-[#847971] border border-[rgba(55,50,47,0.12)] rounded-full px-2 py-0.5">
            {asset.fileSize}
          </span>
          {asset.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[11px] text-[#847971] border border-[rgba(55,50,47,0.12)] rounded-full px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Download actions */}
        <div className="pt-3 border-t border-[rgba(55,50,47,0.08)] flex items-center gap-2 flex-wrap">
          <a
            href={asset.downloadHref}
            download
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#37322F] text-white text-sm font-medium rounded-full hover:bg-[#a175fb] transition-colors"
          >
            <DownloadIcon />
            Download {asset.format}
          </a>
          {asset.altFormat && asset.altDownloadHref && (
            <a
              href={asset.altDownloadHref}
              download
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E0DEDB] text-[#49423D] text-sm font-medium rounded-full hover:border-[#37322F] transition-colors"
            >
              <DownloadIcon />
              {asset.altFormat}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

// ── Stats bar ────────────────────────────────────────────────────────────────
const stats = [
  { value: "13", label: "Assets available" },
  { value: "5", label: "Asset categories" },
  { value: "Free", label: "For all partners" },
]

function StatsBar() {
  return (
    <div className="w-full grid grid-cols-3 border border-[rgba(55,50,47,0.12)] rounded-xl overflow-hidden bg-white/60">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col items-center justify-center gap-0.5 py-5 px-3 text-center ${
            i < stats.length - 1 ? "border-r border-[rgba(55,50,47,0.12)]" : ""
          }`}
        >
          <span className="text-2xl sm:text-3xl font-semibold text-[#37322F] font-serif leading-tight">
            {s.value}
          </span>
          <span className="text-xs text-[#605A57] font-medium">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export function PartnersHub() {
  const [activeCategory, setActiveCategory] = useState<AssetCategory | null>(null)

  const filtered = activeCategory
    ? marketingAssets.filter((a) => a.category === activeCategory)
    : marketingAssets

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section className="section-block pt-16 sm:pt-20 md:pt-24 pb-10 md:pb-14">
        <div className="section-block-wide flex flex-col gap-8 sm:gap-10">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-[rgba(161,117,251,0.35)] bg-[rgba(161,117,251,0.08)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a175fb]" aria-hidden="true" />
            <span className="text-xs font-semibold text-[#7C3AED] uppercase tracking-widest">
              Partner Resources
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            {/* Heading block */}
            <div className="flex flex-col gap-4 max-w-2xl">
              <h1 className="text-[#37322F] text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.08] font-serif text-balance">
                Partners Hub
              </h1>
              <p className="text-[rgba(55,50,47,0.75)] text-base sm:text-lg font-normal leading-7 font-sans max-w-xl">
                Everything you need to promote Sagent — logos, screenshots, social graphics,
                display banners, and pre-approved copy. Download what you need and start
                driving installs today.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#37322F] text-white text-sm font-medium rounded-full hover:bg-[#a175fb] transition-colors"
                >
                  Become a partner
                </Link>
                <a
                  href="/downloads/sagent-brand-guidelines.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#E0DEDB] text-[#49423D] text-sm font-medium rounded-full hover:border-[#37322F] transition-colors"
                >
                  <DownloadIcon />
                  Brand guidelines PDF
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="w-full lg:w-72 shrink-0">
              <StatsBar />
            </div>
          </div>
        </div>
      </section>

      {/* ── Usage guidelines callout ─────────────────────────────────────────── */}
      <section className="section-block">
        <div className="section-block-wide">
          <div className="w-full p-5 sm:p-6 rounded-xl bg-[rgba(161,117,251,0.08)] border border-[rgba(161,117,251,0.25)] flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="text-3xl shrink-0" aria-hidden="true">📋</span>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#37322F]">Usage guidelines</p>
              <p className="text-sm text-[#605A57] leading-6">
                All assets are licensed for Sagent partner promotional use only. Do not alter
                the logo, change brand colours, or use assets in a misleading context.
                Questions?{" "}
                <Link href="/contact" className="underline underline-offset-2 hover:text-[#a175fb] transition-colors">
                  Contact the partnerships team.
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Asset library ───────────────────────────────────────────────────── */}
      <section className="section-block">
        <div className="section-block-wide flex flex-col gap-8 sm:gap-10">
          {/* Section header */}
          <div className="flex flex-col gap-2">
            <h2 className="text-[#37322F] text-2xl sm:text-3xl font-semibold leading-tight font-sans">
              Marketing Asset Library
            </h2>
            <p className="text-[#605A57] text-sm sm:text-base leading-6 font-sans">
              Filter by category, then download individual files or full packs.
            </p>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === null
                  ? "bg-[#37322F] text-white"
                  : "border border-[#E0DEDB] text-[#49423D] hover:border-[#37322F]"
              }`}
            >
              All assets
              <span className="ml-1.5 text-xs opacity-60">({marketingAssets.length})</span>
            </button>
            {assetCategories.map((cat) => {
              const count = marketingAssets.filter((a) => a.category === cat).length
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-[#37322F] text-white"
                      : "border border-[#E0DEDB] text-[#49423D] hover:border-[#37322F]"
                  }`}
                >
                  {cat}
                  <span className="ml-1.5 text-xs opacity-60">({count})</span>
                </button>
              )
            })}
          </div>

          {/* Results count */}
          <p className="text-xs text-[#847971] -mt-2">
            Showing {filtered.length} of {marketingAssets.length} assets
            {activeCategory ? ` in "${activeCategory}"` : ""}
          </p>

          {/* Asset grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Download all CTA ────────────────────────────────────────────────── */}
      <section className="section-block">
        <div className="section-block-wide">
          <div className="w-full p-8 sm:p-10 md:p-12 rounded-2xl bg-[#37322F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-lg">
              <h3 className="text-[#FBFAF9] text-xl sm:text-2xl font-semibold font-sans leading-snug">
                Need the full asset pack?
              </h3>
              <p className="text-[#D2C6BF] text-sm sm:text-base leading-6 font-sans">
                Download all logos, screenshots, social graphics, and copy in a single ZIP —
                everything in one place, ready to unzip and go.
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <a
                href="/downloads/sagent-partner-full-pack.zip"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#a175fb] text-white text-sm font-semibold rounded-full hover:bg-[#8B5CF6] transition-colors whitespace-nowrap"
              >
                <DownloadIcon />
                Download full pack (ZIP)
              </a>
              <span className="text-[#847971] text-xs text-right">~52 MB · All categories</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact / support footer strip ──────────────────────────────────── */}
      <section className="section-block">
        <div className="section-block-wide">
          <div className="w-full p-6 md:p-8 bg-[rgba(237,233,246,0.5)] rounded-xl border border-[rgba(55,50,47,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-semibold text-[#37322F]">
                Can't find what you need?
              </h3>
              <p className="text-sm text-[#605A57]">
                Reach out and our partnerships team will get you sorted.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#37322F] text-white text-sm font-medium rounded-full hover:bg-[#a175fb] transition-colors whitespace-nowrap shrink-0"
            >
              Contact partnerships →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
