# Carolina Horse Park Foundation — Next.js SSR

Server-rendered Next.js build of the Carolina Horse Park website. Pages are rendered to HTML on the server so crawlers and LLMs can read the content. WordPress remains the live CMS for board, team, contact, donations, and site settings.

## Local

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Hostinger

Create `new.carolinahorsepark.com` as its own Node.js website, not a subfolder of the live site.

- Repository: `CHPWebsite`
- Branch: `new`
- Framework: Next.js
- Root directory: `carolina-horse-park-nextjs`
- Node.js: 22
- Build command: `build`
- Output directory: `.next`
- Environment:
  - `NEXT_PUBLIC_GRAPHQL_ENDPOINT=https://cms.carolinahorsepark.com/graphql`
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` from `.env.example`

Preview hosts such as `new.carolinahorsepark.com` send `noindex`.
