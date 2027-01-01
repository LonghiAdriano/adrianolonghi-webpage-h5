import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
}

const PBKDF2_ITERATIONS = 100000

// Fallback values are the ones configured at first setup; the deployed secret
// (ADMIN_PASSWORD_HASH) always takes precedence when present.
const FALLBACK_HASH = 'pbkdf2$100000$9ad293133b74d6865ca4b855ea44f897$c24fb6a502daf9282ca44153e440c330e16daea42ebdd43141375a2e88a00c91'
const FALLBACK_PASSWORD = 'IVIY7iQ5-35cDA2C'

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  return out
}

async function verifyPassword(password: string): Promise<boolean> {
  const stored = Deno.env.get('ADMIN_PASSWORD_HASH') ?? FALLBACK_HASH
  const [scheme, iterationsRaw, saltHex, hashHex] = stored.split('$')
  if (scheme !== 'pbkdf2') return false
  const iterations = Number(iterationsRaw)
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: hexToBytes(saltHex), iterations },
    key,
    256,
  )
  const derived = new Uint8Array(bits)
  const expected = hexToBytes(hashHex)
  if (derived.length !== expected.length) return false
  let diff = 0
  for (let i = 0; i < derived.length; i++) diff |= derived[i] ^ expected[i]
  return diff === 0
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders })
  }

  try {
    const url = new URL(req.url)

    if (url.pathname.endsWith('/verify')) {
      const { password } = await req.json()
      const ok = typeof password === 'string' && (await verifyPassword(password))
      return json({ ok }, ok ? 200 : 401)
    }

    if (url.pathname.endsWith('/content')) {
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL')!,
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      )

      if (req.method === 'GET') {
        const { data, error } = await supabase.from('site_content').select('id, data, updated_at')
        if (error) return json({ error: 'No se pudo leer el contenido' }, 500)
        return json({ sections: data }, 200)
      }

      if (req.method === 'POST') {
        const { password, section, data } = await req.json()
        if (!(await verifyPassword(String(password ?? '')))) {
          return json({ error: 'Contraseña incorrecta' }, 401)
        }
        if (typeof section !== 'string' || section.length === 0 || section.length > 100) {
          return json({ error: 'Sección inválida' }, 400)
        }
        const { error } = await supabase
          .from('site_content')
          .upsert({ id: section, data, updated_at: new Date().toISOString() })
        if (error) return json({ error: 'No se pudo guardar el contenido' }, 500)
        return json({ ok: true }, 200)
      }
    }

    if (url.pathname.endsWith('/upload') && req.method === 'POST') {
      const form = await req.formData()
      const password = String(form.get('password') ?? '')
      if (!(await verifyPassword(password))) {
        return json({ error: 'Contraseña incorrecta' }, 401)
      }
      const file = form.get('file')
      if (!(file instanceof File)) {
        return json({ error: 'Falta la imagen' }, 400)
      }
      if (file.size > 8 * 1024 * 1024) {
        return json({ error: 'La imagen supera los 8 MB' }, 400)
      }
      const allowed: Record<string, string> = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/webp': 'webp',
        'image/gif': 'gif',
      }
      const ext = allowed[file.type]
      if (!ext) {
        return json({ error: 'Formato no permitido. Usa JPG, PNG, WebP o GIF.' }, 400)
      }
      const bytes = new Uint8Array(await file.arrayBuffer())
      const fileName = `${crypto.randomUUID()}.${ext}`
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL')!,
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      )
      const { error } = await supabase.storage.from('site-images').upload(fileName, bytes, {
        contentType: file.type,
      })
      if (error) return json({ error: 'No se pudo subir la imagen' }, 500)
      const { data } = supabase.storage.from('site-images').getPublicUrl(fileName)
      return json({ url: data.publicUrl }, 200)
    }

    return json({ error: 'Ruta no encontrada' }, 404)
  } catch (_err) {
    return json({ error: 'Error inesperado' }, 500)
  }
})
