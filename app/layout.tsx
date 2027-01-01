import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Source_Sans_3 } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { asset } from '@/lib/base-path'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', weight: ['500', '600', '700', '800'] })
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans' })

export const metadata: Metadata = {
  title: {
    default: 'Adriano Longhi — Menos discursos, más comunidad',
    template: '%s · Adriano Longhi',
  },
  description:
    'Sitio oficial de Adriano Longhi Lara. Transparencia, probidad y una política cercana al servicio de la ciudadanía de Las Condes y de Chile.',
  generator: 'v0.app',
  openGraph: {
    title: 'Adriano Longhi — Menos discursos, más comunidad',
    description: 'Menos discursos, más comunidad. Al servicio de la ciudadanía de Las Condes y de Chile.',
    locale: 'es_CL',
    type: 'website',
    images: [asset('/images/sala-bandera.jpeg')],
  },
}

export const viewport: Viewport = {
  themeColor: '#0039a6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-CL" className={`${archivo.variable} ${sourceSans.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_GITHUB_PAGES !== 'true' && <Analytics />}
      </body>
    </html>
  )
}
