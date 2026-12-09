import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RatingBreakdown } from "./RatingBreakdown";

const meta = {
  title: "Compositions/RatingBreakdown",
  component: RatingBreakdown,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 350 }}><Story /></div>],
  args: {
    items: [
      { label: "Cleanliness", value: 4.9 },
      { label: "Accuracy", value: 4.8 },
      { label: "Communication", value: 5.0 },
      { label: "Location", value: 4.7 },
      { label: "Check-in", value: 4.9 },
      { label: "Value", value: 4.6 },
    ],
  },
} satisfies Meta<typeof RatingBreakdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const el = within(canvasElement).getByTestId("ds-ratingbreakdown");
    await expect(el).toBeVisible();
  },
};
