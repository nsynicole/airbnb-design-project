# Page 2 — Listing Detail

Please fill in / use this page specification for my Airbnb Assignment 2 project.
Keep this file format. Do not change any instructor notes or AI rules in the original project template.
If I have not supplied an answer or the Figma design does not make it clear, leave it empty or mark it [NEEDS STUDENT CONFIRMATION]. Do not guess.

## 1. Pages

- Page name: Listing Detail
- Address: [NEEDS STUDENT CONFIRMATION: confirm the route, e.g. /listing]
- Tab title: Listing Detail
- Purpose: Show detailed information about one accommodation so visitors can review its photos, description, features, sleeping arrangements, booking information and guest reviews.

## 2. Figma link

- Listing Detail: https://www.figma.com/design/HjQgKobgYrBGsDcBfXBaEZ/ASM2-Airbnb?node-id=3302-1635&t=gQ2IpuChINCafhT7-4
- Figma file name: ASM2-Airbnb
- Figma page: Homework
- Verified frame: 3302:1635 (1440×4111px). Verified via Figma MCP.

## 3. Sections (top to bottom)

- Header / Navigation (01 – Navigation & Property Hero):
  - Reuse the same site header/navigation structure as the Home page.
  - Navigation / Main Header: 1440×81px (instance from Airbnb UI Kit).
- Property Hero:
  - Frame: 1440×250px, positioned below navigation.
  - Wide banner/background image.
- Property Header (02 – Property Header):
  - Frame: 1280×58px, gap 295px between info and actions.
  - Property title: **"Entire home in Gangneung-si, South Korea"** (22pt Semibold, #222222).
  - Capacity: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" (16pt Regular, #222222).
  - Share button: icon + "Share" text (14pt Semibold), rounded 8px.
  - Save button: icon + "Save" text (14pt Semibold), rounded 8px.
  - Gap between Share and Save: 24px.
- Photo Gallery (03 – Photo Gallery):
  - Frame: 1280×536px, gap 24px from Property Header.
  - Left: 4 thumbnail images, each 184×125px, rounded 12px, gap 12px vertical.
  - Right: Main image 1080×536px, rounded 16px.
  - Gap between thumbnails and main image: 16px.
  - "Show all photos" button: bottom-right of main image, 168×37px, rounded 9px, background #f2f2f2, icon + "Show all photos" (14pt Semibold).
- Overview (04 – Property Overview):
  - Heading: "Overview" (22pt Semibold).
  - Property description text (16pt Regular).
  - "Show more" button (link style).
- Guest Favourite / Rating (04 – Property Overview / Guest Favourite):
  - Guest Favourite badge with medal icon.
  - Description: "One of the most loved homes on Airbnb, according to guests."
  - Overall rating: 4.98 (large number + 5 stars).
  - Review count: 487 Reviews.
  - Divider line between sections.
- Why guests love this home / Property Highlights (06 – Property Highlights):
  - Heading: "Why guests love this home" (22pt Semibold).
  - 4 Highlight Cards in 2×2 grid (each 392×95px, gap 16px):
    - Top 10% of homes — medal icon
    - Near Anmok Beach — beach icon
    - Roomy home with a full kitchen — kitchen icon
    - Guests praise the cleanliness — sparkle icon
  - Host information: "Hosted by Jun-gu" + "Superhost · 6 years hosting" + host avatar.
  - Divider line.
- Where you'll sleep (07 – Accommodation & Rules / Bedrooms):
  - Heading: "Where you'll sleep" (22pt Semibold).
  - 2 Bedroom Cards (each ~388×349px, gap 24px):
    - Bedroom 1: 1 queen bed
    - Bedroom 2: 1 queen bed
  - Divider line.
- Booking Rules (07 – Accommodation & Rules / Booking Rules):
  - Heading: "Booking rules" (22pt Semibold).
  - Check-in: 15:00 (left column, 392px wide).
  - Check-out: 11:00 (right column, 392px wide, gap 16px).
  - Original check-in and check-out policy text.
- Booking Card (05 – Booking Card):
  - Frame: 421×638px, positioned at x=859 (right side).
  - Reservation Card with price, dates, guests, Reserve button, price breakdown, total.
  - "Report listing" link below the card.
- Room Review (08 – Reviews & Footer / Reviews):
  - Divider line.
  - Heading: Reviews section heading.
  - Overall rating: 4.98 + 5 stars + Guest Favourite badge.
  - Rating Breakdown: Cleanliness, Accuracy, Communication, Location, Check-in, Value (each with progress bar).
  - 3 Guest Review Cards (each with author, date, rating, content).
- Footer (08 – Reviews & Footer / Footer):
  - Reuse the same footer structure as the Home page.
  - Inspiration section + main footer with Support/Hosting/Airbnb links.

Things to show:
- Use the exact property title, location, capacity, descriptions, images, host information, ratings, review count, prices, fees, dates, guest details and review text from Figma.
- Do not invent or replace any listing data. If a value cannot be read or retrieved from Figma, ask me.
- Keep the same section order and content hierarchy as the Figma frame.

## 4. What things do?

- Header logo/navigation/menu/profile: [NEEDS STUDENT CONFIRMATION: expected behaviours]
- Share control: [NEEDS STUDENT CONFIRMATION]
- Save control: [NEEDS STUDENT CONFIRMATION: toggle behaviour and whether state persists]
- Photo thumbnails: [NEEDS STUDENT CONFIRMATION: should selecting a thumbnail change the main image?]
- Show all photos: [NEEDS STUDENT CONFIRMATION: expected gallery/modal behaviour]
- Show more in Overview: [NEEDS STUDENT CONFIRMATION: expand/collapse behaviour]
- Booking date fields: [NEEDS STUDENT CONFIRMATION: interactive or visual-only]
- Guest field: [NEEDS STUDENT CONFIRMATION: interactive or visual-only]
- Reserve button: [NEEDS STUDENT CONFIRMATION: destination and expected demo behaviour]
- Report listing: [NEEDS STUDENT CONFIRMATION]
- Review cards and rating breakdown: [NEEDS STUDENT CONFIRMATION: static display or interactive]
- Footer links and controls: [NEEDS STUDENT CONFIRMATION]

Important:
- Do not implement a real reservation, payment or external submission.
- If Reserve is intended to demonstrate navigation to another page, ask me for the required destination page and its Figma design first.
- Do not assume that a Booking Confirmation page is part of the current scope unless I confirm it.

## 5. Design rules

- Target desktop frame: 1440px wide, based on the supplied Figma design.
- Left/right page margin: **80px** (verified from Figma).
- Main content width: **1280px** (verified from Figma).
- Left column width (Property Details): **800px**.
- Right column width (Booking Card): **421px**, positioned at x=859.
- Spacing between sections:
  - Navigation → Property Header: 48px (Property Header at y=48 within Main Content)
  - Property Header → Photo Gallery: 24px gap
  - Photo Gallery → Details & Booking: 634px (Details at y=714, Gallery ends ~y=666)
  - Details & Booking → Reviews: 1555px (Reviews at y=2269, Details ends ~y=2221)
- Photo gallery dimensions and gaps:
  - Thumbnails: 184×125px each, rounded 12px, gap 12px
  - Main image: 1080×536px, rounded 16px
  - Gap between thumbnails and main: 16px
- Booking Card width and sticky/fixed behaviour: **421px wide** [NEEDS STUDENT CONFIRMATION: sticky/fixed behaviour]
- Responsive behaviour / tablet / mobile: [LEAVE EMPTY — not specified yet]

Additional rules:
- Use the existing Airbnb UI Kit and approved DS-Starter components.
- Reuse shared components from Home where appropriate, especially Header, Footer, buttons, icon buttons, text styles and other approved primitives.
- Reuse the Phase 2 composition components where they match the Figma design: RatingDisplay, HighlightCard, ReviewCard, BedroomCard, RatingBreakdown and BookingCard.
- Do not create duplicate components if an existing component can be reused.
- Match the supplied Figma design for layout, typography, colour, spacing, sizing, borders, radii, shadows and imagery.
- Use the actual Figma assets where available.
- Do not invent content, data, interactions, measurements, responsive breakpoints or visual states.
- Before implementation, list all unanswered [NEEDS STUDENT CONFIRMATION] items and ask me to clarify them.
- Do not modify the Figma source file.
