import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { GuestFavourite } from "./GuestFavourite";

const meta = {
  title: "Compositions/GuestFavourite",
  component: GuestFavourite,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 800 }}><Story /></div>],
  args: { rating: 4.98, reviewCount: 487 },
} satisfies Meta<typeof GuestFavourite>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-guestfavourite");
    await expect(card).toBeVisible();
  },
};
