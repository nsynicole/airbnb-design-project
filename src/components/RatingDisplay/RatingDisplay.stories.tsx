import { createRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RatingDisplay } from "./RatingDisplay";

const rootRef = createRef<HTMLDivElement>();

const meta = {
  title: "Compositions/RatingDisplay",
  component: RatingDisplay,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)" }}><Story /></div>],
  args: { value: 4.98, size: "md" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    showValue: { control: "boolean" },
  },
} satisfies Meta<typeof RatingDisplay>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <RatingDisplay {...args} ref={rootRef} />,
  play: async ({ canvasElement }) => {
    const el = within(canvasElement).getByTestId("ds-ratingdisplay");
    await expect(el).toBeVisible();
    await expect(rootRef.current).toBe(el);
  },
};

export const HighRating: Story = { args: { value: 4.98 } };
export const MediumRating: Story = { args: { value: 3.5 } };
export const LowRating: Story = { args: { value: 2.0 } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "calc(var(--spacing) * 4)" }}>
      <RatingDisplay value={4.98} size="sm" />
      <RatingDisplay value={4.98} size="md" />
      <RatingDisplay value={4.98} size="lg" />
    </div>
  ),
};

export const WithoutValue: Story = {
  args: { value: 4.98, showValue: false },
};
