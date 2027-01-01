import type { Metadata } from 'next'
import { AboutView } from '@/components/about/about-view'
import { fallbackAbout } from '@/lib/about-content'

export const metadata: Metadata = {
  title: 'Sobre mí',
  description:
    'Conoce la historia de Adriano Longhi Lara: su vocación de servicio, su experiencia como Presidente de Curso y sus metas para Las Condes y Chile.',
}

export default function AboutPage() {
  return <AboutView initial={fallbackAbout} />
}
