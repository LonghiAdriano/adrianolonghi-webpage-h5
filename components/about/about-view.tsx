'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { asset } from '@/lib/base-path'
import { useAboutContent } from '@/lib/use-site-content'
import type { AboutContent } from '@/lib/about-content'

export function AboutView({ initial }: { initial: AboutContent }) {
  const about = useAboutContent()
  const content = about.chapters.length > 0 ? about : initial

  return (
    <>
      <section aria-labelledby="about-title" className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:px-8 md:py-24">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand-red" />
            {content.heading.eyebrow}
          </p>
          <h1 id="about-title" className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {content.heading.title}
          </h1>
        </div>
        <div aria-hidden="true" className="h-2 bg-brand-red" />
      </section>

      <div className="bg-background py-16 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 md:gap-28 md:px-8">
          {content.chapters.map((chapter, index) => (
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
