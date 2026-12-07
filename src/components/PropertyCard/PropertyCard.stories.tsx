import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PropertyCard } from "./PropertyCard";

const meta = {
  title: "Compositions/PropertyCard",
  component: PropertyCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 320 }}><Story /></div>],
  args: {
    image: "#b0b0b0",
    location: "Groveland, California",
    detail: "Apr 17-22",
    rating: 4.91,
    price: "$289",
    onFavorite: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof PropertyCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByTestId("ds-propertycard");
    await expect(card).toBeVisible();
    const heartButton = within(canvasElement).getByLabelText("Add to wishlist");
    await expect(heartButton).toBeVisible();
    if (args.onFavorite) {
      await userEvent.click(heartButton);
      await expect(args.onFavorite).toHaveBeenCalled();
    }
  },
};

export const Favorited: Story = {
  args: { favorited: true },
  play: async ({ canvasElement }) => {
    const heartButton = within(canvasElement).getByLabelText("Remove from wishlist");
    await expect(heartButton).toBeVisible();
  },
};

export const HighRated: Story = {
  args: { rating: 4.98, location: "Seoul, South Korea", price: "$150" },
};
