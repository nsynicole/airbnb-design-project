import type { Meta, StoryObj } from "@storybook/react";
import { HighlightCard } from "./HighlightCard";

const meta = {
  title: "Compositions/HighlightCard",
  component: HighlightCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 400 }}><Story /></div>],
  args: {
    icon: "medal",
    title: "Top 10% of homes",
    description: "This home is highly ranked based on ratings, reviews, and reliability.",
  },
} satisfies Meta<typeof HighlightCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Beach: Story = {
  args: { icon: "beach", title: "Near Anmok Beach", description: "Anmok Beach is about an 8-min walk away, with the nearest cafe just 2 min away." },
};

export const Kitchen: Story = {
  args: { icon: "kitchen", title: "Roomy home with a full kitchen", description: "A roomy private home with a full kitchen gives you the space to spread out." },
};

export const Cleanliness: Story = {
  args: { icon: "sparkle", title: "Guests praise the cleanliness", description: "Guests repeatedly praise the spotless rooms and the attention to detail." },
};
