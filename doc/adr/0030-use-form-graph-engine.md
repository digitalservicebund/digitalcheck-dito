# 30. Using form-graph-engine for Digitalcheck Wizards

## Status

- 2026-12-07: Accepted
- Supersedes: [ADR-13](./0013-use-RVF-for-forms.md),

## Context

The Digitalcheck has two wizards: the Vorprüfung (`/vorpruefung`) and the Dokumentation (`/dokumentation`). They have the same basic shape (a sequence of form steps, stored in local storage, ending in a result), but were built independently and differ in almost every layer.

This causes the following problems:

- **Duplicated work:** Bug fixes and accessibility/UX improvements have to be made twice, and often only end up in one wizard.
- **No shared data layer:** The Vorprüfung uses a small store service, the Dokumentation a large React context provider. Each wizard also has its own, slightly different `useSyncedForm` hook.
- **Complex navigation:** The Dokumentation navigation is hard to maintain, mainly because the `/erlaeuterung` sub-pages are handled as special cases based on the URL.
- **Outdated form library:** We adopted RVF (ADR 0013) for the React Router data flow, which no longer exists since the migration to Astro (ADR 0027). Today we only use it for client-side validation, which is more than we need.

Our goal is one shared wizard foundation: one way to store data, one form hook, one navigation and step model and one progress UI. The two wizards should only differ in their content (questions, schema and result logic), not in their plumbing.

## Decision

We will build both wizards on [form-graph-engine](https://github.com/digitalservicebund/form-graph-engine).

Each wizard is described by a static flow definition (`src/wizard/[wizardName]Flow.ts`). It lists the pages with their path and form schema, the transitions between them (optionally with conditions) and the first page.

At runtime, the engine creates a session from the flow definition, the user's data and the current path. The session computes everything that depends on them, such as the next and previous page, the progress, which pages are reachable and whether the wizard is complete. `src/wizard/session.ts` connects both wizards to the engine.

The engine does not render forms or store data. We store the user's data ourselves in local storage.

We will keep using zod for the form schemas.

With the engine handling navigation, the per-page form logic is simple enough to implement with plain forms and zod, so we drop RVF.

## Consequences

### Benefits

- The flow of each wizard is declared in one place instead of being spread across the code.
- Both wizards share the same navigation, progress, resume logic and sidebar status, so fixes apply to both.
- Derived flow state (next page, progress, reachability, completion) comes from the engine instead of hand-written code.
- Flows are pure TypeScript and can be tested without rendering components.
- One dependency less: client-side validation is done with zod only.
- New wizards can be added with little effort: a flow definition, a schema and an entry in `session.ts` and `stores.ts`.

### Drawbacks & Mitigations

- form-graph-engine is pre-1.0 (currently 0.0.10) and not published on npm.
- Mitigation: the engine is developed within DigitalService and we only use a small part of its API (`compileFlowConfig`, `createFlowSession`, `getSchemaFromNodeKey`). We accept the risk for now and will revisit it if the API changes often or the engine is no longer maintained.
- The wizards use new local storage keys. Existing Dokumentation data is migrated once on load (`migrateLegacyDokumentation.ts`); the migration can be considered to be removed after some time. Existing Vorprüfung answers are not migrated.

### To Do's

- `RadioGroup.tsx` and `RadioStepForm.tsx` still use RVF. Removing it is planned in [ZFL-929](https://digitalservicebund.atlassian.net/browse/ZFL-929), together with other follow-up work from the Digitalcheck redesign.
