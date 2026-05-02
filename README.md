# Dental CRM — Instrucciones de Despliegue

## Prerequisitos
- Cuenta en [Supabase](https://supabase.com) (gratis)
- Cuenta en [Vercel](https://vercel.com) (gratis)
- Cuenta en [GitHub](https://github.com) (gratis)
- Node.js 18+ instalado localmente

---

## PASO 1 — Configurar Supabase (5 minutos)

1. Ve a [supabase.com](https://supabase.com) → **New project**
2. Anota tu **Project URL** y **anon public key** (los encontrarás en Settings → API)
3. Ve a **SQL Editor** → **New query**
4. Copia y pega todo el contenido de `supabase_schema.sql`
5. Ejecuta el query con el botón **Run**
6. Ve a **Authentication** → **Users** → **Add user** → crea tu usuario con email/password

---

## PASO 2 — Configurar variables de entorno locales

```bash
cp .env.example .env
```

Edita `.env` con tus valores reales:
```
VITE_SUPABASE_URL=https://TUPROJECTID.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...tu_anon_key...
```

---

## PASO 3 — Probar localmente

```bash
npm install
npm run dev
```

Abre http://localhost:5173 y verifica que el login funciona.

---

## PASO 4 — Subir a GitHub

```bash
git init
git add .
git commit -m "feat: dental crm initial"
git remote add origin https://github.com/tu-usuario/dental-crm.git
git push -u origin main
```

---

## PASO 5 — Desplegar en Vercel

1. Ve a [vercel.com](https://vercel.com) → **Add New Project**
2. Importa tu repositorio de GitHub
3. En **Environment Variables** agrega:
   - `VITE_SUPABASE_URL` = tu URL de Supabase
   - `VITE_SUPABASE_ANON_KEY` = tu anon key
4. Haz clic en **Deploy**
5. ¡Listo! Vercel te dará una URL como `dental-crm-xxxx.vercel.app`

---

## Flujo de uso

```
Login (email + password)
  ↓
Dashboard (lista de entrevistas + métricas)
  ↓
Nueva entrevista → Formulario 6 secciones (guarda por sección)
  ↓
Ver detalle → Exportar PDF (imprimir) o Excel individual
  ↓
Insights → Análisis agregado + Exportar todo a Excel
```

## Estructura del proyecto

```
src/
├── components/
│   ├── InterviewForm.jsx    # Formulario principal (6 secciones)
│   ├── InterviewList.jsx    # Lista de tarjetas en dashboard
│   ├── InterviewDetail.jsx  # Vista de lectura de una entrevista
│   ├── InsightsDashboard.jsx # Gráficas y análisis
│   └── Navbar.jsx           # Navegación
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── NewInterview.jsx
│   ├── EditInterview.jsx
│   ├── InterviewDetail.jsx
│   └── Insights.jsx
├── lib/
│   ├── supabase.js          # Cliente de Supabase
│   ├── constants.js         # Opciones y defaults del formulario
│   └── exportExcel.js       # Lógica de exportación XLSX
├── App.jsx                  # Router + Auth guard
├── main.jsx
└── index.css                # Tailwind + componentes base
```

## Notas

- El formulario guarda automáticamente cada vez que pasas de sección o presionas "Guardar"
- Si se interrumpe la entrevista, los datos están seguros en Supabase
- El PDF se genera con `window.print()` (usa Ctrl+P o Cmd+P)
- El Excel usa SheetJS y se genera completamente en el navegador (sin backend)
- RLS de Supabase protege que solo usuarios autenticados puedan ver los datos
