'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import type { AboutContent } from '@/lib/about-content'
import { fallbackAbout } from '@/lib/about-content'
import type { ConvictionsContent } from '@/lib/convictions-content'
import { fallbackConvictions, isConvictionsContent } from '@/lib/convictions-content'
import { isAboutContent } from '@/lib/about-content'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
)

function useSiteSection<T>(id: string, fallback: T, isValid: (value: unknown) => value is T): T {
  const [content, setContent] = useState<T>(fallback)

  useEffect(() => {
    let active = true
    supabase
      .from('site_content')
      .select('data')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        if (!error && data && isValid(data.data)) setContent(data.data)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [id, isValid])

  return content
}

export function useConvictionsContent(): ConvictionsContent {
  return useSiteSection<ConvictionsContent>('convicciones', fallbackConvictions, isConvictionsContent)
}

export function useAboutContent(): AboutContent {
  return useSiteSection<AboutContent>('sobre-mi', fallbackAbout, isAboutContent)
}
