'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const GA_TRACKING_ID = 'G-6ZYZLST5H9'

export function GoogleAnalytics() {
  const pathname = usePathname()

  useEffect(() => {
    if (!GA_TRACKING_ID || process.env.NODE_ENV !== 'production') return

    window.gtag?.('config', GA_TRACKING_ID, {
      page_path: pathname,
    })
  }, [pathname])

  return null
}
