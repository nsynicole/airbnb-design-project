---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/kXLYVVINrg9PXxj3ov9GlF/Airbnb-UI-Kit--Community---Copy---Copy-?node-id=245-3518&m=dev
palette_hash: 781ddecdac2ab089745c12b951d59517ba60de1c897d8ddee79dc0502f6d72f1
content_hash: 39d1eddce1ebc2c55a05350f940acb3ae97c5b320bfe2ce52f977e6095334485
open_questions: 0
---
# Airbnb color role proposal

Color plan based on imported Figma Airbnb UI Kit palette. Text styles kept at starter defaults (no typography plan needed).

Figma import: 20 colors from node 245:3518. SF Pro font family detected but text roles unchanged.

<!-- token-mappings:start -->
| Role | Primitive | Figma node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Page background — Shade 01 is the base white |
| surface | shade-01 | 245:3518 | #FFFFFF | Card/component background shares page white |
| surface-raised | neutral-01 | 245:3518 | #F7F7F7 | Subtle lift from page bg via lightest neutral |
| border | neutral-03 | 245:3518 | #DDDDDD | Default divider/border — mid-light neutral |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Emphasis border — visible contrast against white |
| text | shade-02 | 245:3518 | #222222 | Primary text — near-black for readability |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary/muted text — mid-dark neutral |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text — low-contrast neutral |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb Rausch — main brand action color |
| primary-hover | primary-01 | 245:3518 | #F6475F | Hover state — slightly darker Rausch variant |
| primary-active | accent-02 | 245:3518 | #D03660 | Active/pressed — deepest warm red for feedback |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Text/icons on primary — white for contrast |
| danger | error-02 | 245:3518 | #C13515 | Error/danger — Figma's Error 02 red |
| success | discounts | 245:3518 | #008A05 | Success — Figma's green (Discounts) |
| warning | primary-01 | 245:3518 | #F6475F | Warning — warm red as palette lacks amber; reuse hover |
| info | link | 245:3518 | #004CC4 | Info — Figma's Link blue for informational cues |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 14.85:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.56:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.66:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 3.51:1 | warning |
| warning | surface | 3.51:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Use these color roles for your design system? → A: Use these roles (Recommended) (AI proposal, chosen in chat)
- Student decision and reason for each role selection:
- Only reduce open_questions to 0 after the student's actual chat answer is recorded and reflected. AI never answers for the student.
- `pnpm ds:apply-token-plan --prepare` locks the comparison table and hashes. Do not approve this step.
- Ask via `ask_user_question` choices: "Use these roles (Recommended)" / "Change some roles". Record answer as `Q: … → A: … (AI proposal, chosen in chat)`. After prepare, summarize roles briefly and ask "Approve revision N" / "Change something". Only after student picks approval does AI write `status: approved` and run `pnpm ds:apply-token-plan`. Student never opens or edits this file.
- Changes after approval require a new revision and re-review. AI never writes approved without student's approval choice.
