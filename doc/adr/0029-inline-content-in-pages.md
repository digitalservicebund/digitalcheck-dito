# 29. Inline content in the pages

## Status

- 2026-12-07: Accepted
- Supersedes [ADR 8](./0008-store-content-in-global-file.md) (global content file)

## Context

ADR 8 moved all text into separate content files so that it could be edited without touching templates. In practice, this indirection made it hard to tell which text is rendered where, and changing content together with its layout meant editing two places.

`zfl-website` already keeps its content in the pages ([its ADR 7](https://github.com/digitalservicebund/zfl-website/blob/main/doc/adr/0007-pages-for-content.md)). Following it continues the alignment of both sites ([ADR 27](./0027-migrate-to-astro.md)).

## Decision

We keep content as close as possible to where it is rendered, usually directly in the page (`.astro`, `.mdx`). Larger data for a single page can sit next to it (e.g. `src/pages/das-ist-neu/_changelog.ts`), values shared across pages, such as contact details, can go into `src/config/constants.ts`. For structured content, a content collection may be the better fit ([ADR 27](./0027-migrate-to-astro.md)).

## Consequences

- **What you see is where it is:** Content and layout are edited in one place.
- **Editing content means editing code:** Content changes happen in Astro/MDX files.
