import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { HighlightCard } from "./HighlightCard";

const meta = {
  title: "Compositions/HighlightCard",
  component: HighlightCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 400 }}><Story /></div>],
  args: {
    iconImage: "/images/icon-top10.png",
    title: "Top 10% of homes",
    description: "This home is highly ranked based on ratings, reviews and reliability.",
  },
} satisfies Meta<typeof HighlightCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-highlightcard");
    await expect(card).toBeVisible();
  },
};

export const Beach: Story = {
  args: { iconImage: "/images/icon-beach.png", title: "Near Anmok Beach", description: "Anmok Beach is about an 8-min walk away." },
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-highlightcard");
    await expect(card).toBeVisible();
  },
};

export const Kitchen: Story = {
  args: { iconImage: "/images/icon-kitchen.png", title: "Full kitchen", description: "Roomy private home with a full kitchen." },
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-highlightcard");
    await expect(card).toBeVisible();
  },
};

export const Cleanliness: Story = {
  args: { iconImage: "/images/icon-clean.png", title: "Cleanliness", description: "Guests praise the spotless rooms." },
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-highlightcard");
    await expect(card).toBeVisible();
  },
};
