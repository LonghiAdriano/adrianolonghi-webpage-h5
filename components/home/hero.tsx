import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { asset } from '@/lib/base-path'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-0 pt-14 md:grid-cols-12 md:px-8 md:pt-20">
        <div className="flex flex-col gap-7 pb-4 md:col-span-7 md:pb-20">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand-red" />
            Las Condes · Chile
          </p>
          <h1
            id="hero-title"
            className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Menos discursos, más comunidad.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Una política cercana, transparente y responsable, al servicio de la ciudadanía. Chile lo construimos entre todos, y cada voz cuenta.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/sobre-mi"
              className="inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3.5 font-semibold text-brand-red-foreground transition-colors hover:bg-background hover:text-primary"
            >
              Conoce mi historia
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#contacto"
              className="inline-flex items-center rounded-md border border-primary-foreground/40 px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Escríbeme
            </Link>
          </div>
        </div>

        <div className="relative md:col-span-5 md:self-end">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-md border-x-8 border-t-8 border-primary-foreground">
            <Image
              src={asset('/images/sala-bandera.jpeg')}
              alt="Adriano Longhi sentado en la testera de una sala del Congreso, frente a la bandera de Chile"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[center_75%]"
            />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-2 bg-brand-red" />
    </section>
  )
}
