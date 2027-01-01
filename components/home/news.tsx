import { ArrowUpRight } from 'lucide-react'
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
          <iframe
            src="https://widgets.sociablekit.com/instagram-feed/iframe/25667817"
            title="Publicaciones recientes de Instagram de Adriano Longhi"
            loading="lazy"
            className="h-[460px] w-full md:h-[520px]"
          />
        </div>
      </div>
    </section>
  )
}
