'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'

const WEB3FORMS_ACCESS_KEY = '9f64bd6e-3db8-42ba-83c1-e97b8b5b4a35'

type Status = 'idle' | 'sending' | 'success' | 'error'

const inputClass =
  'w-full rounded-md border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_ACCESS_KEY)
    data.append('subject', 'Solicitud de contacto página web política - Adriano Longhi')

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const result = await response.json()
      if (result.success) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center gap-4 rounded-md bg-card p-8 text-card-foreground md:p-10">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h3 className="text-2xl font-bold">¡Mensaje enviado!</h3>
        <p className="leading-relaxed text-muted-foreground">
          Gracias por escribirme. Leeré tu mensaje y te responderé a la brevedad.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="font-semibold text-primary hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-md bg-card p-6 text-card-foreground md:p-10">
      <h3 className="text-xl font-bold">Formulario de contacto</h3>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-semibold">
            Nombre completo <span className="text-brand-red" aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" placeholder="Juan Pérez Martínez" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-semibold">
            Teléfono <span className="text-brand-red" aria-hidden="true">*</span>
          </label>
          <input id="phone" name="number" type="tel" required maxLength={30} autoComplete="tel" placeholder="+56 9 2345 6789" className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-semibold">
          Correo electrónico <span className="text-brand-red" aria-hidden="true">*</span>
        </label>
        <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" placeholder="tu.email@ejemplo.com" className={inputClass} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-semibold">
          Mensaje <span className="text-brand-red" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={3000}
          placeholder="Presenta una propuesta o consulta un asunto"
          className={`${inputClass} resize-y`}
        />
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          No pudimos enviar tu mensaje. Inténtalo nuevamente o escríbeme por correo.
        </p>
      ) : null}

      <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">Los campos marcados con * son obligatorios.</p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-2 rounded-md bg-brand-red px-7 py-3.5 font-semibold text-brand-red-foreground transition-colors hover:bg-primary disabled:opacity-70"
        >
          {status === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </button>
      </div>
    </form>
  )
}
