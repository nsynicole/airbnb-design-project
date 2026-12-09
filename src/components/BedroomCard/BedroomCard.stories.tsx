import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { BedroomCard } from "./BedroomCard";

const meta = {
  title: "Compositions/BedroomCard",
  component: BedroomCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 300 }}><Story /></div>],
  args: {
    image: "/images/bedroom-1.png",
    name: "Bedroom 1",
    bedType: "1 queen bed",
  },
} satisfies Meta<typeof BedroomCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-bedroomcard");
    await expect(card).toBeVisible();
  },
};

export const Bedroom2: Story = {
  args: { image: "/images/bedroom-2.png", name: "Bedroom 2", bedType: "1 queen bed" },
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-bedroomcard");
    await expect(card).toBeVisible();
  },
};
