import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { asset } from '@/lib/base-path'

export const metadata: Metadata = {
  title: 'Sobre mí',
  description:
    'Conoce la historia de Adriano Longhi Lara: su vocación de servicio, su experiencia como Presidente de Curso y sus metas para Las Condes y Chile.',
}

const chapters = [
  {
    label: 'Mis raíces',
    title: 'Una vocación de servicio desde joven',
    image: '/images/congreso-jovenes.jpeg',
    alt: 'Adriano Longhi de pie junto al letrero del Congreso Jóvenes Futuro, en las escalinatas de un edificio histórico',
    paragraphs: [
      'Soy Adriano Longhi Lara, y desde muy joven he sentido una vocación profunda por el servicio a las personas. Nací en la comuna de Las Condes, en una familia que me enseñó valores que hoy guían cada una de mis decisiones: la colaboración, la solidaridad, el respeto y el compromiso.',
      'Creo en una política más cercana, que escuche y que actúe. Por eso, día a día trabajo por representar de la mejor forma posible a la sociedad chilena, entendiendo sus desafíos y buscando soluciones concretas. No ha sido un camino fácil, pero estoy convencido de que vale la pena.',
      'Los valores que ves reflejados en esta página no son solo palabras: son principios que defiendo con convicción y que orientan mi forma de hacer las cosas, incluso en los momentos más difíciles.',
    ],
  },
  {
    label: 'Mi camino',
    title: 'De Presidente de Curso a servir en lo público',
    image: '/images/sala-bandera.jpeg',
    alt: 'Adriano Longhi sentado en la testera de una sala del Congreso frente a la bandera de Chile',
    paragraphs: [
      'Durante mi paso por 1° Medio tuve el honor de ser Presidente de Curso, una experiencia que reafirmó en mí el interés por representar y trabajar por los demás.',
      'Desde entonces he buscado mantener ese compromiso, con la convicción de que la política debe estar al servicio de las personas. Mi objetivo es seguir participando activamente en la construcción de un país que mejore la calidad de vida de todos, desde distintos espacios de responsabilidad pública.',
      'Como muchos, tengo grandes sueños. Entre ellos, poder algún día aportar al país desde los más altos niveles de responsabilidad. Sin embargo, creo firmemente que ese camino se construye con trabajo, experiencia y cercanía real con las personas.',
      'Por eso, entre mis metas más próximas está servir como Alcalde de mi querida comuna de Las Condes, y también como Diputado —idealmente por el distrito 11—, contribuyendo desde espacios donde se pueden generar cambios concretos y medibles.',
    ],
  },
  {
    label: 'Lo que me mueve',
    title: 'Liderazgo cercano, serio y comprometido',
    image: '/images/congreso-sala.jpeg',
    alt: 'Adriano Longhi en el balcón de la Sala de Sesiones del Congreso Nacional',
    paragraphs: [
      'Desde pequeño me he caracterizado por ser una persona formal y comprometida con lo que hago, asumiendo responsabilidades incluso cuando no era lo habitual para mi edad.',
      'Desarrollé tempranamente un interés por los asuntos públicos. Mientras muchos de mis compañeros se enfocaban en temas cotidianos, a mí me llamaban la atención el Congreso, el Gobierno y la contingencia nacional.',
      'Hay cosas que no me son indiferentes: la injusticia, la falta de empatía, la falta de transparencia y de probidad, y las evasivas o excusas cuando una autoridad comete errores.',
      'Creo que puedo aportar desde la responsabilidad y el servicio, poniendo mi voz al servicio de las personas, trabajando con seriedad y ejerciendo un liderazgo cercano y comprometido.',
    ],
  },
]

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:px-8 md:py-24">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand-red" />
            Sobre mí
          </p>
          <h1 id="about-title" className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            El recorrido que ha dado forma a mi compromiso con la gente.
          </h1>
        </div>
        <div aria-hidden="true" className="h-2 bg-brand-red" />
      </section>

      <div className="bg-background py-16 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 md:gap-28 md:px-8">
          {chapters.map((chapter, index) => (
            <article key={chapter.title} className="grid items-start gap-10 md:grid-cols-12 md:gap-14">
              <div className={cn('md:col-span-5', index % 2 === 1 && 'md:order-2')}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted md:sticky md:top-28">
                  <Image src={asset(chapter.image)} alt={chapter.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                </div>
              </div>
              <div className="flex flex-col gap-5 md:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-widest text-brand-red">{chapter.label}</p>
                <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl">{chapter.title}</h2>
                <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
                  {chapter.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="text-pretty">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center md:px-8">
          <h2 className="text-balance text-2xl font-bold md:text-3xl">Chile lo construimos entre todos.</h2>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-brand-red"
          >
            Conversemos
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
