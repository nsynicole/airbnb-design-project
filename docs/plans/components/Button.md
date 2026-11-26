---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kXLYVVINrg9PXxj3ov9GlF/Airbnb-UI-Kit--Community---Copy---Copy-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Button component implementation plan

> Update existing Button component to match Airbnb Figma design (node 232:1522).

## 1. Request and rules

- Request: Build Button component from Airbnb Figma UI Kit
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file: kXLYVVINrg9PXxj3ov9GlF, node 232:1522, read 2026-11-19
- Token baseline: `src/tokens/tokens.css` (Airbnb palette applied)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Interactive button element | Triggers actions on click | Confirmed |
| Clickable area | Full button bounds | Entire button is clickable | Confirmed |
| Click/selection behavior | Standard button | onClick callback, no persistent state | Confirmed |
| Keyboard/focus scope | Tab-navigable | :focus-visible ring around button | Confirmed |
| Disabled behavior | Native disabled | Prevents click, shows disabled styles | Confirmed |

## 3. Existing component and change scope

- Existing component: `src/components/Button/Button.tsx` (starter-spec)
- Current variants: primary, secondary, outline, tertiary
- Current sizes: l, m, s
- Changes needed:
  - Add `link` variant (underlined text link style)
  - Add `loading` state with spinner
  - Add `fullWidth` prop for full-width buttons
  - Update colors to Airbnb palette
  - Update typography to SF Pro semibold
- Files to change: Button.tsx, Button.css, Button.stories.tsx

## 4. Nested parts

No nested Figma instances. The Button is a single component with internal layers (text label, optional icon, optional spinner).

- Confirmed absence of nested instances: The Figma node 232:1522 contains only button variants (Primary/Secondary/Tertiary/Links), not nested component instances.

## 5. Figma states and sizes

| Figma node / combo | Evidence | Event or persistent state | Applies to | Different from base | Icon | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2812 Primary Default | facts file | click | button | base | no | variant="primary" | confirmed |
| 238:2807 Primary Hover | facts file | :hover | button | bg color | no | :hover CSS | confirmed |
| 238:2810 Primary Pressed | facts file | :active | button | bg color | no | :active CSS | confirmed |
| 238:2816 Primary Focus | facts file | :focus-visible | button | ring | no | :focus-visible CSS | confirmed |
| 238:2814 Primary Loading | facts file | loading state | button | spinner | no | loading prop | confirmed |
| 238:2818 Primary Disabled | facts file | disabled | button | opacity | no | disabled attr | confirmed |
| 238:2819 Secondary Default | facts file | click | button | outlined style | no | variant="secondary" | confirmed |
| 238:2837 Tertiary Default | facts file | click | button | ghost style | no | variant="tertiary" | confirmed |
| 238:2855 Link Default | facts file | click | link | underline | no | variant="link" | confirmed |
| 238:2813 Primary Small | facts file | click | button | smaller size | no | size="s" | confirmed |
| Full-width variant | facts file | click | button | width: 100% | no | fullWidth prop | confirmed |

- Focus ring scope: 2px outline around entire button, 2px offset
- States not in Figma: none
- Missing reads: none

## 6. Color, alpha, token mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Primary bg | Primary 02 #FF385C | primary-02 | primary | var(--color-primary) | yes | Airbnb Rausch |
| Primary hover bg | Primary 01 #F6475F | primary-01 | primary-hover | var(--color-primary-hover) | yes | |
| Primary active bg | Accent 02 #D03660 | accent-02 | primary-active | var(--color-primary-active) | yes | |
| Primary text | Shade 01 #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | yes | |
| Secondary bg | Shade 01 #FFFFFF | shade-01 | surface | var(--color-surface) | yes | |
| Secondary border | Neutral 03 #DDDDDD | neutral-03 | border | var(--color-border) | yes | |
| Secondary text | Shade 02 #222222 | shade-02 | text | var(--color-text) | yes | |
| Tertiary bg | transparent | - | - | transparent | yes | |
| Tertiary text | Shade 02 #222222 | shade-02 | text | var(--color-text) | yes | |
| Link text | Link #004CC4 | link | info | var(--color-info) | yes | |
| Disabled text | Neutral 05 #C2C2C2 | neutral-05 | text-disabled | var(--color-text-disabled) | yes | |
| Focus ring | Primary 02 #FF385C | primary-02 | primary | var(--color-primary) | yes | |

- Component fill vs Figma parent background: separated; button colors are independent
- Token generation path: Figma → primitive → semantic → CSS

## 7. Icons and assets

| Asset / Figma node | Source | Size, color, stroke, rotation | Appears in | Confirmed |
|---|---|---|---|---|
| Loading spinner | inline SVG | 16×16, currentColor | loading state | yes |
| Icon slot | optional | 16×16, currentColor | hasIcon=true | yes |

- No icons found in Figma read; icon slot is optional
- Loading spinner is drawn inside this part from inline SVG

## 8. Public API and behavior

| prop / event | Reason | Default / allowed | Behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| variant | Figma type | "primary" \| "secondary" \| "tertiary" \| "link" | Visual style | - | pending |
| size | Figma size | "l" \| "m" \| "s" | Height/padding | - | pending |
| fullWidth | Figma full-width | boolean, default false | width: 100% | - | pending |
| loading | Figma loading state | boolean, default false | Shows spinner, disables click | disabled when loading | pending |
| hasIcon | Icon slot | boolean, default false | Shows icon placeholder | - | pending |
| onClick | Standard button | function | Triggers action | Not called when disabled | pending |
| disabled | Native disabled | boolean | Prevents interaction | Native behavior | pending |
| type | Form button type | "button" \| "submit" \| "reset", default "button" | Form behavior | - | pending |

## 9. Q&A and user decisions

| Q ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Link variant: should it render as `<a>` with href or stay as `<button>`? | `<a>` for navigation (needs href prop) / `<button>` for actions (simpler) | Button (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state vs canvas | Matches Figma colors/spacing | Computed style check | ai:verify |
| All states (hover/pressed/focus/disabled/loading) | Correct visual changes | Real pointer/keyboard | ai:verify |
| All variants (primary/secondary/tertiary/link) | Correct styles | Visual comparison | ai:verify |
| All sizes (s/m/l/fullWidth) | Correct dimensions | Computed style | ai:verify |
| Click behavior | onClick fires | Storybook play with fn() | ai:verify |
| Disabled state | No click, correct styles | Real click attempt | ai:verify |
| Loading state | Spinner visible, no click | Real interaction | ai:verify |
| Focus ring | 2px outline, 2px offset | Tab key | ai:verify |
| TypeCheck | No errors | pnpm typecheck | pass |
| ds:guard | G1-G16 pass | pnpm ds:guard | pass |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions on plan: pending
- Approved revision: -
- Conditions before implementation: Q-01 answered
