'use client'

import React, { ReactNode, useEffect, useState } from 'react'
import '@carbon/styles/css/styles.css'

export function Providers({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return <>{children}</>
}
