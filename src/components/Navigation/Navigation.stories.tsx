import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Compositions/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    stayTabs: [
      { id: "hotels", label: "Hotels", content: null },
      { id: "motel", label: "Motel", content: null },
      { id: "guesthouse", label: "Guesthouse", content: null },
      { id: "resort", label: "Resort", content: null },
    ],
    onStayTabChange: fn(),
  },
} satisfies Meta<typeof Navigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  args: { variant: "home" },
  play: async ({ canvasElement, args }) => {
    const buttons = within(canvasElement).getAllByRole("button");
    if (args.onStayTabChange && buttons.length > 0) {
      buttons[0]?.click();
      await expect(args.onStayTabChange).toHaveBeenCalled();
    }
  },
};

export const Listing: Story = {
  args: { variant: "listing" },
};

export const WithoutTabs: Story = {
  args: { variant: "home", stayTabs: undefined },
};
