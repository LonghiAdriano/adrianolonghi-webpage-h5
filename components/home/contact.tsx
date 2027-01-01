import { ArrowUpRight, AtSign, Mail, MessageCircle } from 'lucide-react'
import { SectionHeading } from '@/components/tricolor-rule'
import { ContactForm } from '@/components/home/contact-form'
import { contact } from '@/lib/site'

const channels = [
  { label: 'Correo', value: contact.email, href: `mailto:${contact.email}`, icon: Mail, external: false },
  { label: 'WhatsApp', value: contact.phoneDisplay, href: contact.whatsapp, icon: MessageCircle, external: true },
  { label: 'Instagram', value: contact.handle, href: contact.instagram, icon: AtSign, external: true },
  { label: 'X (Twitter)', value: contact.handle, href: contact.x, icon: AtSign, external: true },
]

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-20 bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <div id="contacto-title">
            <SectionHeading
              eyebrow="Contacto"
              title="¡Tu voz cuenta!"
              description="¿Tienes una propuesta, una inquietud o quieres sumarte? Escríbeme y te responderé personalmente."
              tone="inverted"
            />
          </div>

          <ul className="flex flex-col border-t border-primary-foreground/20">
            {channels.map((channel) => (
              <li key={channel.label} className="border-b border-primary-foreground/20">
                <a
                  href={channel.href}
                  {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 py-4"
                >
                  <channel.icon className="size-5 shrink-0 text-primary-foreground/70" aria-hidden="true" />
                  <span className="flex flex-1 flex-col">
                    <span className="text-sm text-primary-foreground/70">{channel.label}</span>
                    <span className="font-semibold">{channel.value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-primary-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
