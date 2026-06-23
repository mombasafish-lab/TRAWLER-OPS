# Pwani Deep Sea — Trawler Operations Command System

A web-based operations console for a commercial deep-sea trawler operation
(MV Kaskazi · 40 t · Shimoni, Kenya): dashboards, trips, catch, cold-chain
inventory, sales, receivables, finance, crew, compliance, traceability and
market intelligence — with role-based access and dark/light mode.

Built with **React + Vite**. Deploys on **Netlify** from **GitHub**, with
**Supabase** as the optional database + auth backend.

> Ships with realistic demo data so it runs and looks complete out of the box.
> See `docs/SUPABASE.md` to connect a live database and real logins.

---

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the printed `localhost` URL. Sign in with a demo account:

| Username  | Password  | Role                  |
|-----------|-----------|-----------------------|
| `admin`   | `kaskazi` | System Administrator  |
| `senior`  | `shimoni` | Senior Staff          |
| `investor`| `pwani`   | Investor              |

> These demo logins live in the front-end code — fine for a prototype, **not**
> real security. Replace them with Supabase Auth before any live use
> (`docs/SUPABASE.md`, Stage 3).

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Deploy (GitHub → Netlify)

1. Push this folder to a new GitHub repository.
2. In Netlify: **Add new site → Import an existing project → GitHub**, choose the repo.
3. Netlify reads `netlify.toml` automatically (build `npm run build`, publish `dist`).
4. Every `git push` now redeploys the site. That's your update-from-anywhere workflow.

## Add the database + real auth

Follow `docs/SUPABASE.md`. Short version: run `supabase/schema.sql` in your Supabase
project, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables
(locally in `.env`, and in Netlify), then swap the mock login and demo arrays for
Supabase queries using the worked example in the guide.

## Project layout

```
trawler-ops/
├─ index.html
├─ netlify.toml          Netlify build + SPA routing
├─ package.json
├─ vite.config.js
├─ .env.example          template for Supabase keys
├─ src/
│  ├─ main.jsx           React entry
│  ├─ App.jsx            the whole console (UI + demo data)
│  ├─ index.css          base reset
│  └─ lib/supabase.js    Supabase client (inactive until env vars are set)
├─ supabase/
│  └─ schema.sql         tables, roles, row-level security, seed data
└─ docs/
   └─ SUPABASE.md        step-by-step backend integration
```

## Notes

- The login screen's vessel image is a built-in illustration. To use a real photo,
  replace the `VesselArt` component in `src/App.jsx` with an `<img>` (a comment marks
  the spot).
- Replace the demo company name, vessel details and figures with your own before
  showing this to auditors or investors.
