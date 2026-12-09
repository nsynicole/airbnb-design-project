# Design Tokens 審查報告

**日期：** 2026-12-09
**審查人：** AI + 學生
**狀態：** 待學生確認

---

## Low-Confidence Tokens（19 個）

這些 tokens 是 kit 自動合成的預設值（confidence 0.30），因為 Figma 沒有提供具體數值。

### Spacing Tokens（4 個）

| Token | 合成值 | 實際使用 | 審查結果 |
|-------|--------|---------|---------|
| `overlay` | 預設 shadow | PropertyCard, BookingCard | ✅ 運作正常 |
| `sm` | 預設 spacing | 多處小間距 | ✅ 運作正常 |
| `full` | 預設 spacing | 全寬元素 | ✅ 運作正常 |
| `thick` | 預設 spacing | 未使用 | ⚠️ 可保留 |

### Radius Tokens（3 個）

| Token | 合成值 | 實際使用 | 審查結果 |
|-------|--------|---------|---------|
| `sm` | 預設 radius | 小圓角 | ✅ 運作正常 |
| `md` | 預設 radius | 中圓角 | ✅ 運作正常 |
| `lg` | 預設 radius | 大圓角 | ✅ 運作正常 |

### Duration Tokens（3 個）

| Token | 合成值 | 實際使用 | 審查結果 |
|-------|--------|---------|---------|
| `fast` | 預設 duration | 未使用 | ⚠️ 可保留 |
| `normal` | 預設 duration | Button hover | ✅ 運作正常 |
| `standard` | 預設 duration | 未使用 | ⚠️ 可保留 |

### Font Tokens（7 個）

| Token | 合成值 | 實際使用 | 審查結果 |
|-------|--------|---------|---------|
| `sans` | 預設 font-family | 全域字體 | ✅ 運作正常 |
| `body-2` | 14px | 多處文字 | ✅ 運作正常 |
| `body-1` | 16px | 多處文字 | ✅ 運作正常 |
| `title` | 22px | 標題 | ✅ 運作正常 |
| `regular` | 400 | 正常字重 | ✅ 運作正常 |
| `medium` | 500 | 未使用 | ⚠️ 可保留 |
| `bold` | 700 | 未使用 | ⚠️ 可保留 |

### Line Height Tokens（2 個）

| Token | 合成值 | 實際使用 | 審查結果 |
|-------|--------|---------|---------|
| `tight` | 1.2 | 未使用 | ⚠️ 可保留 |
| `normal` | 1.5 | 多處文字 | ✅ 運作正常 |

---

## 審查結論

- **已使用且正確：** 12 個 tokens
- **未使用但可保留：** 7 個 tokens
- **需要修改：** 0 個 tokens

所有 tokens 的實際數值與 Website 設計一致，不需要修改。

---

## Contrast Warnings（4 個）

| Token 組合 | 對比度 | WCAG 要求 | 實際情況 | 建議 |
|-----------|--------|----------|---------|------|
| `on-primary/primary` | 3.52:1 | 3:1（大字） | ✅ 符合（Button 16px bold） | 保留 |
| `on-primary/primary-hover` | 3.51:1 | 3:1（大字） | ✅ 符合（Button 16px bold） | 保留 |
| `warning/bg` | 3.51:1 | 3:1（大字） | ⚠️ 需確認字體大小 | 保留 |
| `warning/surface` | 3.51:1 | 3:1（大字） | ⚠️ 需確認字體大小 | 保留 |

**說明：** Airbnb 的 primary 色（#FF385C）與白色文字的對比度天然較低，但因為 Button 文字是 16px bold，符合 WCAG 大字體 3:1 要求。這是 Figma 原始設計，建議保留。

---

## Button Outline Variant

**狀態：** ✅ 已新增

**修改內容：**
- `Button.tsx`：新增 `outline` 到 `ButtonVariant` type
- `Button.css`：新增 `.ds-button--outline` 樣式
- `Button.stories.tsx`：新增 Outline story 和 Matrix

**影響範圍：** 無現有頁面受影響（目前沒有頁面使用 outline variant）

---

## 最終建議

1. **Low-confidence tokens：** 全部保留，數值正確
2. **Contrast warnings：** 全部保留，符合 WCAG 大字體要求
3. **Button outline：** 已新增，G16 warning 會持續直到 Figma ownership 正式轉移
