# VERITY Build Specification v1.0
### For Direct Implementation by Claude Code

*This document is governed by, and must remain consistent with, the VERITY Product Constitution v1.0, the Credit Protocol Curriculum Freeze v1.0, the Credit Protocol Product Specification v1.0, and the VERITY Design Constitution v1.0. Where this document makes a technical decision, it is final unless it conflicts with one of those four documents, in which case those documents govern and this one must be revised. Claude Code should be able to begin work directly from this document without requesting further architectural decisions.*

---

## 1. TECHNOLOGY STACK

- **Frontend framework:** Next.js (App Router), TypeScript throughout. Chosen for server-rendered content (fast, low-motion initial loads consistent with the Design Constitution's calm-over-flashy standard), file-based routing that maps cleanly to the Atlas → Protocol → Act → Step hierarchy, and strong Supabase integration support.
- **Backend / data / auth:** Supabase (Postgres, Auth, Row Level Security, Storage). Chosen because the product's entire data model is relational and hierarchical (Step → Act → Protocol → Atlas), and Supabase's RLS model maps directly onto "her data belongs to her" as a database-enforced guarantee, not just an application-layer convention.
- **Styling:** Tailwind CSS, configured entirely through Design Tokens (Section 8) derived from the Design Constitution — no ad hoc utility values used outside the token set.
- **Forms:** React Hook Form with schema validation (Zod) for every Step's input fields, matching the Curriculum Freeze's per-Step validation rules exactly.
- **State management:** React Server Components for read-heavy views (Act views, Output views); minimal client-side state (React Context + component-local state) for in-progress Step interactions. No global client state library (e.g., Redux) is needed given the product's low interactivity complexity — introducing one would be over-engineering relative to actual state needs.
- **PDF/print generation:** A server-side rendering approach (e.g., a headless-browser print pipeline) that renders the existing Operating Manual view to PDF, rather than maintaining a separate print-specific template — consistent with "one computed view, not a duplicated document."
- **Testing:** Vitest (unit), Playwright (end-to-end and interaction flows), axe-core (accessibility, automated layer only — see Section 20).
- **Deployment:** Vercel (frontend/Next.js), Supabase-hosted Postgres/Auth/Storage (managed).
- **Monitoring:** Vercel's built-in observability plus Supabase's built-in logging/metrics; a lightweight error-tracking service for client-side exceptions.

---

## 2. REPOSITORY STRUCTURE

```
verity/
├── apps/
│   └── web/                  — the Next.js application (single app for now; monorepo shape anticipates future apps)
├── packages/
│   ├── design-tokens/        — Section 8; consumed by apps/web and any future app
│   ├── content/               — Section 7; Step/Act copy, structured as versioned content, not hardcoded in components
│   ├── ui/                    — Section 9 shared components
│   └── supabase-schema/       — SQL migrations, RLS policies, seed data
├── supabase/
│   ├── migrations/
│   └── seed/
├── tests/
│   ├── unit/
│   ├── e2e/
│   └── a11y/
└── docs/
    ├── product-constitution.md
    ├── curriculum-freeze.md
    ├── product-specification.md
    ├── design-constitution.md
    └── build-specification.md   (this document)
```

A monorepo shape is used from the start — even with only one Protocol and one app — specifically because Section 21 (Future Protocol Support) and Section 22 (Future Atlas Support) require the content, design-token, and schema packages to be reusable without restructuring later.

---

## 3. FOLDER STRUCTURE (apps/web)

```
apps/web/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── account/
│   ├── atlas/
│   │   └── page.tsx                       — Atlas Home
│   ├── credit-protocol/
│   │   ├── page.tsx                       — Protocol Library
│   │   ├── act/[actId]/
│   │   │   ├── page.tsx                   — Act view
│   │   │   └── step/[stepId]/page.tsx     — Step view
│   │   ├── snapshot/page.tsx
│   │   ├── mechanism-map/page.tsx
│   │   ├── plan/page.tsx
│   │   └── operating-manual/page.tsx
│   └── support/
├── components/
│   ├── interactions/                       — one component per Signature Interaction (16 total)
│   ├── states/                             — shared Empty/Saved/Error/Loading components
│   ├── editorial/                          — Lens/Principle/Truth/Practice/Standard renderer
│   └── navigation/
├── lib/
│   ├── supabase/                           — client + server helpers
│   ├── content/                            — content-loading utilities
│   └── validation/                         — Zod schemas, one per Step
└── styles/
    └── tokens.css                          — generated from packages/design-tokens
```

Every Signature Interaction gets its own component under `components/interactions/`, named to match its Curriculum Freeze identifier (e.g., `OpeningReflectionBuilder.tsx` for `VER-A1-S1`) so there is a direct, traceable, one-to-one mapping between curriculum documentation and code.

---

## 4. DATABASE DESIGN

Two categories of data: **reference data** (the fixed structure of Protocols/Acts/Steps, identical for every customer) and **customer data** (what a specific customer has built). This separation is required so the product's fixed four-Act structure (Product Constitution, Section 4) is never accidentally customer-editable, while her own inputs remain fully hers.

**Reference tables** (read-only at runtime, seeded from the Curriculum Freeze):
- `protocols` — id, slug (`credit-protocol`), title, description
- `acts` — id, protocol_id, order (1–4), title, transformation_statement
- `steps` — id, act_id, order (1–4), internal_identifier (`VER-A1-S1`), title
- `step_field_schemas` — id, step_id, field definitions (matches Curriculum Freeze Fields 10–11 per Step), required/optional flags

**Customer data tables:**
- `customers` — managed by Supabase Auth (`auth.users`); no separate customer profile table needed beyond what Supabase Auth provides plus minimal extension fields (display name) in a `customer_profiles` table.
- `protocol_instances` — id, customer_id, protocol_id, status (`in_progress` / `complete`), created_at, completed_at
- `step_outputs` — id, protocol_instance_id, step_id, data (structured JSON matching that Step's field schema), completed_at, updated_at
- `act_outputs_cache` — id, protocol_instance_id, act_id, computed_view (JSON, cached render of the assembled Act Output), generated_at *(cache only — see note below)*
- `atlas_entries` — id, customer_id, protocol_id, protocol_instance_id, completed_at

**Critical rule:** `act_outputs_cache` and any future "Operating Manual" cache are **derived, invalidatable caches**, never the source of truth. The source of truth for every artifact is always the underlying `step_outputs` rows. Any cache must be regenerated whenever a contributing `step_outputs` row changes (see Section 15).

**Why this shape:** it mirrors the Product Specification's Section 4 hierarchy exactly (reference structure vs. customer data), keeps every Step Output individually addressable per the Product Constitution's engineering principle, and cleanly separates "the four fixed Acts" (never customer-writable) from "what she built inside them" (always customer-writable, always hers).

---

## 5. SUPABASE ARCHITECTURE

- **Auth:** Supabase Auth (email/password plus magic-link option) handles account creation and session management. Stan Store purchase delivery triggers account provisioning via a webhook that creates the `customers` record and the initial `protocol_instances` row for the purchased Protocol.
- **Database:** Postgres, accessed through Supabase's client libraries from Next.js Server Components and Server Actions — no direct client-side database queries bypass RLS.
- **Storage:** Supabase Storage is used only for generated PDF exports of the Operating Manual (Section 16) — no customer-uploaded files exist anywhere in this product (consistent with the data ethics principle of minimal necessary data).
- **Realtime:** Not required for v1 — there is no multi-user or collaborative editing scenario; standard request/response is sufficient. Do not introduce Supabase Realtime subscriptions unless a genuine future feature requires them.
- **Edge Functions:** Used for two specific server-side operations: (1) Stan Store webhook handling (account/protocol provisioning), (2) Operating Manual PDF generation trigger.

---

## 6. AUTHENTICATION

- Every route under `/atlas`, `/credit-protocol/*`, and `/account` requires an authenticated Supabase session; unauthenticated requests redirect to `/login`.
- No public preview, guest mode, or shareable link exists for any Step, Act, or Output screen, per the Product Specification's Section 23.
- Session tokens are managed via Supabase's standard cookie-based session handling in Next.js middleware — sessions persist across a full multi-field Step interaction without requiring re-authentication mid-flow (explicit requirement from Product Specification Section 23, to prevent data loss risk).
- Password reset follows Supabase Auth's standard flow; no custom reinvention needed.

---

## 7. AUTHORIZATION

- **Authorization model:** every customer may only ever read or write her own `protocol_instances`, `step_outputs`, and `atlas_entries` rows. There is no role above "customer" in the current product — no customer can view another customer's data under any circumstance.
- **Administration/support access** (Product Specification Section 22) is implemented as a separate, explicitly scoped support role, granted only through Supabase's service-role key on the server side for specific, audited support operations (e.g., viewing which Steps a customer has completed to assist a support ticket) — never granted as a standing elevated client-side role, and never permitted to edit customer content on her behalf (per the Product Specification's explicit prohibition).

---

## 8. ROW LEVEL SECURITY

RLS is enabled on every customer-data table, with policies enforcing:

```sql
-- protocol_instances
CREATE POLICY "customers manage their own protocol instances"
ON protocol_instances FOR ALL
USING (auth.uid() = customer_id)
WITH CHECK (auth.uid() = customer_id);

-- step_outputs
CREATE POLICY "customers manage their own step outputs"
ON step_outputs FOR ALL
USING (
  auth.uid() = (
    SELECT customer_id FROM protocol_instances
    WHERE protocol_instances.id = step_outputs.protocol_instance_id
  )
)
WITH CHECK (
  auth.uid() = (
    SELECT customer_id FROM protocol_instances
    WHERE protocol_instances.id = step_outputs.protocol_instance_id
  )
);

-- atlas_entries
CREATE POLICY "customers view their own atlas entries"
ON atlas_entries FOR SELECT
USING (auth.uid() = customer_id);
-- atlas_entries are INSERT-only via a server-side function (see Section 15), never customer-writable directly.
```

Reference tables (`protocols`, `acts`, `steps`, `step_field_schemas`) have RLS enabled with a single public-read policy and no client-side write policy at all — these are only ever modified via migration, never at runtime, by anyone.

**Support-role access** to customer data (Section 7) bypasses RLS only through the service-role key on trusted server-side functions, never through a client-exposed elevated policy — this is a deliberate architectural choice so that "no admin override of customer content" (Product Specification Section 22) is enforced at the database layer, not merely by application-code convention that could be bypassed by a future engineer under deadline pressure.

---

## 9. ENVIRONMENT VARIABLES

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY        (server-only; never exposed client-side)
STAN_STORE_WEBHOOK_SECRET
PDF_GENERATION_SERVICE_KEY        (if a third-party rendering service is used)
ERROR_TRACKING_DSN
NEXT_PUBLIC_ENVIRONMENT           (development / staging / production)
```

No environment variable ever contains a customer-identifying value. `SUPABASE_SERVICE_ROLE_KEY` must only be referenced in server-side code paths (Edge Functions, Server Actions) and must never be bundled into any client-shipped JavaScript — this should be verified as part of the Code Review Checklist (Section 24).

---

## 10. CONTENT ARCHITECTURE

All editorial copy (Lens, Principle, Truth, Practice, Standard, interface copy, microcopy, empty/saved/error states) from the Curriculum Freeze is stored as structured content — not hardcoded inline in components — under `packages/content/credit-protocol/`, organized one file per Step (e.g., `VER-A1-S1.ts`), each exporting a typed object matching the Curriculum Freeze's Fields 1–21 structure.

**Why:** this keeps content editable by non-engineering staff (Product Specification Section 22's administration requirement) without a code deployment for pure copy changes, and it keeps the eventual second Protocol (Home, Insurance) a matter of adding a new content package, not restructuring components (Section 21).

Each content file's shape:
```ts
export const VER_A1_S1 = {
  internalId: "VER-A1-S1",
  title: "Capability, Not Information",
  transformation: "...",
  editorialOpening: "...",
  distilledPrinciple: "...",
  productionCopy: "...",
  scenario: "...",
  interactionCopy: { ... },
  fields: [ ... ],           // matches Product Spec Section 10 + validation rules
  states: { empty, saved, error },
  keyTakeaway: "...",
  transition: "...",
} as const;
```

---

## 11. COMPONENT ARCHITECTURE

- **One Signature Interaction component per Step (16 total)**, each self-contained: it receives its content object (Section 10) and its prior-Step data dependencies (Section 18's data flow) as props/server data, renders its own fields, and calls a shared `useStepOutput` hook to read/write its `step_outputs` row.
- **Shared state-rendering components** (`EmptyState`, `SavedState`, `ErrorState`, `LoadingState`) are used by every interaction component — no interaction component defines its own bespoke state UI, ensuring the Design Constitution's consistency rules (Sections 24–26) are structurally enforced, not just stylistically encouraged.
- **The Editorial Block component** renders Lens/Principle/Truth/Practice/Standard content with the fixed visual treatment defined in Design Constitution Section 14, taking only content as input — no Step-specific visual variation is possible through this component by design.
- **Act Output components** (Credit Snapshot, Mechanism Map, Personal Credit Protocol, Operating Manual) are each a dedicated "assembled document" component that queries and composes the relevant `step_outputs` rows live — never pre-rendered from the cache alone without a freshness check (see Section 15).

---

## 12. DESIGN TOKENS

Generated from the Design Constitution and consumed as CSS custom properties / Tailwind theme config:

```
colors:
  --color-background: [warm off-white]
  --color-ink: [deep warm charcoal]
  --color-ink-muted: [muted variant for helper text]
  --color-accent: [single muted accent — clay/verdigris/brass family]
  --color-border: [hairline gray, low contrast]
  --color-error-text: [same as ink — no saturated red]

typography:
  --font-serif: [editorial typeface]
  --font-sans: [interface typeface]
  --type-scale-principle: [largest]
  --type-scale-headline
  --type-scale-body
  --type-scale-label
  --type-scale-micro

spacing:
  --space-unit: [base unit]
  --space-1 through --space-8 (multiples of --space-unit)

radius:
  --radius-card: [single small, consistent value]

motion:
  --duration-transition: [brief, defined value]
  --easing-standard: [simple, non-bouncy easing curve]
```

No component may introduce a raw color, font, spacing, or radius value outside this token set — this is enforced via linting (Section 23) as a hard rule, not a style guideline, since the Design Constitution's entire premise depends on system-wide consistency.

---

## 13. SHARED COMPONENTS

Beyond the state and editorial components in Section 11:

- `ActProgressIndicator` — qualitative-only, per Design Constitution Section 12.
- `OperatingManualLink` — persistent nav element per Product Spec Section 3.
- `PrimaryButton` / `TextButton` — the only two button components in the system, per Design Constitution Section 8.
- `FieldWrapper` — standard label/input/helper-text/error composition used by every form field across all 16 Steps.
- `DateField` — shared date input with text-entry fallback, used everywhere a date is captured.
- `KnownEstimatedUnknownMarker` — shared visual/text marker component used in the Mechanism Map, Credit Timeline, and Cause-and-Effect displays.
- `ComposedDocumentView` — the shared "assembled document" rendering shell used by all four Act Outputs and the final Operating Manual.

---

## 14. ROUTING

Routing follows the Product Specification's Section 5 route table exactly, implemented via Next.js App Router file-based routing (Section 3 above). Route guards:

- Any `/credit-protocol/act/[actId]/step/[stepId]` request checks that all Steps in all lower-numbered Acts, and all lower-numbered Steps within the current Act, are already complete (per Product Spec Section 19's sequential access rule) — if not, redirect to the nearest incomplete prerequisite Step rather than rendering a broken pre-population state.
- `/credit-protocol/operating-manual` is only fully renderable once Act IV, Step 4 is complete; prior to that, it may show a partial-preview state or redirect to the Protocol Library, per product decision (flag for confirmation — see Section 21's open item on partial views).

---

## 15. STATE MANAGEMENT

- **Server state (source of truth):** all `step_outputs`, `protocol_instances`, and `atlas_entries` rows in Supabase Postgres.
- **Client state:** limited to in-progress, not-yet-saved form field values within a single active Step, held in local component state (React Hook Form's internal state) until an autosave or explicit save fires.
- **No client-side global store duplicates server data.** Every read of a Step Output, Act Output, or Atlas entry goes through a server-side fetch (Server Component or Server Action) — this avoids the class of bugs where a client cache goes stale relative to the actual database record, which would be especially damaging given how heavily this product depends on later Steps trusting earlier Steps' saved data.
- **Cache invalidation rule:** any write to a `step_outputs` row must trigger invalidation (not necessarily immediate regeneration) of any `act_outputs_cache` row that depends on it. Regeneration may happen lazily on next read rather than eagerly on every write, to avoid unnecessary compute, but a stale cache must never be served as current.

---

## 16. AUTOSAVE

- Every Step's form autosaves on a short debounce (field blur or a brief pause in typing, whichever is more natural to the field type) — not only on an explicit "Save" button press, given the Product Specification's emphasis on protecting customer data from loss.
- Autosave writes directly to that Step's `step_outputs.data` field as a partial, in-progress JSON object; the Step's `completed_at` timestamp is only set once the Step's specific completion condition (Curriculum Freeze Field 19) is actually met — a partially-filled, autosaved Step is not the same as a completed one, and the UI must reflect that distinction (in-progress vs. complete) accurately.
- Autosave failures surface the Error State (Design Constitution Section 24) without discarding the customer's in-progress, not-yet-successfully-saved field values from the visible form — she should never lose visible text even if the underlying save call fails.

---

## 17. PROGRESS TRACKING

- Progress is tracked at three levels: Step (`completed_at` set or null), Act (all four child Steps complete), Protocol (Act IV Step 4 complete, `protocol_instances.status = 'complete'`).
- No numeric percentage is computed or stored anywhere for customer-facing display, per Design Constitution Section 12 — internal analytics (Product Spec Section 25) may compute completion depth for reporting purposes, but this must remain a backend/analytics concern, never surfaced as a customer-facing percentage.
- `protocol_instances.status` transitions from `in_progress` to `complete` exactly once, triggered by the same server-side function that creates the `atlas_entries` row (Section 18), keeping both state changes atomic.

---

## 18. OPERATING MANUAL GENERATION

- The Operating Manual is generated as a **Server Component render**, not a stored document, composing:
  1. `step_outputs` for A1-S1 through A1-S4 → Credit Snapshot section
  2. `step_outputs` for A2-S1 through A2-S4 → Mechanism Map section
  3. `step_outputs` for A3-S1 through A3-S4 → Personal Credit Protocol section
  4. `step_outputs` for A4-S1 through A4-S3 → Goal Alignment/Readiness section
  5. `step_outputs` for A1-S1 and A4-S4 → side-by-side reflection section
- On Act IV, Step 4 confirmation, a server-side function performs, atomically: (a) sets `protocol_instances.status = 'complete'` and `completed_at`, (b) inserts the `atlas_entries` row, (c) optionally pre-warms the `act_outputs_cache` for immediate fast rendering of the completion screen.
- This function must be idempotent — re-invoking it (e.g., due to a client retry) must not create duplicate `atlas_entries` rows (enforce via a unique constraint on `protocol_instance_id` in `atlas_entries`).

---

## 19. PRINT SYSTEM

- The Operating Manual's existing Server Component render is used as the single source for both on-screen viewing and print/PDF export — no separate print-specific template is authored, consistent with the Constitution's "computed, not duplicated" principle.
- PDF generation is triggered on-demand (customer requests a download/print), not generated proactively on every completion, to avoid unnecessary compute and storage.
- The generated PDF must preserve the Design Constitution's typographic hierarchy and Known/Estimated/Unknown distinctions using print-safe equivalents (text labels, not reliant on screen-only color rendering) — verify print output against Design Constitution Section 19 (Accessibility) requirements, since a printed page cannot carry `aria-live` announcements or interactive states.
- Generated PDFs are stored in Supabase Storage, scoped by RLS-equivalent access policy so a customer can only retrieve her own generated file.

---

## 20. FUTURE PROTOCOL SUPPORT

- Adding a second Protocol (e.g., Home) requires: (1) a new row in `protocols`, (2) new `acts`/`steps`/`step_field_schemas` reference rows (still conforming to the fixed four-Act structure per Product Constitution Section 15), (3) a new content package under `packages/content/home-protocol/`, (4) new Signature Interaction components under `components/interactions/` as needed for Home-specific interactions, (5) no schema migration to `step_outputs`, `protocol_instances`, or `atlas_entries` — these tables are already Protocol-agnostic by design.
- Shared components (Section 13), design tokens (Section 12), and the `ComposedDocumentView` shell must be reused as-is for any new Protocol's Act Outputs — a new Protocol should never require inventing new shared UI patterns, only new content and new domain-specific interaction components where the Curriculum genuinely calls for something new.

---

## 21. FUTURE ATLAS SUPPORT

- `atlas_entries` is already Protocol-agnostic (keyed by `protocol_id`), so Atlas Home's query ("list all completed/in-progress Protocols for this customer") requires no schema change as new Protocols are added — only more rows.
- Atlas Home's component must already be built to render a list of arbitrary length (one today, more later) without layout assumptions specific to "exactly one Protocol" — verify this explicitly during Milestone 1 implementation (Section 25) even though only one Protocol exists at launch.
- **Open item, flagged rather than resolved:** whether a customer may edit a Step Output after Protocol completion is not yet decided (per Product Specification Section 21). The schema as designed supports either answer (an `updated_at` timestamp already exists on `step_outputs`), but the route guards and cache-invalidation behavior for a post-completion edit are not implemented until this product decision is made. Do not build this capability speculatively — implement it only once explicitly confirmed.

---

## 22. TESTING STRATEGY

- **Unit tests:** every Zod validation schema (one per Step, Section 1) is unit-tested against the Curriculum Freeze's exact Field 10/11 requirements — required fields reject empty submission, optional fields (including "I don't know yet") accept and persist correctly.
- **Integration tests:** every cross-Step data dependency listed in Product Specification Section 18 is tested end-to-end (e.g., confirm a First Read item tagged "Surprised" actually appears as a suggested Inventory entry).
- **End-to-end tests (Playwright):** one full happy-path run through all sixteen Steps of the Credit Protocol, confirming Act Outputs assemble correctly and the Operating Manual and Atlas Entry are correctly generated at the end.
- **Regression tests:** the sequential access rule (Product Spec Section 19) is explicitly tested — attempting to deep-link to a Step whose prerequisites aren't met must redirect correctly, not error or show a broken pre-population.
- **Content tests:** a snapshot test confirms every Step's rendered copy matches its content file exactly (Section 10), catching accidental copy drift from the approved Curriculum Freeze.

---

## 23. ACCESSIBILITY TESTING

- **Automated layer:** axe-core run against every screen in CI, blocking merge on any violation above the "minor" severity threshold.
- **Manual layer (required, not optional):** a full keyboard-only pass through all sixteen Steps, confirming no interaction (including drag-based ones like the Ecosystem View and Timeline) is inaccessible without a mouse.
- **Screen reader pass:** at minimum one full run-through with a real screen reader (not just automated ARIA linting) on the Assembling Card (A1-S1), the Ecosystem View (A2-S1), and the Operating Manual assembly (A4-S4), since these are the most structurally complex components.
- **Reduced-motion verification:** confirm every transition and loading animation respects `prefers-reduced-motion` and degrades to instant state changes with no information loss, per Design Constitution Section 19.
- **Contrast verification:** the actual implemented color token values (Section 12) are tested against WCAG AA contrast minimums as implemented, not assumed from the palette's general description.

---

## 24. PERFORMANCE STANDARDS

- Initial load of any Step screen should render meaningful content (not a blank shell) within a fast, perceptible threshold on a typical mobile connection — consistent with the Design Constitution's "brief, quiet" loading state standard (no long blank waits masked only by a spinner).
- Act Output assembly (Credit Snapshot, Mechanism Map, etc.) should serve from cache (Section 15) on repeat views, with cache regeneration happening asynchronously rather than blocking the customer's view of a slightly-stale-but-available prior version where reasonable.
- No performance optimization may compromise the accessibility or content-integrity standards above (e.g., no lazy-loading that breaks screen-reader reading order).

---

## 25. DEPLOYMENT

- **Environments:** development (local), staging (Vercel preview + Supabase staging project), production (Vercel production + Supabase production project) — fully isolated Supabase projects per environment, never a shared database across environments.
- **Migrations:** all schema changes go through versioned SQL migration files (`supabase/migrations/`), applied identically across staging and production — no manual, undocumented production schema changes.
- **Content deploys:** content package changes (Section 10) can deploy independently of schema/component changes where they involve copy-only edits, supporting the administration requirement for non-engineering copy updates without a full application deploy where feasible.
- **Rollback:** any deployment must be rollback-capable without data loss — since `step_outputs` accumulates customer data continuously, a rollback strategy must never involve reverting the database to a pre-deployment snapshot in a way that would discard customer progress made during the deployment window.

---

## 26. MONITORING

- **Error tracking:** all client- and server-side exceptions reported to a centralized error-tracking service, with alerts on any spike in `step_error` events (Product Spec Section 25's analytics event) correlated to a specific Step, since a spike there likely indicates a broken validation or save path for that specific Signature Interaction.
- **Uptime monitoring:** basic uptime checks on the core authenticated routes and the Supabase connection.
- **Analytics dashboard:** implements exactly the events specified in Product Specification Section 25 — no additional engagement-tracking events (session length, click heatmaps, scroll depth) are added without an explicit product decision, consistent with the Constitution's prohibition on engagement-metric-driven design.

---

## 27. ADMINISTRATION

- A minimal internal support tool (not customer-facing) allows authorized support staff to view (never edit) a specific customer's Step/Act/Protocol completion status, scoped to active support tickets, implemented via server-side service-role access (Section 7) — never a client-side elevated permission.
- Content updates (Section 10) should be deployable by a content-authorized team member through the standard content-deploy path (Section 25) without requiring a full engineering review cycle for pure copy changes, though changes to field schemas or validation rules do require engineering review.

---

## 28. CODING STANDARDS

- **TypeScript strict mode** enabled repository-wide; no `any` types in code that touches `step_outputs` data, given the correctness importance of the cumulative data chain.
- **One component, one responsibility:** a Signature Interaction component handles its own interaction and save logic only — it does not also compute Act Output assembly logic, which belongs in the dedicated Act Output components (Section 11).
- **No inline copy strings in components** — all customer-facing text is imported from the content package (Section 10), enforced via lint rule, so accidental copy drift from the approved Curriculum Freeze is caught automatically.
- **No raw design values in component styles** — all colors, spacing, typography, and motion values come from design tokens (Section 12), enforced via lint rule.
- **Commit and PR conventions:** every PR references the specific Curriculum Freeze Step identifier(s) it implements (e.g., "Implements VER-A1-S1") for full traceability between documentation and code.

---

## 29. CODE REVIEW CHECKLIST

- [ ] Does this change match the Curriculum Freeze's exact copy, field, and validation specification for the Step(s) it touches?
- [ ] Does this change use only approved shared components (Section 13) and design tokens (Section 12) — no new one-off UI patterns introduced without a Design Constitution amendment?
- [ ] Does this change preserve RLS enforcement — no new query path that could read or write another customer's data?
- [ ] Does this change preserve the Step/Act/Protocol/Atlas data hierarchy — no flattening of `step_outputs` into a merged or denormalized structure?
- [ ] Does this change include or update the corresponding unit/integration/e2e test coverage (Section 22)?
- [ ] Does this change introduce any gamified element (progress percentage, streak, badge, celebratory animation) that the Product and Design Constitutions prohibit?
- [ ] Does this change maintain accessibility requirements (keyboard operability, `aria-live` regions, no color-only meaning)?
- [ ] Is any new environment variable or credential handled per Section 9's rules (no service-role key reachable client-side)?

---

## 30. CLAUDE CODE WORKING RULES

- Always implement against this Build Specification and the four governing documents it references — do not introduce a new architectural pattern (state management library, styling approach, database table) without first checking whether an existing pattern in this document already covers the need.
- When a Curriculum Freeze Step specifies exact copy, implement that copy verbatim in the content package — do not paraphrase, shorten, or "improve" approved editorial copy during implementation.
- When encountering an ambiguity this document doesn't resolve (e.g., the post-completion editability open item in Section 21), do not silently choose an answer — surface the ambiguity explicitly rather than guessing, consistent with how ambiguities have been surfaced throughout this document's own authoring.
- Treat the Design Constitution's token system as a hard constraint, not a starting palette to riff on — every color, spacing, and type value used in implementation must trace back to a defined token.
- When implementing a Signature Interaction, build its mobile single-column version first, per Design Constitution Section 18 and Product Specification Section 17 — do not design desktop-first and adapt downward.

---

## 31. CODEX REVIEW RULES

*(For any automated or secondary review pass, e.g., a Codex-based review layer, applied after Claude Code implementation and before merge.)*

- Verify no RLS policy gap exists for any new table or query path — specifically check for missing `WITH CHECK` clauses on write policies, and confirm the service-role key is never referenced outside server-only code paths.
- Verify no customer-facing copy in the rendered output differs from the corresponding content package file — flag any discrepancy as a blocking issue, not a style nit.
- Verify no gamification, color-only meaning, or non-token design value has been introduced, cross-referencing the Design Constitution's Visual Review Checklist (Section 27 of that document) directly.
- Verify test coverage exists for any new or modified Step, matching Section 22's strategy.
- Flag, rather than silently resolve, any place where this Build Specification's guidance was ambiguous or where an implementation decision required interpretation — these should be surfaced for human product review, not resolved unilaterally by either Claude Code or the review pass.

---

## IMPLEMENTATION ROADMAP

### Milestone 1 — Foundation
**Deliverables:** repository and monorepo structure (Section 2–3) scaffolded; Supabase project provisioned with full schema and RLS policies (Sections 4, 8) migrated; design tokens (Section 12) implemented and wired into Tailwind config; authentication flow (Section 6) functional end-to-end (login, session persistence, Stan Store webhook provisioning stub); Atlas Home and Protocol Library shell screens rendering with placeholder/no content, confirming routing (Section 14) and the Atlas → Protocol → Act → Step navigation model.

### Milestone 2 — Act I, Fully Functional
**Deliverables:** all four Act I Signature Interaction components (A1-S1 through A1-S4) implemented against real content package data; autosave (Section 16) functional and tested; Credit Snapshot Act Output assembling correctly from live `step_outputs`; Act I Complete screen and transition into Act II; full test coverage (unit, integration, e2e, a11y) for Act I per Sections 22–23.

### Milestone 3 — Act II, Fully Functional
**Deliverables:** all four Act II Signature Interactions (A2-S1 through A2-S4), including the illustrative Factor Model with its permanent disclaimer and the Credit Timeline's pre-population from Act I data (Section 18's cross-Act dependency); Mechanism Map assembly; full test coverage for Act II and for the Act I → Act II data dependency specifically.

### Milestone 4 — Act III, Fully Functional
**Deliverables:** all four Act III Signature Interactions (A3-S1 through A3-S4), including the Priority Matrix's filtering from Act II's Cause-and-Effect Notes and the Plan Sequencer's anchoring to the Credit Timeline; Personal Credit Protocol assembly; full test coverage including the Habit System's explicit non-integration boundary (Section 21 of the Curriculum Freeze's Act III — no real bank/issuer connection).

### Milestone 5 — Act IV, Operating Manual, and Atlas
**Deliverables:** all four Act IV Signature Interactions (A4-S1 through A4-S4), including the educational-framing-gated Readiness Comparison; full Operating Manual generation (Section 18) with the dual-reflection assembly; Atlas Entry creation (Section 18, atomic with Protocol completion) and functional Atlas Home reflecting a real completed entry; Print/PDF export (Section 19) functional end-to-end.

### Milestone 6 — Hardening, Launch Readiness, and Future-Proofing
**Deliverables:** full accessibility audit (Section 23) completed manually, not just via automated tooling; performance verification (Section 24) against real mobile network conditions; monitoring and error tracking (Section 26) live in production; administration/support tooling (Section 27) functional and access-scoped; a documented, tested proof-of-concept confirming Future Protocol Support (Section 20) — e.g., a second, minimal "test Protocol" successfully added using only new content/reference rows and no schema or shared-component changes, to validate the architecture actually delivers the extensibility this document claims before a second real Protocol is commissioned.

---

**This Build Specification is ready for direct implementation, governed by the VERITY Product Constitution v1.0, Curriculum Freeze v1.0, Product Specification v1.0, and Design Constitution v1.0.**
