import type { Meta, StoryObj } from "@storybook/react";
import { RatingBreakdown } from "@/components/RatingBreakdown";
import { Icon } from "@/components/Icon";

const ratingBreakdownItems = [
  { label: "Cleanliness", value: 4.8 },
  { label: "Accuracy", value: 4.8 },
  { label: "Communication", value: 4.8 },
  { label: "Location", value: 4.8 },
  { label: "Check-in", value: 4.8 },
  { label: "Value", value: 4.8 },
];

const RoomReviewSection = () => (
  <div style={{ maxWidth: 800, padding: 24, fontFamily: "var(--font-sans)" }}>
    <h2 style={{ fontSize: 22, fontWeight: 590, color: "var(--color-text)", margin: "0 0 24px 0" }}>Room Review</h2>
    
    {/* Rating + Guest Favourite */}
    <div style={{ display: "flex", alignItems: "center", gap: 48, marginBottom: 32 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 32, fontWeight: 590, color: "var(--color-text)", lineHeight: 1 }}>4.98</span>
        <div style={{ display: "flex", gap: 2 }}>
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <img src="/images/laurel-left.png" alt="" style={{ width: 28, height: 28, objectFit: "contain" }} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1.1 }}>
            <span style={{ fontSize: 14, fontWeight: 590, color: "var(--color-text)" }}>Guest</span>
            <span style={{ fontSize: 14, fontWeight: 590, color: "var(--color-text)" }}>favourite</span>
          </div>
          <img src="/images/laurel-right.png" alt="" style={{ width: 28, height: 28, objectFit: "contain" }} />
        </div>
      </div>
    </div>

    {/* Rating Breakdown */}
    <RatingBreakdown items={ratingBreakdownItems} />
  </div>
);

const meta = {
  title: "Page Sections/RoomReview",
  component: RoomReviewSection,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof RoomReviewSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
