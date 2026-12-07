import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";

const meta = {
  title: "Compositions/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    linkGroups: [
      {
        title: "Support",
        links: [
          { label: "Help Center", href: "#" },
          { label: "Get help with a safety issue", href: "#" },
          { label: "AirCover", href: "#" },
          { label: "Travel insurance", href: "#" },
          { label: "Anti-discrimination", href: "#" },
          { label: "Disability support", href: "#" },
          { label: "Cancellation options", href: "#" },
          { label: "Report neighborhood concern", href: "#" },
        ],
      },
      {
        title: "Hosting",
        links: [
          { label: "Airbnb your home", href: "#" },
          { label: "AirCover for Hosts", href: "#" },
          { label: "Hosting resources", href: "#" },
          { label: "Community Center", href: "#" },
          { label: "Hosting responsibly", href: "#" },
        ],
      },
      {
        title: "Airbnb",
        links: [
          { label: "2026 Summer Release", href: "#" },
          { label: "Newsroom", href: "#" },
          { label: "Careers", href: "#" },
          { label: "Investors", href: "#" },
          { label: "Gift cards", href: "#" },
        ],
      },
    ],
    socialIcons: [
      { name: "redirect", href: "#", label: "Facebook" },
      { name: "redirect", href: "#", label: "Twitter" },
      { name: "redirect", href: "#", label: "Instagram" },
    ],
  },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
