import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { AccountMenu } from "./AccountMenu";

const meta = {
  title: "Compositions/AccountMenu",
  component: AccountMenu,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ padding: "calc(var(--spacing) * 4)" }}><Story /></div>],
} satisfies Meta<typeof AccountMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const el = within(canvasElement).getByTestId("ds-accountmenu");
    await expect(el).toBeVisible();
  },
};
