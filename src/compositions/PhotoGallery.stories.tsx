import type { Meta, StoryObj } from "@storybook/react";

const PhotoGallery = () => (
  <div style={{ display: "flex", gap: 16, maxWidth: 1280, padding: 24 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 200, flexShrink: 0 }}>
      {["/images/thumb-01.png", "/images/thumb-02.png", "/images/thumb-03.png", "/images/thumb-04.png"].map((src, i) => (
        <img key={i} src={src} alt="" style={{ width: 200, height: 135, borderRadius: 12, objectFit: "cover", display: "block" }} />
      ))}
    </div>
    <div style={{ flex: 1, height: 560, borderRadius: 16, overflow: "hidden", position: "relative" }}>
      <img src="/images/listing-main.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      <button style={{ position: "absolute", bottom: 16, right: 16, background: "#f2f2f2", border: "none", borderRadius: 9, padding: "8px 16px", fontSize: 14, fontWeight: 590, color: "#222", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
        Show all photos
      </button>
    </div>
  </div>
);

const meta = {
  title: "Page Sections/PhotoGallery",
  component: PhotoGallery,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof PhotoGallery>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
