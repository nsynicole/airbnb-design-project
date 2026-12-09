import type { Meta, StoryObj } from "@storybook/react";

const HeroSection = () => (
  <div style={{ position: "relative", width: 1440, height: 640, overflow: "hidden", borderRadius: 16 }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "url(/images/hero-bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
    <div style={{ position: "absolute", top: 144, left: "50%", transform: "translateX(-50%)", width: 1120, display: "flex", flexDirection: "column", alignItems: "center", gap: 57 }}>
      <h1 style={{ color: "#fff", fontSize: 64, fontWeight: 590, textAlign: "center", letterSpacing: -1.8, lineHeight: "76px", margin: 0, width: "100%" }}>Start Your Trip with Airbnb</h1>
    </div>
  </div>
);

const meta = {
  title: "Page Sections/HeroSection",
  component: HeroSection,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof HeroSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
