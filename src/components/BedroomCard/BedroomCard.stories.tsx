import type { Meta, StoryObj } from "@storybook/react";
import { BedroomCard } from "./BedroomCard";

const meta = {
  title: "Compositions/BedroomCard",
  component: BedroomCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 300 }}><Story /></div>],
  args: {
    image: "#c8c8c8",
    name: "Bedroom 1",
    bedType: "1 queen bed",
  },
} satisfies Meta<typeof BedroomCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Bedroom2: Story = {
  args: { name: "Bedroom 2", bedType: "1 double bed" },
};
