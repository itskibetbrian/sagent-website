"use client"

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <h1 className="text-3xl font-semibold text-[#37322F]">This page didn’t load</h1>
      <p className="max-w-md text-[#605A57]">
        Something went wrong while loading this page. Try again, or return to the home page.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-[#37322F] px-6 py-3 text-sm font-medium text-white"
        >
          Try again
        </button>
        <a href="/" className="rounded-full border border-[#37322F]/20 px-6 py-3 text-sm font-medium text-[#37322F]">
          Return home
        </a>
      </div>
    </main>
  )
}
