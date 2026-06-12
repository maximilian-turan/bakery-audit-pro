# Bakery Audit Pro — Bereket QMS

## Projektziel
Digitales Qualitätsmanagementsystem (QMS) für Großbäckerei Bereket, IFS Food v8 konform.
Ersetzt papierbasierte Prozesse: Temperaturmessung, Rückverfolgbarkeit, Auditmanagement, u.v.m.

## Tech Stack
- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4
- **Backend/DB:** Supabase (PostgreSQL + Row Level Security)
- **KI-Features:** Gemini API (google/genai) via Vercel Functions — kostenlos
- **Deployment:** Vercel → bereket.nextlumen.ai
- **Animationen:** motion/react (framer-motion)
- **Icons:** lucide-react

## Module (7 geplant)
1. **Dashboard** — Gesamtübersicht, KPIs, Audit-Readiness-Score
2. **Audits** — IFS Food v8 Audit-Vorbereitung und -Durchführung
3. **Temperature** — CCP/HACCP Temperaturprotokolle, Grenzwertüberwachung
4. **Traceability** — Chargen-Rückverfolgbarkeit (Rohstoff → Produkt → Kunde)
5. **Deviations** — Abweichungen, Nichtkonformitäten, Korrekturmaßnahmen
6. **Suppliers** — Lieferantenbewertung und -dokumentation
7. **Training** — Schulungsnachweise und -planung

## Projektstruktur
```
src/
├── modules/
│   ├── dashboard/
│   ├── audits/
│   ├── temperature/
│   ├── traceability/
│   ├── deviations/
│   ├── suppliers/
│   └── training/
├── lib/
│   └── supabase.ts       — Supabase Client + Mapper-Funktionen
├── components/           — Geteilte UI-Komponenten
├── App.tsx               — Root: Sidebar + Routing
└── index.css             — Design-Tokens (Tailwind @theme)
```

## Design-System
- **Primärfarbe:** Orange (`primary-600: #ea580c`)
- **Sidebar:** Dark (`surface-900: #09090b`) mit weißen Icons
- **Hauptbereich:** Hell (`surface-50`) mit weißen Cards
- **Font Display:** Outfit (Headlines)
- **Font Sans:** Inter (Fließtext)
- **Font Mono:** JetBrains Mono (Labels, Codes)
- **Micro-Label:** `.micro-label` — Klasse für ALL-CAPS Labels
- **Cards:** `rounded-3xl`, `shadow-sm`, `hover:shadow-xl`

## Coding-Konventionen
- Neue Module immer unter `src/modules/[name]/index.tsx`
- Supabase-Tabellennamen: `snake_case`
- React State: `camelCase`, DB-Mapping in `src/lib/supabase.ts`
- Keine Firebase-Abhängigkeiten (wurde durch Supabase ersetzt)
- Auto-Login: Mock-User `{ uid: 'local-user' }` — kein Auth-System nötig
- Env-Vars: `VITE_` Präfix für Client-Side (Supabase), ohne Präfix für Server (Gemini)

## Datenbank-Konventionen
Jede Tabelle hat: `id (text PK)`, `owner_id (text)`, `created_at (timestamptz)`, `updated_at (timestamptz)`
RLS: Immer aktivieren, Policy: `owner_id = 'local-user'` erlaubt (Einzelnutzer-Setup)

## Geplante Supabase-Tabellen
- `audits` — IFS-Audits (company_name, auditor_name, date, status)
- `requirements` — Audit-Anforderungen (audit_id, requirement_id, score, comment)
- `temperature_logs` — CCP-Messungen (ccp_id, value, measured_at, measured_by)
- `ccps` — CCP-Definitionen (name, min_temp, max_temp, frequency)
- `batches` — Produktchargen (batch_number, product_name, production_date)
- `ingredients` — Rohstoffeinsatz (batch_id, supplier_id, lot_number, quantity)
- `deviations` — Abweichungen (title, description, severity, status, corrective_action)
- `suppliers` — Lieferanten (name, category, rating, last_audit_date)
- `trainings` — Schulungen (title, date, trainer, employees)

## Lokaler Dev-Server
```bash
npm run dev   # startet auf http://localhost:5173
```

## Deployment
```bash
vercel --prod --yes   # deployed zu bereket.nextlumen.ai
```
Env-Vars in Vercel: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`

## Wichtige Entscheidungen
- Gemini statt Claude für KI-Features (kostenlos für Entwicklung)
- Supabase statt Firebase (bessere PostgreSQL-Kontrolle, kein Google-Login nötig)
- Kein echtes Auth-System: Mock-User reicht für Einzelnutzer-Einsatz
- Vercel Functions für API-Calls (Gemini-Key bleibt server-seitig)
