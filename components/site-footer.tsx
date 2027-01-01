import Image from 'next/image'
import Link from 'next/link'
import { contact, navLinks } from '@/lib/site'
import { asset } from '@/lib/base-path'
import { TricolorRule } from '@/components/tricolor-rule'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <TricolorRule className="h-1.5 w-full" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="flex flex-col gap-4 md:col-span-2">
          <div className="w-fit rounded-md bg-background p-3">
            <Image
              src={asset('/images/logo-negro.png')}
              alt="Adriano Longhi — Menos discursos, más comunidad"
              width={1920}
              height={900}
              className="h-16 w-auto"
            />
          </div>
          <p className="max-w-sm leading-relaxed text-ink-foreground/70">
            Al servicio de la ciudadanía. Chile lo construimos entre todos, y cada voz cuenta.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-foreground/60">Sitio</h2>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-foreground/90 transition-colors hover:text-ink-foreground hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-foreground/60">Contacto</h2>
          <ul className="flex flex-col gap-3">
            <li>
              <a href={`mailto:${contact.email}`} className="text-ink-foreground/90 hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-ink-foreground/90 hover:underline">
                WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="text-ink-foreground/90 hover:underline">
                Instagram {contact.handle}
              </a>
            </li>
            <li>
              <a href={contact.x} target="_blank" rel="noopener noreferrer" className="text-ink-foreground/90 hover:underline">
                X {contact.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-ink-foreground/60 md:px-8">
          {'© '}
          {new Date().getFullYear()}
          {' Adriano Longhi Lara. Todos los derechos reservados.'}
        </p>
      </div>
    </footer>
  )
}
