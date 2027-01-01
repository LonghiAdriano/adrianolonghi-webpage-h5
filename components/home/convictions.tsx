import { SectionHeading } from '@/components/tricolor-rule'

const convictions = [
  {
    title: 'Transparencia',
    lead: 'Quienes representan a las personas deben rendir cuentas a diario e informar con claridad cada uno de sus actos.',
    body: 'La transparencia no es opcional ni comienza con un cargo: es la base de la vida pública y debe ejercerse desde el primer día.',
  },
  {
    title: 'Probidad',
    lead: 'Ejercer la política con integridad, poniendo siempre el interés público por sobre cualquier beneficio personal.',
    body: 'No es solo cumplir la ley: es actuar con criterio, honestidad y responsabilidad en cada decisión, incluso cuando nadie está mirando.',
  },
  {
    title: 'Responsabilidad',
    lead: 'Asumir las decisiones y sus consecuencias, sin excusas ni evasivas.',
    body: 'Implica responder ante las personas por los actos propios y hacerse cargo de sus efectos, incluso cuando no son favorables.',
  },
  {
    title: 'Justicia',
    lead: 'Actuar con equidad y sentido de lo justo.',
    body: 'Tomar decisiones que consideren las distintas realidades, buscando un trato equilibrado y responsable para todas las personas.',
  },
  {
    title: 'Eficiencia',
    lead: 'Hacer buen uso de los recursos y lograr resultados concretos.',
    body: 'Es fundamental para responder de manera efectiva a las necesidades reales de la sociedad.',
  },
  {
    title: 'Participación',
    lead: 'Una ciudadanía activa, que no solo sea escuchada, sino considerada.',
    body: 'La participación fortalece las decisiones públicas y permite construir soluciones más legítimas y representativas.',
  },
]

export function Convictions() {
  return (
    <section id="convicciones" aria-labelledby="convicciones-title" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:px-8">
        <div id="convicciones-title">
          <SectionHeading
            eyebrow="Convicciones personales"
            title="Los principios que guían mi forma de pensar y actuar"
          />
        </div>

        <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {convictions.map((item) => (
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
