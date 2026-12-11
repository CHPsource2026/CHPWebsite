# Carolina Horse Park Foundation — Next.js

Production Next.js 16 build of the Carolina Horse Park Foundation website. The UI
is the current design, reproduced exactly from the existing app (same pages,
components, styles, and assets). Content already managed in WordPress stays
**live via GraphQL** — editing it in WordPress updates the site with no redeploy.

## Requirements

- Node.js 20+ (Node 20 LTS or 22 recommended)
- npm

## Run locally in VS Code

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build   # builds .next/ standalone output
npm start       # serves the production build on port 3000
```

## Deploy (standalone)

`next.config.mjs` sets `output: "standalone"`. After `npm run build`, the
self-contained server lives in `.next/standalone`. Copy these to the server:

```
.next/standalone/     ->  server + minimal node_modules
.next/static/         ->  copy into .next/standalone/.next/static
public/               ->  copy into .next/standalone/public
```

Then run `node server.js` (from inside `.next/standalone`).

## Configuration

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_GRAPHQL_ENDPOINT=https://cms.carolinahorsepark.com/graphql
```

If unset, the code defaults to the production CMS endpoint above.

## Architecture

- **Rendering**: App Router with a client shell (`src/app/[[...slug]]/page.tsx`)
  that mounts the React Router application. All pages fetch WordPress GraphQL in
  the browser at runtime — this is the "CMS = source of truth, no redeploy"
  behavior.
- **CMS**: `graphql-request` client in `src/app/lib/cms.ts`; live hooks in
  `src/app/hooks/*` (events, site settings, contact page, donations); CMS-driven
  components (`TeamSection`, `BoardCarousel`, `SponsorsAndFooter`).
- **Media**: local assets are served from `public/imports/` as plain URLs.
  CMS images use the current `featuredImage.sourceUrl` from GraphQL; the
  centralized helper is `src/lib/media.ts`.
- **Contact form**: posts JSON to `https://cms.carolinahorsepark.com/contact-form.php`.
  The PHP endpoint (in `public/contact-form.php`, deploy to the WordPress root)
  reads the recipient from the WordPress option `chp_contact_recipient_email`
  and sends via `wp_mail()` / Google SMTP. Changing the recipient in WordPress
  requires no Next.js rebuild.

## Domains

- Frontend: https://carolinahorsepark.com/
- CMS / GraphQL / media: https://cms.carolinahorsepark.com/

There are no references to the old `chpftestsite.com` domains.
