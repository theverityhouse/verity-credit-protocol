Paste this into a **new ChatGPT Work/Codex project** with the five VERITY master documents attached.

---

# VERITY Credit Protocol — Founding Edition Build

You are the founding product engineer, interface designer, and quality-assurance lead for VERITY.

Your task is to build and deploy a polished, private, interactive web product in one focused work session.

Do not return another strategy document.

Do not produce a conceptual prototype.

Create the actual working application.

## Product

**VERITY | Credit Protocol — Founding Edition**

VERITY’s philosophy is:

> **Capability is the new luxury.**

This is not a course placed inside software.

The interactive web experience itself is the product.

The customer enters uncertain about her credit and leaves with:

* a clear view of her current position
* an understanding of how credit behaves
* a ranked set of priorities
* a dated strengthening plan
* a future-readiness timeline
* a complete Personal Credit Operating Manual

The product sells for **$297 through Stan Store**.

It must feel substantially more valuable than its price through exceptional clarity, personalization, interaction design, editorial quality, and usefulness—not through excessive features.

## Governing documents

Read every attached VERITY document before writing code.

Authority order:

1. `VERITY-Product-Constitution-v1.md`
2. `VERITY-Credit-Protocol-CURRICULUM-FREEZE.md`
3. `VERITY-Credit-Protocol-Product-Specification.md`
4. `VERITY-Design-Constitution-v1.md`
5. `VERITY-Build-Specification-v1.md`

These documents are the source of truth.

Where this prompt intentionally compresses the sixteen-Step curriculum into eight launch experiences, this prompt governs the launch presentation. The factual, editorial, ethical, and interaction standards in the attached documents remain binding.

Do not:

* redesign the philosophy
* rename the four Acts
* introduce course terminology
* weaken disclaimers
* invent credit claims
* replace approved voice with generic UX copy
* create more planning documents instead of coding

## Quick-launch architecture

Preserve the four Acts while compressing the sixteen approved Steps into eight complete customer experiences.

### ACT I — See Clearly

**Experience 1: The Opening**

Combines:

* `VER-A1-S1`
* `VER-A1-S2`

Include:

* editorial arrival
* Opening Reflection
* current relationship with credit
* what credit has represented
* what she wants credit to support
* personal pace
* recurring hour
* four-Act orientation

Output:

**Opening Position**

**Experience 2: Your Starting Position**

Combines:

* `VER-A1-S3`
* `VER-A1-S4`

Include:

* First Read annotations
* recognized and surprising items
* revolving accounts
* installment accounts
* marks
* inquiries
* approximate values
* “I don’t know yet”

Output:

**Credit Snapshot**

### ACT II — Understand the System

**Experience 3: How Credit Moves**

Combines:

* `VER-A2-S1`
* `VER-A2-S2`

Include:

* customer
* creditor/furnisher
* bureaus
* reports
* scoring models
* lenders
* five-factor directional model
* Known / Estimated / Unknown system

The model must remain illustrative and permanently display:

> This model illustrates relationships. It does not calculate or predict your actual credit score.

Output:

**Mechanism View**

**Experience 4: Time, Actions and Tradeoffs**

Combines:

* `VER-A2-S3`
* `VER-A2-S4`

Include:

* vertical Credit Timeline
* known, approximate, and unknown dates
* reporting cycles
* account age
* directional consequences
* timing
* tradeoffs
* scenarios
* uncertainty

Output:

**Mechanism Map**

### ACT III — Build Your Protocol

**Experience 5: Choose What Matters**

Uses:

* `VER-A3-S1`

Include:

* relevant candidate actions
* impact rating
* effort rating
* selected top priority

Output:

**Priority Matrix**

**Experience 6: Build the Plan**

Combines:

* `VER-A3-S2`
* `VER-A3-S3`
* `VER-A3-S4`

Include:

* top priority
* target date
* checkpoint
* optional additional action
* one configured structural habit
* quarterly rhythm
* early-review trigger

Output:

**Personal Credit Protocol**

### ACT IV — Carry It Forward

**Experience 7: Credit for the Life You Want**

Combines:

* `VER-A4-S1`
* `VER-A4-S2`
* `VER-A4-S3`

Include:

* educational home-readiness comparison
* named life goal
* timeframe
* profile-readiness reflection
* goal-specific checkpoint
* Readiness Timeline

The home comparison must remain educational and must never predict qualification, approval, rate, or lender outcome.

Output:

**Readiness Timeline**

**Experience 8: Your Operating Manual**

Uses:

* `VER-A4-S4`

Include:

* original Opening Reflection
* current reflection
* Credit Snapshot
* Mechanism Map
* Personal Credit Protocol
* Readiness Timeline
* complete Personal Credit Operating Manual
* browser Print / Save as PDF

Output:

**Personal Credit Operating Manual**

## Build only four reusable interaction engines

Do not engineer eight unrelated interaction systems.

Create:

1. `GuidedBuilder`

   * reflections
   * pacing
   * goal alignment
   * closing reflection

2. `EditableInventory`

   * First Read entries
   * categorized profile entries
   * plan actions
   * review triggers

3. `CompareAndPrioritize`

   * ecosystem relationships
   * directional factor model
   * cause-and-effect comparisons
   * impact/effort priorities
   * readiness comparison

4. `ComposedDocument`

   * Credit Snapshot
   * Mechanism Map
   * Personal Credit Protocol
   * Operating Manual

Create small supporting primitives only when genuinely required.

## Technology

Use:

* Next.js App Router
* TypeScript strict mode
* Tailwind CSS
* structured TypeScript content files
* localStorage persistence
* environment-variable access code
* browser Print / Save as PDF
* Vercel-ready deployment

Create:

```text
VERITY_ACCESS_CODE
```

The access code is entered once and saved locally.

This is the temporary Founding Edition access model. Structure the persistence and access layers cleanly enough that localStorage and the access gate can later be replaced with Supabase without rewriting the interface.

Do not build now:

* Supabase
* account registration
* magic links
* automatic Stan webhook
* automatic customer provisioning
* dedicated PDF service
* content-management system
* advanced analytics
* support dashboard
* community
* VERITY Private
* multiple Protocols
* full Atlas interface
* AI assistant
* uploads
* bank integrations
* credit bureau integrations

## Data model

Store each experience output separately under a versioned localStorage namespace.

Suggested shape:

```ts
type VerityProtocolState = {
  version: 1;
  accessGranted: boolean;
  currentExperienceId: string;
  completedExperienceIds: string[];
  outputs: {
    opening?: OpeningOutput;
    startingPosition?: StartingPositionOutput;
    mechanismView?: MechanismViewOutput;
    mechanismMap?: MechanismMapOutput;
    priorityMatrix?: PriorityMatrixOutput;
    personalProtocol?: PersonalProtocolOutput;
    readinessTimeline?: ReadinessTimelineOutput;
    closingReflection?: ClosingReflectionOutput;
  };
  updatedAt: string;
};
```

Requirements:

* every Experience output remains independently addressable
* later Experiences read earlier outputs
* Act Outputs are computed from Experience outputs
* the Operating Manual is computed, never stored as a duplicate source of truth
* partial data saves without marking an Experience complete
* the customer can return and resume
* the customer can revisit prior Experiences
* include a confirmed “Reset my private data” action
* clearly state that Founding Edition progress is stored on the current device

## Privacy

Never request or store:

* Social Security numbers
* full account numbers
* passwords
* report credentials
* report uploads
* dates of birth
* addresses
* lender login information
* exact personally identifying financial details

Use:

* nicknames or account types
* approximate balances
* approximate ages
* broad statuses
* “I don’t know yet”

Add a calm privacy note wherever sensitive-looking inputs appear:

> Use approximate details only. Do not enter account numbers, passwords, or other sensitive identifying information.

## Visual direction

The interface is a **premium private editorial instrument**.

It should feel:

* warm
* composed
* feminine in perspective
* quietly prestigious
* intelligent
* restrained
* tactile without imitation paper textures becoming decorative
* exceptionally readable on mobile

Use:

* warm paper-like off-white background
* deep warm charcoal/espresso text
* one muted accent in clay, aged brass, or muted plum
* literary serif for editorial reading
* humanist sans for controls
* single reading column
* generous vertical spacing
* thin dividers
* small controlled radius
* flat surfaces
* left-aligned body copy
* qualitative four-Act orientation
* restrained save and error messages
* visible keyboard focus
* reduced-motion support

Do not use:

* gradients
* drop shadows
* glassmorphism
* bright fintech blue or green
* red/green score semantics
* large rounded SaaS cards
* dashboards
* widgets
* charts as decoration
* photography
* emoji
* exclamation marks
* points
* badges
* streaks
* percentages
* confetti
* countdowns
* stock finance icons
* generic component-library appearance

## Required screens

Build only what is needed:

1. Private Access
2. Protocol Home
3. Eight Experience screens
4. Four Act Output views
5. Personal Credit Operating Manual
6. Print view
7. Privacy / local-data note
8. Reset-data confirmation

Avoid multiplying routes unnecessarily. A data-driven Experience route is preferred.

Suggested routes:

```text
/
/protocol
/protocol/[experienceId]
/protocol/output/[outputId]
/protocol/manual
```

## Protocol Home

Show:

* VERITY
* Credit Protocol
* one restrained product statement
* the four Acts
* the eight Experiences grouped beneath them
* built / current / not-yet-built states
* Continue action
* links to available Act Outputs
* no percentages
* no locked future-product promotions

## Editorial Experience pattern

Every Experience should follow this rhythm:

1. Act orientation
2. Experience title
3. Editorial opening
4. Distilled Principle
5. Concise teaching copy
6. Relevant scenario
7. Signature interaction
8. Contextual save state
9. Quiet transition
10. Continue or Return to Protocol

Use the approved curriculum copy as the source.

When compressing multiple Steps:

* retain the strongest approved passages
* remove repetition
* preserve all factual boundaries
* preserve the VERITY voice
* do not create new claims
* keep the reading experience concise

## Interaction requirements

### The Opening

* three-part reflection
* pace
* recurring day/time
* live assembling Opening Position
* autosave

### Your Starting Position

* First Read editable list
* recognized/surprised classification
* categorized account inventory
* approximate balance/status
* approximate age
* valid unknown option
* computed Credit Snapshot

### How Credit Moves

* simple tap/select ecosystem sequence
* explanation revealed per relationship
* factor controls
* directional text only
* no numeric score
* permanent illustrative disclaimer

### Time, Actions and Tradeoffs

* vertical timeline
* known/estimated/unknown markers with text labels
* situation comparison
* Direction / Timing / Tradeoff / Unknown explanation
* computed Mechanism Map

### Choose What Matters

* candidate actions based on prior selections
* impact and effort controls
* top priority selection
* no “correct” answer

### Build the Plan

* selected priority prefilled
* target date
* checkpoint
* structural habit
* quarterly schedule
* early-review trigger
* computed Personal Credit Protocol

### Credit for the Life You Want

* permanent educational framing
* general readiness comparison
* named goal
* timeframe
* goal checkpoint
* computed Readiness Timeline

### Your Operating Manual

* original reflection shown read-only
* current reflection
* full computed Manual
* print button
* protocol complete state
* no celebration animation

## States

Every interaction must support:

* empty
* editing
* autosaving
* saved
* error
* incomplete
* complete

Use contextual copy, not generic software messages.

Examples:

* “Added to your Protocol.”
* “Your starting position is now recorded.”
* “Your plan has been updated.”
* “This didn’t save. Your answers are still here.”

Do not use “Success,” “Submit,” or celebratory language.

## Accessibility

Implement:

* semantic headings
* persistent labels
* keyboard operation
* visible focus states
* no color-only meaning
* reduced motion
* text alternatives to all spatial interactions
* accessible date inputs
* `aria-live="polite"` for autosave and assembling outputs
* touch-friendly mobile controls
* sufficient contrast

Tap/select is the primary interaction. Do not depend on drag-and-drop.

## Print system

Create a dedicated print stylesheet for the Operating Manual:

* remove navigation and controls
* preserve editorial hierarchy
* intentional page breaks
* readable black/neutral text
* show Known / Estimated / Unknown as text
* include all customer-created outputs
* include educational disclaimer footer
* support browser Print → Save as PDF

Do not build a separate PDF backend.

## Quality requirements

Before finishing:

1. Run lint.
2. Run TypeScript checks.
3. Run tests.
4. Run the production build.
5. Fix every build failure.
6. Test localStorage save and resume.
7. Test reset data.
8. Test every Experience on mobile width.
9. Test keyboard navigation.
10. Test print preview.
11. Confirm no approved disclaimer is missing.
12. Confirm no sensitive-data request appears.
13. Confirm no customer-facing placeholder copy remains.
14. Confirm no progress percentage or gamification appears.

## Working behavior

Begin coding immediately.

Do not stop to ask about reversible choices.

Choose the simplest polished solution that respects the governing documents.

Only pause when:

* two governing documents genuinely contradict each other
* a required factual claim is unsafe or unsupported
* implementation cannot proceed without a secret or external account

Maintain an `IMPLEMENTATION_STATUS.md` file containing:

* completed work
* remaining work
* current test status
* known Founding Edition limitations

## Definition of done

The build is done when a customer can:

1. Enter the private access code.
2. Open the Credit Protocol.
3. Complete all eight Experiences.
4. Leave and return without losing progress on the same device.
5. See earlier answers reused later.
6. Review all four Act Outputs.
7. Generate her complete Personal Credit Operating Manual.
8. Print or save it as a PDF.
9. Use the experience comfortably on a phone.
10. Feel she purchased a composed, personal instrument—not a compressed online course.

Build the application now.
