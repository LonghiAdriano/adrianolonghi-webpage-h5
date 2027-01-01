'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    sociableKitWidgets?: { render?: () => void }
  }
}

export function SociableKitEmbed({ embedId }: { embedId: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (document.querySelector('script[src="https://widgets.sociablekit.com/instagram-feed/widget.js"]')) return
    const script = document.createElement('script')
    script.src = 'https://widgets.sociablekit.com/instagram-feed/widget.js'
    script.defer = true
    document.body.appendChild(script)
  }, [])

  return <div className="sk-instagram-feed" data-embed-id={embedId} ref={ref} />
}
