# Fluen

Fluen is an editorial registry for motion-minded UI components, page templates, and AI agent skills. The current preview is a catalog prototype with a CMS-backed sample registry and a public, free-item shadcn registry endpoint.

## Local setup

1. Install Node.js 20+ and pnpm.
2. Install dependencies with `pnpm install`.
3. Copy `.env.example` to `.env.local` only when configuring integrations.
4. Start the app with `pnpm dev` and open `http://localhost:3000`.

The public catalog and free registry endpoint do not need environment variables. Accounts, billing, Pro tokens, and admin mutations are intentionally unavailable until their database, auth, and payment services are configured.

## Environment variables

See `.env.example`. Never commit real credentials. `DATABASE_URL` and `BETTER_AUTH_SECRET` are needed for account features; Google OAuth and Razorpay variables are needed only when enabling those specific flows.

## Adding a registry item

Registry records live in `.v0-cms/registry/` as Markdown with validated YAML frontmatter. Add a unique slug file, set `status: published`, choose `type`, `category`, `tags`, `framework`, `dependencies`, `free`, `version`, `license`, `source`, `original`, `preview`, and `installCount`, then include a `code` field. Do not publish non-original Pro content. Non-original installable items must use MIT and include a license notice in the emitted files. The CMS dashboard can edit this collection with `npx v0-cms start`.

Free components appear at `/api/registry` and `/api/registry/<slug>`, in shadcn registry JSON format; add a single component with `npx shadcn add https://fluen.dev/api/registry/<slug>`. The registry index can be connected as a custom shadcn registry. Templates and agent skills are browsable but are not emitted as UI registry items. The CLI package source lives at `packages/fluen-cli`; once published to npm and deployed at the registry URL, developers can run `npx fluen add <component-name>`. Pro entries are omitted from the public index and the item endpoint denies access until server-side subscription and token verification are implemented.

## Deployment

Deploy the Next.js project to Vercel. Connect a database and configure Better Auth, Google OAuth, and Razorpay credentials before activating account, paid access, subscriptions, or admin features. Add production domains to the auth trusted-origin policy when auth is implemented. Confirm webhook signature verification, idempotency, and licensing checks before enabling payments or Pro delivery.
