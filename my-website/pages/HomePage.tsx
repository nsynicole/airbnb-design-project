import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { PropertyCard } from "@/components/PropertyCard";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { SearchBar } from "@/components/SearchBar";
import { CategoryItems } from "@/components/CategoryItems";

const stayTabs = [
  { id: "hotels", label: "Hotels", content: null },
  { id: "motel", label: "Motel", content: null },
  { id: "guesthouse", label: "Guesthouse", content: null },
  { id: "resort", label: "Resort", content: null },
];

const categoryItems = [
  { id: "all", label: "All", icon: "flame" as const },
  { id: "homes", label: "Homes", icon: "home" as const },
  { id: "hotels", label: "Hotels", icon: "hotel" as const },
  { id: "experiences", label: "Experience", icon: "experience" as const },
  { id: "services", label: "Services", icon: "service" as const },
];

const allCards = [
  { id: "seoul-1", section: "seoul", image: "/images/seoul-1.png", location: "Jongno-gu, Seoul", detail: "Apr 18-23", rating: 4.96, price: "$168" },
  { id: "seoul-2", section: "seoul", image: "/images/seoul-2.png", location: "Mapo-gu, Seoul", detail: "May 3-7", rating: 4.88, price: "$124" },
  { id: "seoul-3", section: "seoul", image: "/images/seoul-3.png", location: "Yongsan-gu, Seoul", detail: "Apr 25-30", rating: 4.93, price: "$196" },
  { id: "seoul-4", section: "seoul", image: "/images/seoul-4.png", location: "Seongdong, Seoul", detail: "May 12-16", rating: 4.85, price: "$142" },
  { id: "hk-1", section: "hk", image: "/images/hk-1.png", location: "Sheung Wan, HK", detail: "Apr 20-24", rating: 4.89, price: "$152" },
  { id: "hk-2", section: "hk", image: "/images/hk-2.png", location: "Tsim Sha Tsui, HK", detail: "May 6-10", rating: 4.97, price: "$238" },
  { id: "hk-3", section: "hk", image: "/images/hk-3.png", location: "Lantau, Hong Kong", detail: "Apr 28-30", rating: 4.84, price: "$176" },
  { id: "hk-4", section: "hk", image: "/images/hk-4.png", location: "Wan Chai, HK", detail: "May 18-22", rating: 4.92, price: "$184" },
  { id: "jp-1", section: "jp", image: "/images/jp-1.png", location: "Kyoto, Japan", detail: "Apr 16-21", rating: 4.98, price: "$214" },
  { id: "jp-2", section: "jp", image: "/images/jp-2.png", location: "Shibuya, Tokyo", detail: "May 8-12", rating: 4.90, price: "$162" },
  { id: "jp-3", section: "jp", image: "/images/jp-3.png", location: "Hakone, Japan", detail: "Apr 23-27", rating: 4.95, price: "$286" },
  { id: "jp-4", section: "jp", image: "/images/jp-4.png", location: "Namba, Osaka", detail: "May 15-19", rating: 4.87, price: "$118" },
];

const inspirationTabs = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"];

const inspirationPlaces = [
  { place: "Washington", type: "Apartment rentals" },
  { place: "West Palm Beach", type: "Cottage rentals" },
  { place: "Savannah", type: "Villa rentals" },
  { place: "Manhattan", type: "Vacation rentals" },
  { place: "Kansas City", type: "Apartment rentals" },
  { place: "Destin", type: "House rentals" },
  { place: "Amsterdam", type: "Cabin rentals" },
  { place: "St. Petersburg", type: "Vacation rentals" },
  { place: "Las Vegas", type: "House rentals" },
  { place: "Cartagena", type: "Villa rentals" },
  { place: "Milan", type: "Condo rentals" },
  { place: "Pocono Mountains", type: "Monthly Rentals" },
  { place: "Sacramento", type: "Apartment rentals" },
  { place: "Jersey City", type: "House rentals" },
  { place: "Broken Bow", type: "Cottage rentals" },
  { place: "Osaka", type: "House rentals" },
  { place: "Sarasota", type: "House rentals" },
];

const footerLinkGroups = [
  { title: "Support", links: [{ label: "Help Center", href: "#" }, { label: "Get help with a safety issue", href: "#" }, { label: "AirCover", href: "#" }, { label: "Travel insurance", href: "#" }, { label: "Anti-discrimination", href: "#" }, { label: "Disability support", href: "#" }, { label: "Cancellation options", href: "#" }, { label: "Report neighborhood concern", href: "#" }] },
  { title: "Hosting", links: [{ label: "Airbnb your home", href: "#" }, { label: "Airbnb your hotel", href: "#" }, { label: "Airbnb your experience", href: "#" }, { label: "Airbnb your service", href: "#" }, { label: "AirCover for Hosts", href: "#" }, { label: "Earnings Protection", href: "#" }, { label: "Hosting resources", href: "#" }, { label: "Community Center", href: "#" }, { label: "Hosting responsibly", href: "#" }, { label: "Airbnb-friendly apartments", href: "#" }, { label: "Join a free hosting class", href: "#" }, { label: "Find a co-host", href: "#" }, { label: "Refer a host", href: "#" }] },
  { title: "Airbnb", links: [{ label: "2026 Summer Release", href: "#" }, { label: "Newsroom", href: "#" }, { label: "Careers", href: "#" }, { label: "Investors", href: "#" }, { label: "Gift cards", href: "#" }, { label: "Airbnb.org emergency stays", href: "#" }] },
];

const sectionLabels: Record<string, string> = { seoul: "Stay in Seoul", hk: "Stay in Hong Kong", jp: "Stay in Japan" };

export default function HomePage() {
  const [activeStayTab, setActiveStayTab] = useState("hotels");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeInspTab, setActiveInspTab] = useState("Popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [favorited, setFavorited] = useState<Record<string, boolean>>({});
  const [removed, setRemoved] = useState<Set<string>>(new Set());

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCards.filter((c) => !removed.has(c.id) && (!q || c.location.toLowerCase().includes(q)));
  }, [searchQuery, removed]);

  const groupedCards = useMemo(() => {
    const groups: Record<string, typeof allCards> = { seoul: [], hk: [], jp: [] };
    filteredCards.forEach((c) => groups[c.section]?.push(c));
    return groups;
  }, [filteredCards]);

  const toggleFavorite = (id: string) => setFavorited((prev) => ({ ...prev, [id]: !prev[id] }));
  const removeCard = (id: string) => setRemoved((prev) => new Set(prev).add(id));

  const handleCardClick = (card: typeof allCards[0]) => {
    const params = new URLSearchParams({
      id: card.id,
      location: card.location,
      image: card.image,
      rating: card.rating.toString(),
      price: card.price,
      detail: card.detail,
      checkIn: checkIn || "2023-02-06",
      checkOut: checkOut || "2023-02-11",
      guests: guests.toString(),
    });
    window.location.hash = "#/listing?" + params.toString();
  };

  const incrementGuests = () => setGuests((g) => Math.min(g + 1, 16));
  const decrementGuests = () => setGuests((g) => Math.max(g - 1, 1));

  return (
    <div style={{ width: 1440, margin: "0 auto", fontFamily: "var(--font-sans)", position: "relative" }}>
      <Navigation stayTabs={stayTabs} onStayTabChange={setActiveStayTab} />

      <section style={{ position: "relative" }}>
        <div style={{ width: 1280, height: 620, position: "relative", overflow: "hidden", borderRadius: 16, margin: "0 auto", backgroundImage: "url(/images/hero-bg.png)", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
        </div>
        <div style={{ position: "absolute", top: 144, left: "50%", transform: "translateX(-50%)", width: 1120, display: "flex", flexDirection: "column", alignItems: "center", gap: 57 }}>
          <h1 style={{ color: "#fff", fontSize: 64, fontWeight: 590, textAlign: "center", letterSpacing: -1.8, lineHeight: "76px", margin: 0, width: "100%" }}>Start Your Trip with Airbnb</h1>
          <div style={{ display: "flex", alignItems: "center", width: 1120, height: 80, background: "#fff", border: "1px solid #d3d3d3", borderRadius: 500, padding: "0 6px" }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, padding: "14px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 590, color: "#222" }}>Where</span>
              <input type="text" placeholder="Search destinations" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ border: "none", outline: "none", fontSize: 14, color: "#717171", background: "transparent", padding: 0, width: "100%", fontFamily: "inherit" }} />
            </div>
            <div style={{ width: 1, height: 25, background: "#d3d3d3" }} />
            <div lang="en" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, padding: "14px 24px" }}><span style={{ fontSize: 12, fontWeight: 590, color: "#222" }}>Check-in</span><input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} lang="en" style={{ border: "none", outline: "none", fontSize: 14, color: checkIn ? "#222" : "#717171", background: "transparent", padding: 0, width: "100%", fontFamily: "inherit", cursor: "pointer" }} /></div>
            <div style={{ width: 1, height: 25, background: "#d3d3d3" }} />
            <div lang="en" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, padding: "14px 24px" }}><span style={{ fontSize: 12, fontWeight: 590, color: "#222" }}>Check-out</span><input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} lang="en" style={{ border: "none", outline: "none", fontSize: 14, color: checkOut ? "#222" : "#717171", background: "transparent", padding: 0, width: "100%", fontFamily: "inherit", cursor: "pointer" }} /></div>
            <div style={{ width: 1, height: 25, background: "#d3d3d3" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, padding: "14px 24px" }}><span style={{ fontSize: 12, fontWeight: 590, color: "#222" }}>Who</span><div style={{ display: "flex", alignItems: "center", gap: 8 }}><button onClick={decrementGuests} style={{ background: "none", border: "1px solid #ddd", borderRadius: 4, width: 24, height: 24, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>-</button><span style={{ fontSize: 14, color: "#717171", minWidth: 20, textAlign: "center" }}>{guests} guest{guests !== 1 ? "s" : ""}</span><button onClick={incrementGuests} style={{ background: "none", border: "1px solid #ddd", borderRadius: 4, width: 24, height: 24, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>+</button></div></div>
            <button style={{ width: 48, height: 48, background: "#FF385C", borderRadius: "50%", border: "none", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: 8, cursor: "pointer", flexShrink: 0 }}><Icon name="search" size="md" /></button>
          </div>
        </div>
      </section>

      <section style={{ position: "relative", marginTop: -67 }}>
        <div style={{ marginLeft: 160, width: 1120, height: 144, background: "#fff", borderRadius: 16, boxShadow: "0px 4px 18px rgba(0,0,0,0.17)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {categoryItems.map((item) => {
              const isSelected = item.id === activeCategory;
              return (
                <button key={item.id} onClick={() => setActiveCategory(item.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0, width: 172.8 }}>
                  <div style={{ width: 62, height: 62, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", padding: 6, background: "#fff", border: isSelected ? "1.5px solid #c72d65" : "1.5px solid transparent" }}>
                    <div style={{ width: 48, height: 48, borderRadius: 6, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}><img src={`/images/cat-${item.id}.png`} alt="" style={{ width: 48, height: 48 }} /></div>
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 590, color: "#222" }}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 80px", marginTop: 143 }}>
        {(["seoul", "hk", "jp"] as const).map((section, si) => {
          const cards = groupedCards[section];
          if (!cards || (cards.length === 0 && searchQuery.trim())) return null;
          return (
            <div key={section} style={{ marginBottom: si < 2 ? 48 : 0 }}>
              <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 20px 0" }}>{sectionLabels[section]}</h2>
              {(!cards || cards.length === 0) ? (
                <p style={{ fontSize: 16, color: "#717171" }}>No stays found.</p>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 302px)", gap: 24 }}>
                  {(cards || []).map((card) => (
                    <div key={card.id} style={{ position: "relative", cursor: "pointer" }} onClick={() => handleCardClick(card)}>
                      <PropertyCard image={card.image} location={card.location} detail={card.detail} rating={card.rating} price={card.price} favorited={favorited[card.id]} onFavorite={(e?: React.MouseEvent) => { e?.stopPropagation(); toggleFavorite(card.id); }} onRemove={(e?: React.MouseEvent) => { e?.stopPropagation(); removeCard(card.id); }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section style={{ padding: "48px 80px", marginTop: 72, borderTop: "1px solid var(--color-border)" }}>
        <h2 style={{ fontSize: 22, fontWeight: 590, color: "#222", margin: "0 0 32px 0" }}>Inspiration for future getaways</h2>
        <div style={{ display: "flex", gap: 24, marginBottom: 32, flexWrap: "wrap" }}>
          {inspirationTabs.map((tab) => (
            <button key={tab} onClick={() => setActiveInspTab(tab)} style={{ background: "none", border: "none", borderBottom: activeInspTab === tab ? "2px solid #222" : "2px solid transparent", paddingBottom: 8, fontSize: 14, fontWeight: activeInspTab === tab ? 590 : 400, color: "#222", cursor: "pointer", fontFamily: "inherit" }}>{tab}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
          {inspirationPlaces.map((item) => (
            <a key={item.place} href="#" style={{ textDecoration: "none", color: "#222" }}><div style={{ fontSize: 14, fontWeight: 590 }}>{item.place}</div><div style={{ fontSize: 14, color: "#5E5E5E" }}>{item.type}</div></a>
          ))}
          <div><button style={{ background: "none", border: "none", fontSize: 14, fontWeight: 590, color: "#222", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>Show more ▾</button></div>
        </div>
      </section>

      <Footer linkGroups={footerLinkGroups} />
    </div>
  );
}
