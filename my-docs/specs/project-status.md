# Project Status — Airbnb Assignment 2

**Last updated:** 2026-12-07
**Git checkpoint:** `e2bea64` — Home Page completed

---

## Page Status

| Page | Status | Route | File |
|------|--------|-------|------|
| Home | ✅ Completed | `/` | `my-website/pages/HomePage.tsx` |
| Listing Detail | 🔄 In Progress | `/listing` | `my-website/pages/ListingDetailPage.tsx` |

---

## Component Inventory

### ✅ Completed Components (Home Page)

| Component | File | Used In | Status |
|-----------|------|---------|--------|
| Icon | `src/components/Icon/` | All pages | ✅ Complete (22 icons) |
| Text | `src/components/Text/` (starter) | All pages | ✅ Starter |
| Button | `src/components/Button/` (starter) | Listing Detail | ✅ Starter |
| IconButton | `src/components/IconButton/` (starter) | PropertyCard | ✅ Starter |
| Card | `src/components/Card/` (starter) | — | ✅ Starter |
| Tabs | `src/components/Tabs/` (starter) | — | ✅ Starter |
| ContentSwitcher | `src/components/ContentSwitcher/` (starter) | Home | ✅ Starter |
| Search | `src/components/Search/` (starter) | — | ✅ Starter |
| Badge | `src/components/Badge/` (starter) | — | ✅ Starter |
| Link | `src/components/Link/` (starter) | Footer | ✅ Starter |
| ProgressBar | `src/components/ProgressBar/` (starter) | RatingBreakdown | ✅ Starter |
| Navigation | `src/components/Navigation/` | Home, ListingDetail | ✅ Complete |
| AccountMenu | `src/components/AccountMenu/` | Navigation | ✅ Complete |
| PropertyCard | `src/components/PropertyCard/` | Home | ✅ Complete |
| Footer | `src/components/Footer/` | Home, ListingDetail | ✅ Complete |
| SearchBar | `src/components/SearchBar/` | Home | ✅ Complete |
| RatingDisplay | `src/components/RatingDisplay/` | ListingDetail | ✅ Complete |
| HighlightCard | `src/components/HighlightCard/` | ListingDetail | ✅ Complete |
| BedroomCard | `src/components/BedroomCard/` | ListingDetail | ✅ Complete |
| BookingCard | `src/components/BookingCard/` | ListingDetail | ✅ Complete |
| RatingBreakdown | `src/components/RatingBreakdown/` | ListingDetail | ✅ Complete |
| ReviewCard | `src/components/ReviewCard/` | ListingDetail | ✅ Complete |

### 🔄 Listing Detail — Needs Update

| Component | Current State | Figma Requirement | Action |
|-----------|--------------|-------------------|--------|
| ListingDetailPage | Basic layout exists | Full Figma match needed | ⚠️ Rewrite |
| Navigation | ✅ Shared with Home | Same | ✅ Reuse |
| Footer | ✅ Shared with Home | Same | ✅ Reuse |
| PropertyCard | ✅ Complete | Not used on this page | — |
| HighlightCard | ✅ Complete | 4 cards needed | ✅ Reuse |
| BedroomCard | ✅ Complete | 2 cards needed | ✅ Reuse |
| BookingCard | ✅ Complete | 1 card needed | ✅ Reuse |
| RatingDisplay | ✅ Complete | 2 instances needed | ✅ Reuse |
| RatingBreakdown | ✅ Complete | 1 instance needed | ✅ Reuse |
| ReviewCard | ✅ Complete | 3 cards needed | ✅ Reuse |
| Photo Gallery | ❌ Not implemented | 4 thumbnails + 1 main | ⚠️ New section |
| Property Hero | ❌ Basic only | Image + overlay + text | ⚠️ Rewrite |
| Overview | ❌ Basic only | Text + Show more | ⚠️ Refine |
| Guest Favourite | ❌ Basic only | Badge + rating + reviews | ⚠️ Refine |

---

## Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing` | 4px | Base unit |
| `--color-text` | #222222 | Primary text |
| `--color-text-secondary` | #717171 | Secondary text |
| `--color-neutral-08` | #5E5E5E | Date text |
| `--color-surface` | #FFFFFF | Backgrounds |
| `--color-border` | #DDDDDD | Borders |
| `--color-neutral-02` | #EBEBEB | Account menu border |
| `--color-neutral-06` | #B0B0B0 | Image placeholder |
| `--color-overlay` | rgba(0,0,0,0.12) | Shadows |
| `--color-primary-02` | #FF385C | Search button |
| `--text-body-2` | 14px | Body text |
| `--text-title` | 22px | Headings |

---

## Image Assets

| Asset | Path | Used In |
|-------|------|---------|
| Hero background | `public/images/hero-bg.png` | Home Hero |
| Airbnb logo | `public/images/airbnb-logo.png` | Navigation |
| Category icons (×5) | `public/images/cat-*.png` | Home Category Nav |
| Property images (×12) | `public/images/seoul/hk/jp-*.png` | Home PropertyCards |
| Property hero | `public/images/property-hero.png` | ListingDetail Hero |
| Listing main | `public/images/listing-main.png` | ListingDetail Gallery |
| Thumbnails (×4) | `public/images/thumb-*.png` | ListingDetail Gallery |
| Bedroom images (×2) | `public/images/bedroom-*.png` | ListingDetail Bedrooms |
| Globe SVGs (×3) | `public/images/globe-*.svg` | AccountMenu |
| Menu/Avatar/Notification | `public/images/menu-icon.svg` etc. | AccountMenu |

---

## Confirmed Interactions (7 Essential)

| # | Element | Page | Behavior |
|---|---------|------|----------|
| 1 | PropertyCard click | Home | Navigate to `/listing` |
| 2 | Category tabs | Home | Visual selection toggle |
| 3 | Stay type tabs | Home | Visual selection toggle |
| 4 | Heart icon | Home | Toggle filled/outline |
| 5 | Save button | ListingDetail | Toggle filled/outline |
| 6 | Show more | ListingDetail | Expand/collapse description |
| 7 | Reserve button | ListingDetail | alert("Reservation demo") |

All other elements: visual only, no interaction.

---

## Figma References

| Page | Frame ID | Size | Link |
|------|----------|------|------|
| Home | 3302:1319 | 1440×2995 | [Figma](https://www.figma.com/design/HjQgKobgYrBGsDcBfXBaEZ/ASM2-Airbnb?node-id=3302-1319) |
| Listing Detail | 3302:1635 | 1440×4111 | [Figma](https://www.figma.com/design/HjQgKobgYrBGsDcBfXBaEZ/ASM2-Airbnb?node-id=3302-1635) |
