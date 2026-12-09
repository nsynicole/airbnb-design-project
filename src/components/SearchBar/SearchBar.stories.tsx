import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "Compositions/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", background: "var(--color-bg)" }}><Story /></div>],
  args: {
    searchQuery: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    onSearchQueryChange: fn(),
    onCheckInChange: fn(),
    onCheckOutChange: fn(),
    onGuestsChange: fn(),
    onSearch: fn(),
  },
} satisfies Meta<typeof SearchBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const el = within(canvasElement).getByTestId("ds-searchbar");
    await expect(el).toBeVisible();
    const btn = within(canvasElement).getByRole("button", { name: /search/i });
    if (args.onSearch) {
      btn.click();
      await expect(args.onSearch).toHaveBeenCalled();
    }
  },
};

export const WithQuery: Story = {
  args: { searchQuery: "Seoul" },
};

export const WithDates: Story = {
  args: { checkIn: "2023-04-18", checkOut: "2023-04-23" },
};

export const WithGuests: Story = {
  args: { guests: 3 },
};
