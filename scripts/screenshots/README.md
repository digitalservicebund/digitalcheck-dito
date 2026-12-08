# Page Screenshots

Full-page screenshots (desktop and mobile) of all pages, e.g. for the yearly documentation. Output goes to `/screenshots/` (git-ignored).

- **Published pages:** `pnpm screenshots` builds production and captures every page of the build, including dynamic routes.
  Files: `[path]-screenshot-[year].png` and `[path]-screenshot-mobile-[year].png`
- **Retired pages:** `pnpm screenshots:retired [since]` (e.g. `2026-10-01`) captures pages removed since a date (default: January 1 of this year) into `screenshots/retired/`.
  For every commit that deleted or renamed page files (`.astro`, `.md`, `.mdx`) in `src/pages` or `src/content`, it builds the state before that commit in a temporary git worktree.

## Limitations

- Pages need a visible `<h1>`.
- Pages that redirect client-side (e.g. wizard steps that need stored answers) are skipped.
- Commits that fail to build are skipped. Builds before 2026-10-01 fail, because they fetched content from a Strapi instance that no longer exists.

## Use in Another Astro Repo

Copy this folder, add `/screenshots/` to `.gitignore` and add these scripts to `package.json`:

```json
"screenshots": "PUBLIC_STAGE=production pnpm build && playwright test --config=scripts/screenshots/playwright.config.ts",
"screenshots:retired": "scripts/screenshots/retired.sh"
```

The spec is named `pages.screenshot.ts` rather than `*.spec.ts`, so Vitest doesn't pick it up.
