export type Conviction = {
  title: string
  lead: string
  body: string
}

export type ConvictionsContent = {
  heading: { eyebrow: string; title: string }
  items: Conviction[]
}

export const fallbackConvictions: ConvictionsContent = {
  heading: {
    eyebrow: 'Convicciones personales',
    title: 'Los principios que guían mi forma de pensar y actuar',
  },
  items: [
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
      body: 'Implica responder ante las personas por los actos propios y hacerse cargo de sus efectos, incluso cuando nadie está mirando.',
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
  ],
}

export function isConvictionsContent(value: unknown): value is ConvictionsContent {
  if (typeof value !== 'object' || value === null) return false
  const v = value as ConvictionsContent
  return Array.isArray(v.items) && v.items.every((i) => typeof i?.title === 'string' && typeof i?.lead === 'string' && typeof i?.body === 'string')
}
