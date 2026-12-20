# Fluen

A catalog of React components and agent skills, with a public registry for the shadcn CLI. Built with Next.js and a Markdown CMS (`v0-cms`).

## Local setup

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

No environment variables are needed. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin (default `https://fluen-marketplace-build.vercel.app`). It is used in install commands and metadata.

## What works and what does not

- Works: the catalog, component pages, the registry API and install commands.
- Not connected: accounts, billing, Pro delivery and the Pro waitlist. The waitlist endpoint (`app/api/waitlist/route.ts`) validates the email and returns 503 until storage is added.

## Adding a registry item

Registry records live in `.v0-cms/registry/<slug>.md` as YAML frontmatter. The schema is in `v0-cms.config.ts`.

An item is served by `/api/registry` only when all of these are true: `status: published`, `type: component`, `free: true`, `original: true`, `license: MIT`, and `code` is set. Only set `original: true` for code written for Fluen. Third-party code is not accepted.

Each served item includes the source and the full MIT license text. List every npm package the source imports in `dependencies`.

## Installing a component

```bash
npx shadcn add https://fluen-marketplace-build.vercel.app/api/registry/<name>.json
```

The index is at `/api/registry`.

## Templates

Templates are hidden until one exists. `/templates` shows a Coming soon page.
# fluen.dev
