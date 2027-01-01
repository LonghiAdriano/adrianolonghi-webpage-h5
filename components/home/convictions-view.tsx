'use client'

import { SectionHeading } from '@/components/tricolor-rule'
import { useConvictionsContent } from '@/lib/use-site-content'
import type { ConvictionsContent } from '@/lib/convictions-content'

export function ConvictionsView({ initial }: { initial: ConvictionsContent }) {
  const live = useConvictionsContent()
  const content = live.items.length > 0 ? live : initial

  return (
    <section id="convicciones" aria-labelledby="convicciones-title" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:px-8">
        <div id="convicciones-title">
          <SectionHeading eyebrow={content.heading.eyebrow} title={content.heading.title} />
        </div>

        <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <li key={item.title} className="group flex flex-col gap-4 bg-card p-7 transition-colors hover:bg-secondary md:p-8">
              <span
                aria-hidden="true"
                className="h-1 w-10 bg-primary transition-all duration-300 group-hover:w-16 group-hover:bg-brand-red"
              />
              <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
              <p className="font-semibold leading-relaxed text-foreground">{item.lead}</p>
              <p className="leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
