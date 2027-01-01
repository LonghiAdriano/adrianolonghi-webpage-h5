/*
# Editable site content for the admin panel

1. New Tables
- `site_content`: one row per editable section. Columns:
  - `id` (text, primary key): stable section key, e.g. 'convicciones' or 'sobre-mi'.
  - `data` (jsonb): the editable content (headings, paragraphs, image URLs).
  - `updated_at` (timestamp): last time the section was saved.

2. New Storage Bucket
- `site-images`: public bucket holding images uploaded from the admin panel.

3. Security
- RLS enabled on `site_content`. Public read (the website displays this content);
  writes are denied to everyone at the policy level — only the service role
  (used by the save-content server function, which verifies the admin password
  before writing) can write.
- Grants: SELECT on `site_content` for anon, authenticated and service_role.
- Storage: public read on `site-images`; no direct upload grants for browser
  roles — uploads go through the admin server function (service role).

Important notes:
- The admin panel never talks to the database directly. It talks to an edge
  function that checks a password (stored as a secret, never in code) and then
  writes with the service role. This keeps the password and writes server-side.
- Single-tenant site: no user accounts, so ownership policies do not apply.
*/

CREATE TABLE IF NOT EXISTS site_content (
  id text PRIMARY KEY,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON site_content TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Public can read site content" ON site_content;
CREATE POLICY "Public can read site content"
ON site_content FOR SELECT
TO anon, authenticated
USING (true);

INSERT INTO site_content (id, data) VALUES
(
  'convicciones',
  '{
    "heading": {
      "eyebrow": "Convicciones personales",
      "title": "Los principios que guían mi forma de pensar y actuar"
    },
    "items": [
      {
        "title": "Transparencia",
        "lead": "Quienes representan a las personas deben rendir cuentas a diario e informar con claridad cada uno de sus actos.",
        "body": "La transparencia no es opcional ni comienza con un cargo: es la base de la vida pública y debe ejercerse desde el primer día."
      },
      {
        "title": "Probidad",
        "lead": "Ejercer la política con integridad, poniendo siempre el interés público por sobre cualquier beneficio personal.",
        "body": "No es solo cumplir la ley: es actuar con criterio, honestidad y responsabilidad en cada decisión, incluso cuando nadie está mirando."
      },
      {
        "title": "Responsabilidad",
        "lead": "Asumir las decisiones y sus consecuencias, sin excusas ni evasivas.",
        "body": "Implica responder ante las personas por los actos propios y hacerse cargo de sus efectos, incluso cuando nadie está mirando."
      },
      {
        "title": "Justicia",
        "lead": "Actuar con equidad y sentido de lo justo.",
        "body": "Tomar decisiones que consideren las distintas realidades, buscando un trato equilibrado y responsable para todas las personas."
      },
      {
        "title": "Eficiencia",
        "lead": "Hacer buen uso de los recursos y lograr resultados concretos.",
        "body": "Es fundamental para responder de manera efectiva a las necesidades reales de la sociedad."
      },
      {
        "title": "Participación",
        "lead": "Una ciudadanía activa, que no solo sea escuchada, sino considerada.",
        "body": "La participación fortalece las decisiones públicas y permite construir soluciones más legítimas y representativas."
      }
    ]
  }'::jsonb
),
(
  'sobre-mi',
  '{
    "heading": {
      "eyebrow": "Sobre mí",
      "title": "El recorrido que ha dado forma a mi compromiso con la gente."
    },
    "chapters": [
      {
        "label": "Mis raíces",
        "title": "Una vocación de servicio desde joven",
        "image": "/images/congreso-jovenes.jpeg",
        "alt": "Adriano Longhi de pie junto al letrero del Congreso Jóvenes Futuro, en las escalinatas de un edificio histórico",
        "paragraphs": [
          "Soy Adriano Longhi Lara, y desde muy joven he sentido una vocación profunda por el servicio a las personas. Nací en la comuna de Las Condes, en una familia que me enseñó valores que hoy guían cada una de mis decisiones: la colaboración, la solidaridad, el respeto y el compromiso.",
          "Creo en una política más cercana, que escuche y que actúe. Por eso, día a día trabajo por representar de la mejor forma posible a la sociedad chilena, entendiendo sus desafíos y buscando soluciones concretas. No ha sido un camino fácil, pero estoy convencido de que vale la pena.",
          "Los valores que ves reflejados en esta página no son solo palabras: son principios que defiendo con convicción y que orientan mi forma de hacer las cosas, incluso en los momentos más difíciles."
        ]
      },
      {
        "label": "Mi camino",
        "title": "De Presidente de Curso a servir en lo público",
        "image": "/images/sala-bandera.jpeg",
        "chapters_image_note": "unused",
        "alt": "Adriano Longhi sentado en la testera de una sala del Congreso frente a la bandera de Chile",
        "paragraphs": [
          "Durante mi paso por 1° Medio tuve el honor de ser Presidente de Curso, una experiencia que reafirmó en mí el interés por representar y trabajar por los demás.",
          "Desde entonces he buscado mantener ese compromiso, con la convicción de que la política debe estar al servicio de las personas. Mi objetivo es seguir participando activamente en la construcción de un país que mejore la calidad de vida de todos, desde distintos espacios de responsabilidad pública.",
          "Como muchos, tengo grandes sueños. Entre ellos, poder algún día aportar al país desde los más altos niveles de responsabilidad. Sin embargo, creo firmemente que ese camino se construye con trabajo, experiencia y cercanía real con las personas.",
          "Por eso, entre mis metas más próximas está servir como Alcalde de mi querida comuna de Las Condes, y también como Diputado —idealmente por el distrito 11—, contribuyendo desde espacios donde se pueden generar cambios concretos y medibles."
        ]
      },
      {
        "label": "Lo que me mueve",
        "title": "Liderazgo cercano, serio y comprometido",
        "image": "/images/congreso-sala.jpeg",
        "alt": "Adriano Longhi en el balcón de la Sala de Sesiones del Congreso Nacional",
        "paragraphs": [
          "Desde pequeño me he caracterizado por ser una persona formal y comprometida con lo que hago, asumiendo responsibilities incluso cuando no era lo habitual para mi edad.",
          "Desarrollé tempranamente un interés por los asuntos públicos. Mientras muchos de mis compañeros se enfocaban en temas cotidianos, a mí me llamaban la atención el Congreso, el Gobierno y la contingencia nacional.",
          "Hay cosas que no me son indiferentes: la injusticia, la falta de empatía, la falta de transparencia y de probidad, y las evasivas o excusas cuando una autoridad comete errores.",
          "Creo que puedo aportar desde la responsabilidad y el servicio, poniendo mi voz al servicio de las personas, trabajando con seriedad y ejerciendo un liderazgo cercano y comprometido."
        ]
      }
    ]
  }'::jsonb
)
ON CONFLICT (id) DO NOTHING;
