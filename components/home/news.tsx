import { ArrowUpRight } from 'lucide-react'
import { SnapWidget } from '@snapwidget/react'
import { SectionHeading } from '@/components/tricolor-rule'
import { contact } from '@/lib/site'

export function News() {
  return (
    <section id="noticias" aria-labelledby="noticias-title" className="scroll-mt-20 bg-secondary py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 md:px-8">
        <div id="noticias-title" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Noticias"
            title="Lo último en terreno"
            description="Actividades, reuniones y novedades publicadas en mis redes sociales."
          />
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 font-semibold text-primary hover:underline"
          >
            Ver Instagram
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="overflow-hidden rounded-md border border-border bg-card p-2 md:p-4">
          <SnapWidget
            widgetId="0540929f-5008-43e2-87ea-35ab6b75adb0"
            aria-label="Publicaciones recientes de Instagram de Adriano Longhi"
            style={{ aspectRatio: '765/510', paddingBottom: '22px' }}
          />
        </div>
      </div>
    </section>
  )
}
