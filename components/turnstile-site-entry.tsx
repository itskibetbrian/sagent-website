"use client"

import { useCallback, useEffect, useState } from "react"
import { TurnstileWidget } from "@/components/turnstile-widget"

const ENTRY_TOKEN_KEY = "sagent-turnstile-entry-token"

export function TurnstileSiteEntry() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    setShow(
      !window.sessionStorage.getItem(ENTRY_TOKEN_KEY) &&
        Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
    )
  }, [])

  const handleToken = useCallback((token: string) => {
    if (!token) return
    window.sessionStorage.setItem(ENTRY_TOKEN_KEY, token)
    setShow(false)
  }, [])

  if (!show) return null

  return (
    <aside
      className="fixed bottom-4 right-4 z-[80] max-w-[320px] rounded-2xl border border-[rgba(55,50,47,0.12)] bg-white/95 p-3 shadow-xl backdrop-blur"
      aria-label="Security check"
    >
      <p className="mb-2 text-xs font-semibold text-[#3F3A36]">
        Quick security check
      </p>
      <TurnstileWidget action="site-entry" onToken={handleToken} />
    </aside>
  )
}
