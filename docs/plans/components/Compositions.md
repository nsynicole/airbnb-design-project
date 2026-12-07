---
kind: component
components: [RatingDisplay, HighlightCard, PropertyCard, ReviewCard, BedroomCard, RatingBreakdown, BookingCard, SearchBar, Navigation, Footer]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HjQgKobgYrBGsDcBfXBaEZ/ASM2-Airbnb?node-id=3302:1319
facts_complete: true
open_questions: 0
---

# 페이지 조합元件計畫

> 這些不是新的 design-system primitive，而是用現有 DS-Starter 元件組合而成的頁面區塊。

## 1. 請求和適用規則

- 請求的作業：Phase 2 — 建立 10 個頁面組合元件
- Figma 文件：ASM2-Airbnb (HjQgKobgYrBGsDcBfXBaEZ)
- 來源畫面：Homepage (3302:1319), Listing Detail (3302:1635)

## 2. 組合元件清單

| # | 元件名稱 | 組成 | Figma 來源 | 性質 |
|---|----------|------|-----------|------|
| 1 | RatingDisplay | Text + Icon(star) | 4.98 + star containers | 評分顯示 |
| 2 | HighlightCard | Tile/Card + Icon + Text | Highlights / Highlight Card | 房源亮點 |
| 3 | PropertyCard | Card + img + IconButton + RatingDisplay + Text | 05 Property Card | 房源卡片 |
| 4 | ReviewCard | Card + Text + RatingDisplay | Reviews / Guest Review Card | 評論卡片 |
| 5 | BedroomCard | Card + img + Text | Accommodation / Bedroom Card | 臥室卡片 |
| 6 | RatingBreakdown | Text + ProgressBar | Reviews / Rating Breakdown | 評分細項 |
| 7 | BookingCard | Card + Text + Button + Link | Booking / Reservation Card | 訂房卡片 |
| 8 | SearchBar | Search + DatePicker + Button | Navigation / Search Navigation | 搜尋列 |
| 9 | Navigation | Card + Icon + Tabs + Button + OverflowMenu | Navigation / Main Header | 導航列 |
| 10 | Footer | Text + Link + Button + Icon | Footer / Footer Navigation | 頁尾 |

## 3. 各元件詳細規格

### 3.1 RatingDisplay
- **用途**：顯示數字評分 + 星號圖示
- **Props**：`value: number`, `max?: number (5)`, `size?: "sm"|"md"|"lg"`, `showValue?: boolean`
- **組成**：Text(value) + Icon(star) × max
- **Figma**：4.98 + 5 star containers (Listing Detail), ★ 4.91 (Property Card)

### 3.2 HighlightCard
- **用途**：房源亮點卡片（圖示 + 標題 + 描述）
- **Props**：`icon: IconName`, `title: string`, `description: string`
- **組成**：Tile(base) + Icon + Text(title) + Text(description)
- **Figma**：Top Ranked, Near Beach, Kitchen, Cleanliness (4 cards)

### 3.3 PropertyCard
- **用途**：房源卡片（首頁 Listing Gallery）
- **Props**：`image: string`, `location: string`, `rating: number`, `price: string`, `onFavorite?: () => void`
- **組成**：Card + img + IconButton(heart) + RatingDisplay + Text(location) + Text(price)
- **Figma**：05 Property Card / Seoul / 01~04 (× 3 destinations = 12 cards)

### 3.4 ReviewCard
- **用途**：房客評論卡片
- **Props**：`author: string`, `date: string`, `rating: number`, `content: string`
- **組成**：Card + Text(author) + Text(date) + RatingDisplay + Text(content)
- **Figma**：Reviews / Guest Review Card / 01~03

### 3.5 BedroomCard
- **用途**：臥室資訊卡片
- **Props**：`image: string`, `name: string`, `bedType: string`
- **組成**：Card + img + Text(name) + Text(bedType)
- **Figma**：Accommodation / Bedroom Card / Bedroom 1, Bedroom 2

### 3.6 RatingBreakdown
- **用途**：評分細項（Cleanliness, Accuracy 等）
- **Props**：`label: string`, `value: number`, `max?: number (5)`
- **組成**：Text(label) + ProgressBar + Text(count)
- **Figma**：Reviews / Rating Breakdown

### 3.7 BookingCard
- **用途**：右側訂房卡片
- **Props**：`price: string`, `dates: string`, `guests: string`, `onReserve?: () => void`
- **組成**：Card + Text(price) + Text(dates) + Text(guests) + Button(reserve) + Link(report)
- **Figma**：Booking / Reservation Card

### 3.8 SearchBar
- **用途**：Hero 搜尋列
- **Props**：`onSearch?: (query: string) => void`
- **組成**：Search + DatePicker × 2 + Button(search)
- **Figma**：Navigation / Search Navigation

### 3.9 Navigation
- **用途**：頂部導航列
- **Props**：`logoHref?: string`, `tabs?: TabItem[]`, `onTabChange?: (id: string) => void`
- **組成**：Card + Icon(airbnb-logo) + Tabs + Button + OverflowMenu
- **Figma**：Navigation / Main Header

### 3.10 Footer
- **用途**：頁尾
- **Props**：`linkGroups: { title: string, links: { label: string, href: string }[] }[]`
- **組成**：Text(h3) + Link × N + Button(language) + Button(currency) + Icon(social)
- **Figma**：Footer / Footer Navigation

## 4. 實施順序

1. RatingDisplay → 2. HighlightCard → 3. PropertyCard → 4. ReviewCard → 5. BedroomCard → 6. RatingBreakdown → 7. BookingCard → 8. SearchBar → 9. Navigation → 10. Footer

## 5. 驗證計畫

- TypeScript 編譯：`pnpm typecheck`
- DS Guard：`pnpm ds:guard`
- Storybook 預覽：`pnpm storybook`
- 視覺對比：`pnpm web:compare`（Phase 3）

## 6. Q&A

無未解決問題。所有元件均為現有元件的組合，不涉及新 primitive。
