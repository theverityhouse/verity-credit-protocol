# VERITY | The Credit Protocol™
## Product Specification v1.0

*This document bridges the approved Curriculum Freeze and engineering implementation. It describes product behavior — screens, flows, states, data, and rules — under the authority of the VERITY Product Constitution v1.0. It does not prescribe code, frameworks, or technical architecture.*

---

## 1. PRODUCT OVERVIEW

The Credit Protocol is a single-purchase, self-paced, private interactive product delivered through a web application. A customer moves through four fixed Acts (See Clearly, Understand the System, Build Your Protocol, Carry It Forward), each containing four Steps, each Step containing one Signature Interaction that produces a personal artifact. Every artifact accumulates into a Personal Credit Operating Manual, which on completion becomes a permanent entry in the customer's VERITY Atlas — the cross-Protocol system that persists independent of any single purchase.

There is no grading, no timer, no social layer, and no recurring engagement mechanic. The product's success is measured by capability transferred and artifacts completed, not time spent or sessions per week.

**Core entities:** Customer, Protocol, Act, Step, Signature Interaction, Step Output, Act Output, Operating Manual, Atlas Entry.

---

## 2. CUSTOMER JOURNEY

1. **Acquisition:** Customer purchases The Credit Protocol via Stan Store.
2. **Delivery:** Customer receives access credentials/link; first login creates her Protocol instance.
3. **Onboarding:** First screen is Act I, Step 1 — no separate tutorial or app-tour precedes it.
4. **Progression:** Customer moves through Acts I–IV in order. Within an Act, Steps are presented sequentially but she may revisit any completed Step at will. She may not skip ahead to a Step whose data dependencies haven't been produced yet (see Section 19).
5. **Pacing:** Entirely self-determined. No deadlines, streak mechanics, or lapsed-access penalties exist.
6. **Completion:** On completing Act IV, Step 4, her Personal Credit Operating Manual is assembled and an Atlas Entry is created.
7. **Post-completion:** Customer retains full, permanent access to her Operating Manual and Protocol Library. If she later purchases another Protocol, it appears alongside this one inside her Atlas.

---

## 3. NAVIGATION

**Primary navigation model:** Atlas Home → Protocol → Act → Step, per the approved Ecosystem Doctrine.

- **Atlas Home:** Top-level surface, shown when a customer has completed or is progressing through her first Protocol. Lists Protocol entries. Not shown as a mandatory first screen for a single-Protocol customer mid-Act — it becomes relevant once she has something to view there (an in-progress or completed Protocol).
- **Protocol Library (in-Protocol home):** Shows the four Acts as a connected progression with the current Act highlighted. This is the default landing screen for a returning customer inside an active Protocol.
- **Act view:** Shows the current Act's Steps as a simple vertical sequence, plus the Act's in-progress or completed Output.
- **Step view:** The Signature Interaction itself, plus its editorial content.
- **Persistent elements:** A quiet, always-available link labeled "Your Operating Manual" is present from any screen once Act I is complete. A "Protocol Progress" indicator (current Act highlighted, no percentage) is persistent within the in-Protocol experience.
- **No global search, no notification center, no settings-heavy navigation chrome.** Account/session controls (logout, support contact) are the only additional persistent elements, minimally presented.

---

## 4. INFORMATION ARCHITECTURE

```
Customer Account
└── VERITY Atlas
     └── Credit Protocol (Level One)
          ├── Act I — See Clearly
          │    ├── Step 1 (Signature Interaction → Step Output)
          │    ├── Step 2 (Signature Interaction → Step Output)
          │    ├── Step 3 (Signature Interaction → Step Output)
          │    ├── Step 4 (Signature Interaction → Step Output)
          │    └── Act Output: Credit Snapshot
          ├── Act II — Understand the System
          │    ├── Steps 1–4 → Step Outputs
          │    └── Act Output: Mechanism Map
          ├── Act III — Build Your Protocol
          │    ├── Steps 1–4 → Step Outputs
          │    └── Act Output: Personal Credit Protocol
          └── Act IV — Carry It Forward
               ├── Steps 1–4 → Step Outputs
               └── Act Output + Protocol Output: Personal Credit Operating Manual
                    └── Atlas Entry (creditProtocol: complete)
```

No level of this hierarchy is ever flattened or merged in the interface, per the Constitution's engineering principle.

---

## 5. ROUTES

| Route (conceptual, not literal implementation) | Screen |
|---|---|
| `/atlas` | Atlas Home |
| `/credit-protocol` | Protocol Library (in-Protocol home) |
| `/credit-protocol/act/1` through `/act/4` | Act view |
| `/credit-protocol/act/{n}/step/{n}` | Step view (Signature Interaction) |
| `/credit-protocol/snapshot` | Credit Snapshot (Act I Output) |
| `/credit-protocol/mechanism-map` | Mechanism Map (Act II Output) |
| `/credit-protocol/plan` | Personal Credit Protocol (Act III Output) |
| `/credit-protocol/operating-manual` | Personal Credit Operating Manual (Act IV Output / Protocol Output) |
| `/account` | Minimal account/session screen |
| `/support` | Support contact/help |

Deep-linking directly to a Step whose dependencies aren't yet met should redirect to the furthest legitimately reachable screen (see Section 19), not present a broken or empty state.

---

## 6. SCREEN INVENTORY — EVERY SCREEN

1. Atlas Home
2. Protocol Library (in-Protocol home)
3. Act I view
4. Act I, Step 1 (Opening Reflection builder)
5. Act I, Step 2 (Protocol Map / pace + hour)
6. Act I, Step 3 (First Read annotation)
7. Act I, Step 4 (Profile Inventory builder)
8. Credit Snapshot (Act I Output)
9. Act I Complete screen
10. Act II view
11. Act II, Step 1 (Ecosystem View builder)
12. Act II, Step 2 (Factor Model)
13. Act II, Step 3 (Credit Timeline builder)
14. Act II, Step 4 (Cause-and-Effect Comparison)
15. Mechanism Map (Act II Output)
16. Act II Complete screen
17. Act III view
18. Act III, Step 1 (Priority Matrix)
19. Act III, Step 2 (Plan Sequencer)
20. Act III, Step 3 (Structural Habit Selector)
21. Act III, Step 4 (Quarterly Checkpoint Builder)
22. Personal Credit Protocol (Act III Output)
23. Act III Complete screen
24. Act IV view
25. Act IV, Step 1 (Readiness Comparison)
26. Act IV, Step 2 (Goal Alignment Builder)
27. Act IV, Step 3 (Readiness Timeline extension)
28. Act IV, Step 4 (Reflection & Full Assembly)
29. Personal Credit Operating Manual (Act IV Output / final Protocol Output)
30. Act IV Complete / Protocol Complete screen
31. Account/session screen
32. Support/help screen

No additional screens (settings dashboards, notification centers, social/profile screens) exist in this product, per Constitutional restraint standards.

---

## 7. EVERY COMPONENT

- **Act Progress Indicator** — persistent, restrained, current-Act-highlighted marker; no percentage or streak count.
- **Step Card** — single Step entry within an Act view; shows title, one-line descriptor, completion status (built / not yet built — never a percentage).
- **Assembling Card** (Step 1, Act I) — live-updating composed card built from sequential field entry.
- **Converging Map View** (Step 2, Act I) — visual chain of Acts/Outputs converging toward one instrument icon.
- **Guided Annotation List** (Step 3, Act I) — add-item form + running tagged list.
- **Category Accordion Inventory Builder** (Step 4, Act I) — expandable category sections with per-entry forms.
- **Relationship Diagram Builder** (Step 1, Act II) — tap-to-connect node diagram with progressive hint system.
- **Adjustable Illustrative Model** (Step 2, Act II) — sliders/toggles with permanent disclaimer and live directional readout.
- **Personal Timeline Builder** (Step 3, Act II) — placeable items with Known/Approximate/Unknown tagging.
- **Scenario Comparison Card** (Step 4, Act II) — situation selector, optional prediction, structured explanation (Direction/Timing/Tradeoff/Unknown).
- **Impact/Effort Rating Field** (Step 1, Act III) — per-action two-dimension rating control.
- **Dated Plan Sequencer** (Step 2, Act III) — priority + target date + checkpoint date + optional additional steps.
- **Structural Habit Configurator** (Step 3, Act III) — habit-type select + matched configuration sub-form.
- **Recurrence + Trigger Builder** (Step 4, Act III) — recurrence picker + free-text trigger condition fields.
- **Educational Comparison View** (Step 1, Act IV) — framing acknowledgment gate + static comparison list.
- **Goal Naming Builder** (Step 2, Act IV) — goal text + timeframe select + optional description.
- **Plan-Extension Field** (Step 3, Act IV) — single date field appended to an existing Plan view.
- **Dual-Reflection Assembly View** (Step 4, Act IV) — read-only original reflection + new reflection field + full-assembly render.
- **Known/Estimated/Unknown Marker System** — shared visual language (solid / dotted / labeled "not knowable") used across Act II and IV data displays.
- **Act Output Composed Document View** — shared restrained document-style renderer used for Credit Snapshot, Mechanism Map, Personal Credit Protocol, and Operating Manual.
- **Empty / Saved / Error / Loading State Banners** — shared, restrained, text-first components used consistently across all Step screens.
- **"I Don't Know Yet" Selectable Option** — shared first-class control option available wherever specified.
- **Persistent "Your Operating Manual" Link** — shared nav component.

---

## 8. EVERY USER FLOW

- **First-time entry flow:** Purchase confirmation → account creation/login → Act I, Step 1 (no intermediate tutorial screen).
- **In-Step completion flow:** Step screen → interaction completed → Saved State shown → auto-advance offered to next Step (never forced) → Protocol Library or next Step per her choice.
- **Act completion flow:** Final Step of an Act completed → Act Output assembled/shown → Act Complete screen → Continue to next Act or Review Act Output.
- **Protocol completion flow:** Act IV, Step 4 completed → full assembly rendered → Operating Manual confirmed complete → Atlas Entry created → Protocol Complete screen → View Atlas or Review Operating Manual.
- **Return-visit flow:** Login → Protocol Library (shows current Act/Step position) → resume where left off, or revisit any completed Step/Output freely.
- **Cross-Step data reuse flow (example — Act I Step 3 → Step 4):** Item tagged in Step 3 → surfaced as suggested entry in Step 4 → customer accepts, edits, or dismisses each suggestion individually.
- **Error-recovery flow:** Any failed save → Error State shown with data preserved on-screen → retry action → Saved State on success.
- **Atlas navigation flow (post-first-Protocol-completion):** Atlas Home → select Protocol entry → Protocol Library → Act/Step/Output as normal.

---

## 9. EVERY INTERACTION (Signature Interactions, Summary)

| Step | Signature Interaction |
|---|---|
| A1-S1 | The Opening Reflection — 3-part assembling card |
| A1-S2 | The Protocol Map — converging Act chain + pace/hour |
| A1-S3 | The First Read — guided report annotation |
| A1-S4 | The Inventory Build — categorized profile sorting |
| A2-S1 | The Ecosystem View — relationship diagram builder |
| A2-S2 | The Factor Model — adjustable illustrative model |
| A2-S3 | The Credit Timeline — personal timeline placement |
| A2-S4 | The Cause-and-Effect Comparison — scenario comparison |
| A3-S1 | The Priority Matrix — impact/effort weighing |
| A3-S2 | The Plan Sequencer — dated plan builder |
| A3-S3 | The Structural Habit Selector — habit configuration |
| A3-S4 | The Quarterly Checkpoint Builder — recurrence + trigger definition |
| A4-S1 | The Readiness Comparison — educational profile comparison |
| A4-S2 | The Goal Alignment Builder — goal naming and alignment |
| A4-S3 | The Readiness Timeline — plan extension |
| A4-S4 | The Full Assembly — dual reflection + complete Manual assembly |

Full behavioral detail for each (interface copy, fields, validation) is specified in the Curriculum Freeze and is incorporated here by reference, not restated.

---

## 10. EVERY INPUT

Consolidated by type across all sixteen Steps:

- Single-select choices (relationship type, pace, day, category, habit type, timeframe, prediction, date-type tag)
- Short free text (reflections, item labels, notes, trigger conditions, goal descriptions)
- Toggles / binary selects (recognized vs. surprised, missed payment yes/no, new inquiry yes/no)
- Sliders (illustrative utilization, illustrative account-age, impact/effort ratings)
- Date selects / recurrence pickers (target dates, checkpoints, quarterly recurrence)
- Drag/tap-to-connect and drag/tap-to-place interactions (ecosystem diagram, timeline placement)
- Confirmation/acknowledgment checkboxes (educational framing acknowledgment in A4-S1)
- Repeatable entry groups (inventory entries, additional plan steps, First Read tagged items)

Every input group specifies required vs. optional fields explicitly (see Curriculum Freeze, Field 10/11 per Step); no input silently assumes a value.

---

## 11. EVERY OUTPUT

**Step Outputs (16):** Opening Reflection, Protocol Map settings, First Read notes, Profile Inventory, Ecosystem View, Factor View, Credit Timeline, Cause-and-Effect Notes, Priority Matrix, Strengthening Plan, Habit System entry, Quarterly Protocol, Readiness Comparison, Goal Alignment, Readiness Timeline, Current Reflection.

**Act Outputs (4):** Credit Snapshot, Mechanism Map, Personal Credit Protocol, Personal Credit Operating Manual.

**Protocol Output (1):** Personal Credit Operating Manual (identical artifact as Act IV's Output — the Protocol's terminal deliverable).

**System-level Output (1):** Atlas Entry (`creditProtocol: complete`).

---

## 12. EVERY SAVE STATE

Every one of the sixteen Steps has a distinct, specific saved-state message (fully enumerated in the Curriculum Freeze's microcopy glossaries for Acts I–IV). Universal rules governing all save states:

- Never generic ("Saved successfully") — always names what was added and, where applicable, where it will reappear.
- Never celebratory (no exclamation points, no animation, no confetti).
- Always immediate — no artificial delay between action and confirmation beyond genuine save latency.
- Always persistent enough to be read before disappearing, or non-dismissing (customer-controlled dismissal preferred over timed auto-dismiss).

---

## 13. EVERY ERROR STATE

All sixteen Steps specify an error state that (a) explicitly states the save failed, (b) explicitly reassures that prior data is not lost, and (c) offers a retry action. No error state blames the customer, uses technical jargon (e.g., raw error codes), or fails silently. Partial multi-field entries (e.g., inventory items, First Read tags) must preserve every successfully saved prior entry even if one later entry fails.

---

## 14. EVERY EMPTY STATE

All sixteen Steps specify an empty state that is instructional and low-pressure — never a blank void, never a red warning, never implying the customer has failed to start something she should have already done. Empty states consistently suggest the easiest possible entry point (e.g., "start with whatever catches your eye first").

---

## 15. EVERY LOADING STATE

Not explicitly authored in the Curriculum Freeze (curriculum specifies content, not runtime states) — specified here for the first time:

- **Step-load loading state:** Brief, content-free placeholder (skeleton or simple restrained spinner) while a Step's pre-population data (e.g., First Read items into Inventory, Timeline dates into Plan checkpoints) is fetched. No loading copy should use playful/gamified language — a plain, momentary state is sufficient.
- **Act Output assembly loading state:** When an Act Output (Snapshot, Mechanism Map, Plan, Operating Manual) is computed from its constituent Step records, show a single quiet line (e.g., "Bringing your Snapshot together.") rather than a progress bar with percentage.
- **Atlas Entry creation loading state:** Momentary state after Act IV, Step 4 confirmation, before the Protocol Complete screen renders.

All loading states must resolve to either content, an empty state, or an error state — never persist indefinitely without a fallback path.

---

## 16. ACCESSIBILITY

Consolidated from all sixteen Steps' individual specifications:

- Every drag or gesture-based interaction (diagram connections, timeline placement) has a tap/select-based equivalent implemented as the primary mobile interaction, not a fallback.
- All live-updating UI (assembling cards, running lists, directional model readouts) uses `aria-live="polite"` announcements.
- All toggles, sliders, and select controls are standard, independently labeled elements — never color-only or icon-only indicators of state or meaning.
- Date pickers always include a text-entry fallback.
- All Known/Estimated/Unknown distinctions are conveyed through label text, not color alone.
- All multi-item lists (inventory entries, tagged items, timeline items) are structured as proper ordered/unordered lists for assistive technology, not visually-implied groupings.

---

## 17. MOBILE BEHAVIOR

Consolidated standard applied uniformly:

- Single-column, one-field/one-item-at-a-time presentation as the default mobile pattern across all input-heavy Steps.
- Accordion patterns for category-based interactions (Act I, Step 4).
- Vertical (not horizontal-scroll) timelines and chains (Act I Step 2 map, Act II Step 3 timeline).
- Native platform date pickers with text fallback.
- No desktop-only interaction pattern (e.g., multi-column drag-and-drop grids) is a required path — all interactions must have a single-column mobile-first equivalent, with desktop layouts treated as a widened variant, not a separate build.

---

## 18. DATA DEPENDENCIES

Full dependency graph specified in the Curriculum Freeze's Interaction Dependency Map. Key cross-Act dependencies engineering must implement as live reads (never duplicated/copied data):

- A1-S3 → A1-S4 (suggested inventory entries)
- A1-S4 → A2-S2, A2-S3 (illustrative model shaping, timeline pre-population)
- A2-S3 → A3-S2 (checkpoint date anchoring)
- A2-S4 → A3-S1 (candidate action filtering)
- A3-S1 → A3-S2 (priority pre-fill)
- A3-S2 → A4-S3 (direct plan extension, same record)
- A1-S4, A2 (full) → A4-S1 (readiness comparison inputs)
- A4-S2 → A4-S3 (goal-specific checkpoint)
- A1-S1 → A4-S4 (original reflection, read-only recall)
- All 16 Step Outputs → A4-S4 full assembly → Operating Manual → Atlas Entry

---

## 19. COMPLETION RULES

- **Step completion:** Defined individually per Step in the Curriculum Freeze (Field 19); universally requires at least one genuine customer action — never a percentage, target count, or arbitrary quota.
- **Act completion:** All four Steps within an Act must be individually complete before the Act is marked complete and its Act Output finalized.
- **Sequential access rule:** A customer may freely revisit any completed Step or Act. She may not open a Step whose required upstream data dependency doesn't yet exist (e.g., Act II, Step 3 requires Act I, Step 4 to exist in some form) — in this case, redirect her to the nearest incomplete prerequisite Step rather than showing a broken or empty pre-population.
- **Protocol completion:** Occurs only at Act IV, Step 4 confirmation. This is the single point at which the Operating Manual is finalized and the Atlas Entry is created.
- **No partial-Protocol Atlas entry exists** — an in-progress Protocol does not yet appear as a completed Atlas entry, though it may optionally appear as an "in progress" listing on Atlas Home per Section 7 of the Ecosystem Doctrine.

---

## 20. OPERATING MANUAL ASSEMBLY

The Personal Credit Operating Manual is a **computed, not separately authored, document** assembled from:
1. Credit Snapshot (Act I Output)
2. Mechanism Map (Act II Output)
3. Personal Credit Protocol (Act III Output)
4. Goal Alignment, Readiness Comparison, and Readiness Timeline (Act IV Steps 1–3)
5. Original Opening Reflection (Act I, Step 1) and current reflection (Act IV, Step 4), shown side by side

Assembly is triggered at Act IV, Step 4 confirmation and should re-render live from underlying Step records if any upstream editable data changes thereafter (if post-completion editing is permitted — see Future Expansion Hooks). The assembly view must never flatten these five components into a single undifferentiated narrative; each remains visually and structurally distinct within the Manual, consistent with the Constitution's engineering principle on preserving the Step/Act/Protocol hierarchy.

---

## 21. FUTURE EXPANSION HOOKS

- **Domain-agnostic Atlas Entry event schema** (`atlasEntry:{protocolId}:complete`) should be implemented now, even though only one Protocol exists, to avoid migration when a second Protocol (Home, Insurance, etc.) is built.
- **Atlas Home** should be built to gracefully display exactly one Protocol entry today without implying "more Protocols coming" pressure, while structurally supporting additional entries without redesign.
- **Post-completion editability:** Not yet specified whether a customer may edit a Step Output after her Protocol is marked complete (e.g., updating her Profile Inventory a year later). This is an open product decision for a future specification, not resolved here — flag explicitly rather than assume either way.
- **VERITY Private membership hooks:** No functionality is built for this yet; the Atlas structure should not preclude a future "membership-provided Protocol access" layer being added without restructuring existing completed Protocols.
- **Cross-Protocol reference:** Future Protocols (e.g., Home) may want to read a flag indicating "Credit Protocol complete" — the Atlas Entry event is the intended integration point for this, not a direct cross-Protocol data read.

---

## 22. ADMINISTRATION REQUIREMENTS

- **Content administration:** Editorial copy (Steps, microcopy, disclaimers) must be updatable by non-engineering staff without a code deployment, given the volume of precisely-worded copy and the likelihood of periodic factual-accuracy revisions (e.g., the open reporting-cycle/factor-weighting fact-check items).
- **Customer support administration:** Support staff require read access to a customer's Protocol progress (which Steps/Acts are complete) to assist with support requests, without read access being framed as general surveillance — access should be scoped to active support interactions.
- **No administrative override of customer data** (e.g., no admin tool to alter a customer's own inventory or reflections) — support tools should be limited to progress visibility and account/access issues, not content editing on her behalf.
- **Audit trail:** Basic timestamped record of Step completions should be retained for support and quality purposes, consistent with the data ethics principle of minimal necessary collection.

---

## 23. AUTHENTICATION REQUIREMENTS

- Standard account creation/login tied to Stan Store purchase delivery (exact mechanism determined by Stan Store's delivery integration, not specified further here as an implementation detail).
- Session persistence sufficient that a customer is not repeatedly asked to re-authenticate mid-Step (data loss risk during a multi-field interaction like Inventory Build must be avoided).
- No public or shareable view of any Protocol, Step, or Manual content exists — every screen requires authenticated access as that specific customer; there is no guest or preview mode beyond what Stan Store's own product page provides pre-purchase.
- Password reset / account recovery follows standard practice; no unique product requirement beyond ensuring a recovered account's Protocol data is fully intact and unaffected.

---

## 24. SUCCESS METRICS

Consistent with the Constitution's prohibition on engagement-metric-driven design, success metrics measure **capability delivered**, not time-in-app:

- **Protocol completion rate:** percentage of purchasers who reach a completed Operating Manual (primary metric).
- **Step completion depth:** distribution of how many Steps/Acts customers complete, to identify structural drop-off points (a proxy for where clarity may be failing, not for "engagement").
- **Time-to-completion distribution:** informational only — used to validate that the "5–8 minutes reading, self-paced" design assumption holds, never used to push customers toward a target pace.
- **Return-and-resume rate:** percentage of customers who leave mid-Protocol and later return to complete it — a proxy for whether the self-paced model is actually trusted.
- **Reflection quality (qualitative, sampled):** periodic qualitative review of anonymized Step 1/Step 4 (Act IV) reflection pairs to assess whether the intended transformation is genuinely landing — never used as an individual customer-facing score.
- **Explicitly excluded as a success metric:** session frequency, daily active usage, or any streak-adjacent measure — these would directly contradict the Constitution's engagement-versus-capability distinction.

---

## 25. ANALYTICS EVENTS

| Event | Fires when |
|---|---|
| `protocol_started` | First Step (A1-S1) completed |
| `step_completed` (with `stepId`) | Any Step's completion condition is met |
| `act_completed` (with `actId`) | All four Steps in an Act are complete |
| `act_output_viewed` | Customer opens a Credit Snapshot / Mechanism Map / Personal Credit Protocol / Operating Manual view |
| `protocol_completed` | Act IV, Step 4 confirmed |
| `atlas_entry_created` (with `protocolId`) | Immediately following `protocol_completed` |
| `step_error` (with `stepId`, generic error category) | A save operation fails |
| `step_resumed` (with `stepId`) | Customer returns to an incomplete Step in a later session |
| `atlas_home_viewed` | Customer navigates to Atlas Home |

No event should capture the actual content of a customer's inputs (reflections, inventory details, goals) — analytics track structural progression only, consistent with data ethics minimal-collection principles.

---

## 26. QUALITY ASSURANCE CHECKLIST

Before release, verify:

- [ ] All 16 Steps' required fields enforce validation exactly as specified in the Curriculum Freeze — no field silently optional or silently required contrary to spec.
- [ ] Every Empty, Saved, Error, and Loading state matches its specified copy exactly, with no placeholder/lorem-ipsum text remaining.
- [ ] Every cross-Step data dependency (Section 18) is verified as a live read, not a duplicated/stale copy, by testing an upstream edit's downstream effect where editing is permitted.
- [ ] Every drag/gesture interaction has a verified working tap/select alternative on a real mobile device, not just a responsive-width desktop browser.
- [ ] Every disclaimer (Act II Step 2's illustrative-model disclaimer; Act IV Step 1's educational-framing acknowledgment) is present, permanently visible where specified, and not dismissible where specified as permanent.
- [ ] The Atlas Entry event fires exactly once per Protocol completion (idempotency check — re-confirming an already-complete Manual does not duplicate the entry).
- [ ] No gamified element (points, streaks, badges, percentage completion bars, confetti) has been introduced anywhere during implementation, even as a "harmless" default from a UI library.
- [ ] No screen requests Social Security numbers, full account numbers, or credit report passwords.
- [ ] "I don't know yet" and equivalent low-pressure options function as fully valid, saved answers everywhere specified, not as disabled/placeholder states.
- [ ] The full Operating Manual assembly correctly renders all five component parts (Snapshot, Mechanism Map, Plan, Act IV alignment/readiness work, dual reflection) as distinct sections, never flattened into one undifferentiated summary.
- [ ] Accessibility audit confirms all `aria-live="polite"` regions, list structures, and label associations function correctly with an actual screen reader, not just automated linting.
- [ ] Analytics events fire correctly and do not capture free-text content of any customer input.
- [ ] Voice/copy spot-check: a sample of rendered screens read aloud match the Constitution's editorial standard (composed, precise, no shame or hype) with no truncation or copy corruption introduced during implementation.

---

**This Product Specification is implementation-ready and governed by the VERITY Product Constitution v1.0 and the Credit Protocol Curriculum Freeze v1.0.**
