# CreatED Enclaves 2027

A standalone Next.js 16 site for the CreatED Enclaves 2027 programme.

## Start locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Required configuration

- `NEXT_PUBLIC_APPLY_URL`: the 2027 application form used by every Apply / Apply now CTA.
- `NEXT_PUBLIC_BROCHURE_URL`: the public bucket URL for the brochure PDF.
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`: used only by the brochure lead API.
- `SUPABASE_LEADS_TABLE`: optional, defaults to `brochure_leads`.

The lead table should accept `name`, `email`, `phone`, and `school` columns. The browser never receives the Supabase service role key.

## Routes

- `/` — programme landing page
- `/enclave-projects/[slug]` — one detail page for each of the eight projects
- `/api/brochure-request` — validated brochure lead capture

## Checks

```bash
npm run lint
npm run build
```
