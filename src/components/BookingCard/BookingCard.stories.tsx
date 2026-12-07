import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { BookingCard } from "./BookingCard";

const meta = {
  title: "Compositions/BookingCard",
  component: BookingCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)", maxWidth: 380 }}><Story /></div>],
  args: {
    pricePerNight: "$100",
    checkIn: "1/15/2025",
    checkOut: "1/20/2025",
    guests: "2 guests",
    subtotal: "$500",
    cleaningFee: "$50",
    serviceFee: "$70",
    total: "$620",
    onReserve: fn(),
    onReport: fn(),
  },
} satisfies Meta<typeof BookingCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
