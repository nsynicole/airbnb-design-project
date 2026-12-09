import type { Meta, StoryObj } from "@storybook/react";

const PropertyHero = () => (
  <div style={{ position: "relative", width: 1440, height: 250, overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "url(/images/property-hero.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
    <div style={{ position: "absolute", inset: 0, background: "#222", opacity: 0.68 }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <p style={{ fontSize: 12, fontWeight: 590, color: "#fff", margin: "0 0 8px 0", letterSpacing: 1 }}>ROOM DETAILS</p>
      <h1 style={{ fontSize: 44, fontWeight: 590, color: "#fff", margin: "0 0 16px 0" }}>Kalani's guesthouse TAHAA</h1>
      <p style={{ fontSize: 14, color: "#fff", margin: 0 }}>4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
    </div>
  </div>
);

const meta = {
  title: "Page Sections/PropertyHero",
  component: PropertyHero,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PropertyHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
