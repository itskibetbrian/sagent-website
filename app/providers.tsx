'use client'

import React, { ReactNode, useEffect, useState } from 'react'
import {
  FluentProvider,
  webLightTheme,
  webDarkTheme,
} from '@fluentui/react-components'

export function Providers({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)

  // Only render FluentProvider on client side to avoid SSR issues
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <FluentProvider theme={webLightTheme}>
      {children}
    </FluentProvider>
  )
}
