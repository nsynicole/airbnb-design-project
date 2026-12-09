import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { CategoryItems } from "./CategoryItems";

const defaultItems = [
  { id: "all", label: "All", icon: "flame" },
  { id: "homes", label: "Homes", icon: "home" },
  { id: "hotels", label: "Hotels", icon: "hotel" },
  { id: "experiences", label: "Expreience", icon: "experience" },
  { id: "services", label: "Services", icon: "service" },
];

const meta = {
  title: "Compositions/CategoryItems",
  component: CategoryItems,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)" }}><Story /></div>],
  args: {
    items: defaultItems,
    value: "all",
    onValueChange: fn(),
  },
} satisfies Meta<typeof CategoryItems>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const el = within(canvasElement).getByTestId("ds-categoryitems");
    await expect(el).toBeVisible();
    const buttons = within(canvasElement).getAllByRole("button");
    if (args.onValueChange && buttons[1]) {
      buttons[1].click();
      await expect(args.onValueChange).toHaveBeenCalledWith("homes");
    }
  },
};

export const Selected: Story = {
  args: { value: "hotels" },
};

export const AllCategories: Story = {
  args: { value: "all" },
};
