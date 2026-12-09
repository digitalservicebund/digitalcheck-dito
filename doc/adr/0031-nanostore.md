# 31. Using astro nanostores for sharing state between components

## Status

- 2026-12-09: Draft

## Context

With the Digitalcheck redesign, we consolidated the basic functionality that all wizards need (see [ADR-30](./0030-use-form-graph-engine.md)). Until then, the project did not use any store library: each wizard had its own custom solution and synced its data to local storage with a custom helper.

Our goal is one reusable data layer for every wizard. It should share state between components, load and update local storage automatically and support nested objects, so that components no longer access local storage themselves. Stored data should be parsed and validated automatically. The solution has to work in all parts of our Astro app, i.e. in React islands as well as in plain Astro `<script>`s.

## Decision

We considered two options:

1. **Keep the custom helper** and extend it into a shared solution for all wizards.
2. **Use a store library.**

We chose the store library. Keeping the custom helper would have meant rewriting it to work for every wizard, and building and maintaining state sharing between components, cross-tab syncing and framework bindings ourselves. An astro nanostore solution covers the same features and saves development time.

We use [nanostores](https://github.com/nanostores/nanostores), as recommended by Astro for [sharing state between islands](https://docs.astro.build/en/recipes/sharing-state-islands/). Nanostores are lightweight and framework agnostic.

nanostores offers two store types: atoms and maps. We use a `persistentAtom` (`@nanostores/persistent`) per wizard, because a `persistentMap` only supports flat objects with one level of depth. The atom is encoded as JSON, and on decoding, unknown fields and values that fail their zod schema are dropped. Derived state (e.g. the flow session or the resume path) is built with `computed` stores. See `src/wizard/createWizardStore.ts`.

## Consequences

### Benefits

- All components share the same store, regardless of whether they are React islands (`useStore` from `@nanostores/react`) or Astro scripts (`subscribe`).
- Local storage is updated automatically when the store changes.
- Data is synced between browser tabs.

### Drawbacks & Mitigations

- User data is only available after hydration, since the server does not know local storage. This can cause UI glitches while the page loads.
- In Astro components, the store logic lives inside the `<script>` tag, which can bloat the component files.
