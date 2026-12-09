import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { BookingCard } from "./BookingCard";

const meta = {
  title: "Compositions/BookingCard",
  component: BookingCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 400 }}><Story /></div>],
  args: {
    originalPrice: "$500",
    pricePerNight: "$440",
    rating: 4.98,
    reviewCount: 487,
    checkIn: "2023-02-06",
    checkOut: "2023-02-11",
    guests: "1 guest",
    nights: 5,
    subtotal: "2,500",
    discount: "-$300",
    cleaningFee: "$200",
    serviceFee: "$0",
    total: "$2,400",
    onReserve: fn(),
    onReport: fn(),
  },
} satisfies Meta<typeof BookingCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByTestId("ds-bookingcard");
    await expect(card).toBeVisible();
    const reserveBtn = within(canvasElement).getByRole("button", { name: /reserve/i });
    await expect(reserveBtn).toBeVisible();
    if (args.onReserve) {
      reserveBtn.click();
      await expect(args.onReserve).toHaveBeenCalled();
    }
  },
};
