---
kind: page
site: Airbnb
revision: 4
status: approved
source_ref: my-docs/specs/page-1-home.md; my-docs/specs/page-2-listing-detail.md; my-website/figma/Home.png; my-website/figma/ListingDetail.png
facts_complete: true
open_questions: 0
---

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Navigation": {"codeHash": "acc5b4fa3789c1a09396cca480ba3325121517dd649a2dd8e2e93d6155afe372", "cssHash": "26f635ff27ac29124fb11d8f48e783573633d8dad96f6ec623d9f80183b55951", "dependencyHash": "552b29e597d44fcecb6a4d60354a7c79f414bb7d79c1c72dd21da1587879c6be", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "SearchBar": {"codeHash": "5de357c573bca6f11c926b508018601517637dfb7b3c03f1a9e9f7688f35d199", "cssHash": "3305dda84f9c4ba3b7821590f0caa9ecaa641da1437d23b265ca09ce2f7f094a", "dependencyHash": "79acf72a3bdfd6eaf88077013bef1cc3b0834af6f8bdf832bf274a6050bc3647", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "ContentSwitcher": {"codeHash": "starter", "cssHash": "starter", "dependencyHash": "starter", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "PropertyCard": {"codeHash": "43578460fa068c6be977f17191eb9cc0b0dbc2789e015b0ef8eee5f82890d007", "cssHash": "18c33172ac6a6c4ad906a8b2ee231a58fa59efb2921c5ad405b949fc374caf56", "dependencyHash": "c9b71aa016950e97f2ed59c3b821d946297399aca48a195f015740e1820749fd", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "Footer": {"codeHash": "76d2951db045eddafdcb65f3bdf778af97f1d4af59f590f9c940835340daf358", "cssHash": "574cf31a8244e01197a9266e30fc7b40a46efe6dd2900e9cec60a1311b9fcf0c", "dependencyHash": "daae8ba558fd955218de190c6895584645d9e24ed66709d66f86c3839bef3fbe", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "Text": {"codeHash": "starter", "cssHash": "starter", "dependencyHash": "starter", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "HighlightCard": {"codeHash": "7ac1077086a0c9686865a6def7fbf09e6085df91306e649ff66fa2dfa3e21122", "cssHash": "491d4af7bd373fdcd4f6a4e5c30b7eb78afeb15cf35e8f4de6b6f5d2e662b83e", "dependencyHash": "796f3b1f95af9c30f98f25f74b702aa5327690f251acfe51d41d161d6f7a5fe5", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "BedroomCard": {"codeHash": "e3f95f4ada5b223e32af24102170115ae20d6cab5264189a96c9c69ada6f2a3e", "cssHash": "e517360cfe8ab8ef413f78ed3655cad58e64dfb8a28ba7943951206d16257671", "dependencyHash": "1150b890a25f336960e60814ee9953e4f91be4dd3d0f57566062df16095f64d1", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "BookingCard": {"codeHash": "484a22fbab3e10bf981b45937a0f27f93a3b6c9026fb58e852cacf9b81084b0a", "cssHash": "93c452794bd36f48d1e97b1eb0b16be5b96a28b2ccc375369b83cc829056a5ec", "dependencyHash": "2d92ea2dd0d2756fc4924337768d51adbe242fe19667f2564dcb3d29f6cc9810", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "RatingDisplay": {"codeHash": "ecd073d344245d43f740f9c0464e2aeb7f56bafde482d798ee8090b04ce2893a", "cssHash": "03334fac0bd001c7ecea05074c010320de1d9a948dd718329fb75da21b6992b9", "dependencyHash": "796f3b1f95af9c30f98f25f74b702aa5327690f251acfe51d41d161d6f7a5fe5", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "RatingBreakdown": {"codeHash": "15cd2a44504f97faad464a964a0dbbfc2c1f4b2eba558781559183455e1f2783", "cssHash": "2e3574b82c605d7faa11d5d00d16b5e4766442bcadd089dc08af53146fcfe6d3", "dependencyHash": "eb50b078885a57fe0a2e1148c8e2e916eb6f9c0979168bf511f14f6607515510", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"},
    "ReviewCard": {"codeHash": "935fb1063b33b45b80a65ed69d332d21fa46498befd002dc0a278c4cfdf98341", "cssHash": "4f63be0bd0abfdcf85ba6747926c3d1ffb7ab88faa4e2893bab848a6d44534d1", "dependencyHash": "785d97a3c9999e658702704df9b0b71c0c015aa7e4b9e43d8f7bb928ebb2c115", "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"}
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "Figma frame 3302:1319 (1440x2995), my-docs/specs/page-1-home.md",
      "responsive": "1440px desktop",
      "sections": [
        {"id": "navigation", "items": [{"id": "nav", "component": "Navigation", "props": {"stayTabs": [{"id": "hotels", "label": "Hotels", "content": null}, {"id": "motel", "label": "Motel", "content": null}, {"id": "guesthouse", "label": "Guesthouse", "content": null}, {"id": "resort", "label": "Resort", "content": null}]}, "states": ["default"]}]},
        {"id": "hero", "items": [{"id": "hero-heading", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["Start Your Trip with Airbnb"], "states": ["default"]}, {"id": "search-bar", "component": "SearchBar", "props": {}, "states": ["default"]}]},
        {"id": "categories", "items": [{"id": "category-tabs", "component": "ContentSwitcher", "props": {"items": [{"id": "all", "label": "All"}, {"id": "homes", "label": "Homes"}, {"id": "hotels", "label": "Hotels"}, {"id": "experiences", "label": "Experiences"}, {"id": "services", "label": "Services"}]}, "states": ["default"]}]},
        {"id": "listing-gallery", "items": [{"id": "seoul-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Stay in Seoul"], "states": ["default"]}, {"id": "seoul-cards", "component": "PropertyCard", "props": {"image": "#b0b0b0", "location": "Groveland, California", "detail": "Apr 17-22", "rating": 4.91, "price": "$289"}, "states": ["default"]}, {"id": "hk-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Stay in Hong Kong"], "states": ["default"]}, {"id": "hk-cards", "component": "PropertyCard", "props": {"image": "#b0b0b0", "location": "Groveland, California", "detail": "Apr 17-22", "rating": 4.81, "price": "$200"}, "states": ["default"]}, {"id": "jp-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Stay in Japan"], "states": ["default"]}, {"id": "jp-cards", "component": "PropertyCard", "props": {"image": "#b0b0b0", "location": "Groveland, California", "detail": "Apr 17-22", "rating": 4.91, "price": "$289"}, "states": ["default"]}]},
        {"id": "inspiration", "items": [{"id": "insp-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Inspiration for future getaways"], "states": ["default"]}]},
        {"id": "footer", "items": [{"id": "footer", "component": "Footer", "props": {"linkGroups": [{"title": "Support", "links": [{"label": "Help Center", "href": "#"}, {"label": "AirCover", "href": "#"}]}, {"title": "Hosting", "links": [{"label": "Airbnb your home", "href": "#"}]}, {"title": "Airbnb", "links": [{"label": "Careers", "href": "#"}]}]}, "states": ["default"]}]}
      ],
      "layout": {"root": {"maxWidth": "1440px", "margin": "0 auto"}},
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "evidence": "Figma frame 3302:1635 (1440x4111), my-docs/specs/page-2-listing-detail.md",
      "responsive": "1440px desktop",
      "sections": [
        {"id": "navigation", "items": [{"id": "nav", "component": "Navigation", "props": {}, "states": ["default"]}]},
        {"id": "property-header", "items": [{"id": "property-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["Entire home in Gangneung-si, South Korea"], "states": ["default"]}, {"id": "capacity", "component": "Text", "props": {"variant": "body"}, "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"], "states": ["default"]}]},
        {"id": "overview", "items": [{"id": "overview-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Overview"], "states": ["default"]}]},
        {"id": "highlights", "items": [{"id": "highlights-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Why guests love this home"], "states": ["default"]}, {"id": "highlight-top", "component": "HighlightCard", "props": {"icon": "medal", "title": "Top 10% of homes", "description": "This home is highly ranked."}, "states": ["default"]}, {"id": "highlight-beach", "component": "HighlightCard", "props": {"icon": "beach", "title": "Near Anmok Beach", "description": "Anmok Beach is about an 8-min walk."}, "states": ["default"]}, {"id": "highlight-kitchen", "component": "HighlightCard", "props": {"icon": "kitchen", "title": "Roomy home with a full kitchen", "description": "A roomy private home with a full kitchen."}, "states": ["default"]}, {"id": "highlight-clean", "component": "HighlightCard", "props": {"icon": "sparkle", "title": "Guests praise the cleanliness", "description": "Guests praise the spotless rooms."}, "states": ["default"]}]},
        {"id": "bedrooms", "items": [{"id": "bedrooms-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Where you'll sleep"], "states": ["default"]}, {"id": "bedroom-1", "component": "BedroomCard", "props": {"image": "#c8c8c8", "name": "Bedroom 1", "bedType": "1 queen bed"}, "states": ["default"]}, {"id": "bedroom-2", "component": "BedroomCard", "props": {"image": "#c8c8c8", "name": "Bedroom 2", "bedType": "1 queen bed"}, "states": ["default"]}]},
        {"id": "booking-rules", "items": [{"id": "rules-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Booking rules"], "states": ["default"]}]},
        {"id": "booking-card", "items": [{"id": "booking", "component": "BookingCard", "props": {"pricePerNight": "$100", "checkIn": "1/15/2025", "checkOut": "1/20/2025", "guests": "2 guests", "subtotal": "$500", "cleaningFee": "$50", "serviceFee": "$70", "total": "$620"}, "states": ["default"]}]},
        {"id": "reviews", "items": [{"id": "reviews-heading", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Reviews"], "states": ["default"]}, {"id": "rating-display", "component": "RatingDisplay", "props": {"value": 4.98, "size": "lg"}, "states": ["default"]}, {"id": "rating-breakdown", "component": "RatingBreakdown", "props": {"items": [{"label": "Cleanliness", "value": 4.9}, {"label": "Accuracy", "value": 4.8}, {"label": "Communication", "value": 5.0}, {"label": "Location", "value": 4.7}, {"label": "Check-in", "value": 4.9}, {"label": "Value", "value": 4.6}]}, "states": ["default"]}, {"id": "review-1", "component": "ReviewCard", "props": {"author": "Yuna", "date": "March 2024", "rating": 5, "content": "The place was perfect!"}, "states": ["default"]}]},
        {"id": "footer", "items": [{"id": "footer", "component": "Footer", "props": {"linkGroups": [{"title": "Support", "links": [{"label": "Help Center", "href": "#"}]}, {"title": "Hosting", "links": [{"label": "Airbnb your home", "href": "#"}]}, {"title": "Airbnb", "links": [{"label": "Careers", "href": "#"}]}]}, "states": ["default"]}]}
      ],
      "layout": {"root": {"maxWidth": "1440px", "margin": "0 auto"}},
      "media": []
    }
  ]
}
```

# Airbnb Website Assembly Plan

## Pages

### Page 1: Home (`/`)

**Evidence:** Figma frame 3302:1319 (1440×2995), my-docs/specs/page-1-home.md

**Sections:**

1. **Navigation** — `Navigation` component
   - Stay type tabs: Hotels (active), Motel, Guesthouse, Resort
   - Account menu (visual only)

2. **Hero** — custom section
   - Background image area
   - Heading: "Start Your Trip with Airbnb" (h1)
   - `SearchBar` component

3. **Category Navigation** — custom section with `ContentSwitcher` or `Tabs`
   - All (selected), Homes, Hotels, Experiences, Services
   - Visual selection toggle only

4. **Listing Gallery** — custom section
   - 3 destination groups: Seoul, Hong Kong, Japan
   - Each group: heading + 4× `PropertyCard`
   - PropertyCard onClick → navigate to `/listing`
   - Heart icon: toggle filled/outline

5. **Inspiration** — custom section
   - Heading: "Inspiration for future getaways"
   - Tabs: Popular (selected) + 7 more (visual only)
   - Destination links grid (visual only, href="#")

6. **Footer** — `Footer` component
   - Link groups: Support, Hosting, Airbnb
   - Copyright, language, currency, social (visual only)

### Page 2: ListingDetail (`/listing`)

**Evidence:** Figma frame 3302:1635 (1440×4111), my-docs/specs/page-2-listing-detail.md

**Sections:**

1. **Navigation** — `Navigation` component (same as Home)

2. **Property Hero** — custom section
   - Background image area

3. **Property Header** — custom section
   - Title: "Entire home in Gangneung-si, South Korea" (h1)
   - Capacity: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"
   - Share button (visual only)
   - Save button: toggle filled/outline

4. **Photo Gallery** — custom section
   - 4 thumbnails (184×125px) + main image (1080×536px)
   - "Show all photos" button (visual only)

5. **Overview** — custom section
   - Heading: "Overview"
   - Description text with "Show more" expand/collapse

6. **Guest Favourite** — custom section
   - Badge + rating 4.98 + 487 reviews
   - `RatingDisplay` component

7. **Highlights** — custom section
   - Heading: "Why guests love this home"
   - 4× `HighlightCard` (Top 10%, Near Beach, Kitchen, Cleanliness)
   - Host info: "Hosted by Jun-gu · Superhost · 6 years hosting"

8. **Bedrooms** — custom section
   - Heading: "Where you'll sleep"
   - 2× `BedroomCard` (Bedroom 1, Bedroom 2)

9. **Booking Rules** — custom section
   - Heading: "Booking rules"
   - Check-in: 15:00, Check-out: 11:00

10. **Booking Card** — `BookingCard` component (right column, 421px)
    - Reserve button: alert("Reservation demo")
    - Report listing link (visual only)

11. **Reviews** — custom section
    - Heading: Reviews
    - `RatingDisplay` (4.98)
    - `RatingBreakdown` (6 categories)
    - 3× `ReviewCard`

12. **Footer** — `Footer` component (same as Home)

## Catalog

```json
{
  "airbnb-compositions": {
    "codeHash": "phase2-components",
    "cssHash": "phase2-components",
    "dependencyHash": "phase2-components",
    "tokensHash": "467c41d1a0fcd8bec831cf919590158eb339af7e81875543bbb08505d9ea27f0"
  }
}
```

## Interactions (confirmed)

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

## Layout

- Page width: 1440px
- Content width: 1280px (80px margins)
- Home: single column
- ListingDetail: two columns (800px left + 421px right for Booking Card)

## Media

No image assets in my-assets/images. Pages will use color placeholders (#b0b0b0) for images.
