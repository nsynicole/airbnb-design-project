import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { Footer } from "./Footer";

const meta = {
  title: "Compositions/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    linkGroups: [
      { title: "Support", links: [{ label: "Help Center", href: "#" }, { label: "AirCover", href: "#" }] },
      { title: "Hosting", links: [{ label: "Airbnb your home", href: "#" }] },
      { title: "Airbnb", links: [{ label: "Careers", href: "#" }] },
    ],
    onLanguageChange: fn(),
    onCurrencyChange: fn(),
  },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const el = within(canvasElement).getByTestId("ds-footer");
    await expect(el).toBeVisible();
    const buttons = within(canvasElement).getAllByRole("button");
    if (args.onLanguageChange && buttons[0]) {
      buttons[0].click();
      await expect(args.onLanguageChange).toHaveBeenCalled();
    }
    if (args.onCurrencyChange && buttons[1]) {
      buttons[1].click();
      await expect(args.onCurrencyChange).toHaveBeenCalled();
    }
  },
};
