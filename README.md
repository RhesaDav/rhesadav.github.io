# Rhesa Davinanto Portfolio

A Next.js portfolio with an interactive Three.js developer room. The design specification is in [DESIGN.md](./DESIGN.md).

## Local development

Use the Bun version declared in `package.json`.

```bash
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000.

## Validation

```bash
bun run typecheck
bun run build
```

Run the production build locally with `bun run start`.

## Deployment

Deploy the repository through Vercel's Next.js integration. Keep `bun.lock` committed so Vercel can detect Bun. Use the default Next.js build settings.
