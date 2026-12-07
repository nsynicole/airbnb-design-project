import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { HighlightCard } from "@/components/HighlightCard";
import { BedroomCard } from "@/components/BedroomCard";
import { BookingCard } from "@/components/BookingCard";
import { RatingDisplay } from "@/components/RatingDisplay";
import { RatingBreakdown } from "@/components/RatingBreakdown";
import { ReviewCard } from "@/components/ReviewCard";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";

const footerLinkGroups = [
  { title: "Support", links: [{ label: "Help Center", href: "#" }, { label: "AirCover", href: "#" }] },
  { title: "Hosting", links: [{ label: "Airbnb your home", href: "#" }] },
  { title: "Airbnb", links: [{ label: "Careers", href: "#" }] },
];

const ratingBreakdownItems = [
  { label: "Cleanliness", value: 4.9 },
  { label: "Accuracy", value: 4.8 },
  { label: "Communication", value: 5.0 },
  { label: "Location", value: 4.7 },
  { label: "Check-in", value: 4.9 },
  { label: "Value", value: 4.6 },
];

export default function ListingDetailPage() {
  const [saved, setSaved] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const handleReserve = () => alert("Reservation demo");

  return (
    <div style={{ width: 1440, margin: "0 auto", fontFamily: "var(--font-sans)" }}>
      {/* Navigation: 1440x81 */}
      <Navigation />

      {/* Property Hero: 1440x250, image + overlay + text */}
      <section style={{ position: "relative", width: 1440, height: 250, overflow: "hidden" }}>
        <img src="/images/property-hero.png" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "#222", opacity: 0.68 }} />
        <p style={{ position: "absolute", left: 663, top: 67, fontSize: 12, fontWeight: 590, color: "#fff", margin: 0 }}>ROOM DETAILS</p>
        <h1 style={{ position: "absolute", left: 451, top: 99, fontSize: 44, fontWeight: 590, color: "#fff", margin: 0 }}>Kalani's guesthouse TAHAA</h1>
        <p style={{ position: "absolute", left: 569, top: 172, fontSize: 14, color: "#fff", margin: 0 }}>4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
      </section>

      {/* Main Content: 1280 wide, 80px margins */}
      <div style={{ display: "flex", gap: 48, padding: "48px 80px 0 80px", maxWidth: 1280, margin: "0 auto" }}>
        {/* Left Column: 800px */}
        <div style={{ width: 800, flexShrink: 0 }}>
          {/* Property Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 590, margin: 0, color: "#222" }}>Entire home in Gangneung-si, South Korea</h2>
              <p style={{ fontSize: 16, color: "#222", margin: "8px 0 0 0" }}>4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <button style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 590, color: "#222" }}><Icon name="share" size="sm" /> Share</button>
              <button onClick={() => setSaved(!saved)} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 590, color: "#222" }}><Icon name={saved ? "heart-filled" : "heart"} size="sm" /> Save</button>
            </div>
          </div>

          {/* Photo Gallery: thumbnails 184x125 + main 1080x536 */}
          <div style={{ display: "flex", gap: 16, marginBottom: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 184 }}>
              <img src="/images/thumb-01.png" alt="" style={{ width: 184, height: 125, borderRadius: 12, objectFit: "cover" }} />
              <img src="/images/thumb-02.png" alt="" style={{ width: 184, height: 125, borderRadius: 12, objectFit: "cover" }} />
              <img src="/images/thumb-03.png" alt="" style={{ width: 184, height: 125, borderRadius: 12, objectFit: "cover" }} />
              <img src="/images/thumb-04.png" alt="" style={{ width: 184, height: 125, borderRadius: 12, objectFit: "cover" }} />
            </div>
            <div style={{ width: 1080, height: 536, borderRadius: 16, position: "relative", overflow: "hidden" }}>
              <img src="/images/listing-main.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <button style={{ position: "absolute", bottom: 16, right: 16, background: "#f2f2f2", border: "none", borderRadius: 9, padding: "8px 16px", fontSize: 14, fontWeight: 590, cursor: "pointer", color: "#222", display: "flex", alignItems: "center", gap: 4 }}><Icon name="search" size="sm" /> Show all photos</button>
            </div>
          </div>

          {/* Overview */}
          <section style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 16px 0" }}>Overview</h2>
            <p style={{ fontSize: 16, color: "#222", lineHeight: 1.6 }}>{showMore ? "Gangneung-si, South Korea · 4 guests · 2 bedrooms · 2 beds · 2 bathrooms. This property features a full kitchen, comfortable bedrooms, and is located near Anmok Beach." : "Gangneung-si, South Korea · 4 guests · 2 bedrooms · 2 beds · 2 bathrooms."}</p>
            <button onClick={() => setShowMore(!showMore)} style={{ background: "none", border: "none", color: "#222", fontSize: 16, fontWeight: 590, cursor: "pointer", padding: 0, marginTop: 8 }}>{showMore ? "Show less" : "Show more"}</button>
          </section>

          {/* Guest Favourite */}
          <section style={{ marginBottom: 48, padding: 24, border: "1px solid #ddd", borderRadius: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Icon name="medal" size="lg" />
              <div><p style={{ fontSize: 14, color: "#717171", margin: 0 }}>Guest favourite</p><p style={{ fontSize: 16, color: "#222", margin: 0 }}>One of the most loved homes on Airbnb.</p></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16 }}>
              <RatingDisplay value={4.98} size="lg" />
              <span style={{ fontSize: 16, color: "#717171" }}>487 Reviews</span>
            </div>
          </section>

          {/* Highlights: 2x2 grid */}
          <section style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 24px 0" }}>Why guests love this home</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <HighlightCard icon="medal" title="Top 10% of homes" description="Highly ranked based on ratings." />
              <HighlightCard icon="beach" title="Near Anmok Beach" description="8-min walk away." />
              <HighlightCard icon="kitchen" title="Full kitchen" description="Roomy private home." />
              <HighlightCard icon="sparkle" title="Cleanliness" description="Guests praise the spotless rooms." />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 24 }}>
              <Icon name="user" size="lg" />
              <div><p style={{ fontSize: 16, fontWeight: 590, color: "#222", margin: 0 }}>Hosted by Jun-gu</p><p style={{ fontSize: 16, color: "#717171", margin: 0 }}>Superhost · 6 years hosting</p></div>
            </div>
          </section>

          {/* Bedrooms */}
          <section style={{ marginBottom: 48, borderTop: "1px solid #ddd", paddingTop: 48 }}>
            <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 24px 0" }}>Where you'll sleep</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <BedroomCard image="/images/bedroom-1.png" name="Bedroom 1" bedType="1 queen bed" />
              <BedroomCard image="/images/bedroom-2.png" name="Bedroom 2" bedType="1 queen bed" />
            </div>
          </section>

          {/* Booking Rules */}
          <section style={{ marginBottom: 48, borderTop: "1px solid #ddd", paddingTop: 48 }}>
            <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 24px 0" }}>Booking rules</h2>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ width: 392 }}><p style={{ fontSize: 14, color: "#717171", margin: 0 }}>Check-in</p><p style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "8px 0 0 0" }}>15:00</p></div>
              <div style={{ width: 392 }}><p style={{ fontSize: 14, color: "#717171", margin: 0 }}>Check-out</p><p style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "8px 0 0 0" }}>11:00</p></div>
            </div>
          </section>

          {/* Reviews */}
          <section style={{ borderTop: "1px solid #ddd", paddingTop: 48, marginBottom: 48 }}>
            <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 24px 0" }}>Reviews</h2>
            <div style={{ display: "flex", gap: 48 }}>
              <div style={{ width: 300 }}><RatingDisplay value={4.98} size="lg" /><RatingBreakdown items={ratingBreakdownItems} /></div>
              <div style={{ flex: 1 }}><ReviewCard author="Yuna" date="March 2024" rating={5} content="The place was perfect!" /></div>
            </div>
          </section>
        </div>

        {/* Right Column: Booking Card 421px */}
        <div style={{ width: 421, flexShrink: 0 }}>
          <BookingCard pricePerNight="$100" checkIn="1/15/2025" checkOut="1/20/2025" guests="2 guests" subtotal="$500" cleaningFee="$50" serviceFee="$70" total="$620" onReserve={handleReserve} />
        </div>
      </div>

      <Footer linkGroups={footerLinkGroups} />
    </div>
  );
}
