# Ratesboard Web

Marketing site for **Ratesboard** — an enterprise-grade mortgage pricing engine (PPE) for lenders, brokers, and lock desks.

## Stack

- Next.js 15 (App Router) + TypeScript
- Netlify Next.js runtime (`@netlify/plugin-nextjs`)
- Marketing pages plus a contact-form API route (Resend). No auth or database.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To send from the contact form locally, copy `.env.example` to `.env.local` and set the variables below. Without `RESEND_API_KEY`, the form still validates and then shows a send error.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Run production build locally |
| `npm run lint` | ESLint (Next.js) |
| `npm run typecheck` | `tsc --noEmit` |

## Netlify build settings

Use these exact values when linking the site:

| Setting | Value |
| --- | --- |
| **Build command** | `npm run build` |
| **Publish directory** | `.next` |
| **Node version** | `22` (set in `netlify.toml` as `NODE_VERSION`) |

Framework: Netlify auto-detects Next.js; `netlify.toml` is included for build command, publish directory, Node version, and the Next.js plugin.

## Brand assets

Logo SVGs live in `public/brand/`. Favicons reference `public/brand/favicon.ico` and `ratesboard-icon-color.svg`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — product overview and capabilities |
| `/platform` | Platform deep dive |
| `/contact` | Request a demo (lender contact form) |
| `/privacy` | Privacy placeholder |
| `/terms` | Terms placeholder |

## Environment variables

The contact form reads these on the server only. Do not prefix them with `NEXT_PUBLIC_` and do not commit values.

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key used to send contact emails |
| `CONTACT_FROM_EMAIL` | From address for both emails. Defaults to `hello@ratesboard.com` when unset. |
| `CONTACT_TO_EMAIL` | Internal notification recipient. Defaults to `hello@ratesboard.com` when unset. |

Names only are listed in `.env.example`. Set the same variables in Netlify (Site configuration → Environment variables) for production and preview deploys. `CONTACT_FROM_EMAIL` must be on a domain verified in Resend. The lender's address is never used as the from address.

## Footer

© [Knowe LLC](https://knowe.one)