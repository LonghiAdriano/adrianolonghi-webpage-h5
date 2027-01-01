'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Eye, EyeOff, ImagePlus, Loader2, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

type Json = Record<string, unknown>

type LoadedSection = { id: string; data: Json }

const API_BASE = process.env.NEXT_PUBLIC_ADMIN_API_URL ?? ''

async function api(path: string, init: RequestInit): Promise<Response> {
  const res = await fetch(`${API_BASE}/functions/v1/${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init.headers },
  })
  return res
}

function SectionEditor({ section, data, password, onSaved }: {
  section: string
  data: Json
  password: string
  onSaved: () => void
}) {
  const [draft, setDraft] = useState(JSON.stringify(data, null, 2))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  async function save() {
    setSaving(true)
    setError('')
    setSaved(false)
    let parsed: Json
    try {
      parsed = JSON.parse(draft)
    } catch {
      setError('El contenido no es válido. Revisa que no hayas borrado comas o llaves.')
      setSaving(false)
      return
    }
    const res = await api('admin-api/content', {
      method: 'POST',
      body: JSON.stringify({ password, section, data: parsed }),
    })
    setSaving(false)
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      setError(body.error ?? 'No se pudo guardar. Intenta de nuevo.')
      return
    }
    setSaved(true)
    onSaved()
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-lg font-bold capitalize">{section.replace('-', ' ')}</h2>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-600">
              <Check className="size-4" aria-hidden="true" /> Guardado
            </span>
          )}
          <Button onClick={save} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            Guardar cambios
          </Button>
        </div>
      </div>
      <Textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        rows={16}
        className="font-mono text-sm"
        spellCheck={false}
      />
      <p className="text-xs leading-relaxed text-muted-foreground">
        Edita solo el texto entre comillas. Cada campo es un par &quot;nombre&quot;: &quot;texto&quot;, separado por comas. Para usar una imagen
        nueva, súbela abajo y reemplaza la dirección de la imagen por la que te entreguen.
      </p>
      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
    </div>
  )
}

function ImageUploader({ password, onUploaded }: { password: string; onUploaded: (url: string) => void }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [uploadedUrl, setUploadedUrl] = useState('')

  async function handleFile(file: File) {
    setUploading(true)
    setError('')
    const form = new FormData()
    form.append('password', password)
    form.append('file', file)
    const res = await fetch(`${API_BASE}/functions/v1/admin-api/upload`, { method: 'POST', body: form })
    setUploading(false)
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      setError(body.error ?? 'No se pudo subir la imagen.')
      return
    }
    const body = await res.json()
    setUploadedUrl(body.url)
    onUploaded(body.url)
  }

  return (
    <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-5">
      <h2 className="font-heading text-lg font-bold">Subir una imagen</h2>
      <label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary">
        {uploading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <ImagePlus className="size-4" aria-hidden="true" />}
        Elegir imagen
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) void handleFile(file)
          }}
        />
      </label>
      {uploadedUrl && (
        <div className="flex flex-col gap-1">
          <Label>Dirección de la imagen (cópiala donde corresponda)</Label>
          <Input readOnly value={uploadedUrl} onFocus={(event) => event.currentTarget.select()} />
        </div>
      )}
      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
    </div>
  )
}

export default function AdminPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  const [sections, setSections] = useState<LoadedSection[]>([])
  const [loadingSections, setLoadingSections] = useState(false)

  async function loadSections() {
    setLoadingSections(true)
    const res = await api('admin-api/content', { method: 'GET' })
    setLoadingSections(false)
    if (!res.ok) return
    const body = await res.json()
    setSections(body.sections ?? [])
  }

  useEffect(() => {
    if (!loggedIn) return
    void loadSections()
  }, [loggedIn])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setChecking(true)
    setError('')
    const res = await api('admin-api/verify', {
      method: 'POST',
      body: JSON.stringify({ password }),
    })
    setChecking(false)
    if (!res.ok) {
      setError('Contraseña incorrecta. Intenta de nuevo.')
      return
    }
    setLoggedIn(true)
  }

  if (!loggedIn) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center gap-6 px-5 py-20">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="font-heading text-3xl font-extrabold">Panel de administración</h1>
          <p className="text-muted-foreground">Ingresa la contraseña para editar el contenido del sitio.</p>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-md border border-border bg-card p-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
          {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
          <Button type="submit" disabled={checking}>
            {checking ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            Entrar
          </Button>
        </form>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-5 py-16 md:px-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-extrabold">Panel de administración</h1>
        <Button
          variant="outline"
          onClick={() => {
            setLoggedIn(false)
            setPassword('')
            router.refresh()
          }}
        >
          <LogOut className="size-4" aria-hidden="true" />
          Salir
        </Button>
      </div>
      <p className="text-muted-foreground">
        Los cambios se guardan al presionar el botón y se ven de inmediato en el sitio público, sin necesidad de volver a publicar nada.
      </p>
      {loadingSections && <Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Cargando contenido" />}
      <ImageUploader password={password} onUploaded={() => {}} />
      {sections.map((section) => (
        <SectionEditor
          key={section.id}
          section={section.id}
          data={section.data}
          password={password}
          onSaved={loadSections}
        />
      ))}
    </div>
  )
}
