import type { Meta, StoryObj } from "@storybook/react";
import { ReviewCard } from "./ReviewCard";

const meta = {
  title: "Compositions/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 500 }}><Story /></div>],
  args: {
    author: "Yuna",
    date: "March 2024",
    rating: 5,
    content: "The place was perfect! Great location, very clean, and the host was incredibly responsive. Would definitely stay again.",
  },
} satisfies Meta<typeof ReviewCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ShortReview: Story = {
  args: { content: "Nice place to stay.", rating: 4 },
};
