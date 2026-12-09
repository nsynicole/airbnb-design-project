import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { HighlightCard } from "@/components/HighlightCard";
import { BedroomCard } from "@/components/BedroomCard";
import { BookingCard } from "@/components/BookingCard";
import { RatingDisplay } from "@/components/RatingDisplay";
import { ReviewCard } from "@/components/ReviewCard";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/Button";
import "./ListingDetail.css";

const footerLinkGroups = [
  { title: "Support", links: [{ label: "Help Center", href: "#" }, { label: "Get help with a safety issue", href: "#" }, { label: "AirCover", href: "#" }, { label: "Travel insurance", href: "#" }, { label: "Anti-discrimination", href: "#" }, { label: "Disability support", href: "#" }, { label: "Cancellation options", href: "#" }, { label: "Report neighborhood concern", href: "#" }] },
  { title: "Hosting", links: [{ label: "Airbnb your home", href: "#" }, { label: "Airbnb your hotel", href: "#" }, { label: "Airbnb your experience", href: "#" }, { label: "Airbnb your service", href: "#" }, { label: "AirCover for Hosts", href: "#" }, { label: "Earnings Protection", href: "#" }, { label: "Hosting resources", href: "#" }, { label: "Community Center", href: "#" }, { label: "Hosting responsibly", href: "#" }, { label: "Airbnb-friendly apartments", href: "#" }, { label: "Join a free hosting class", href: "#" }, { label: "Find a co-host", href: "#" }, { label: "Refer a host", href: "#" }] },
  { title: "Airbnb", links: [{ label: "2026 Summer Release", href: "#" }, { label: "Newsroom", href: "#" }, { label: "Careers", href: "#" }, { label: "Investors", href: "#" }, { label: "Gift cards", href: "#" }, { label: "Airbnb.org emergency stays", href: "#" }] },
];

const ratingBreakdownItems = [
  { label: "Cleanliness", value: 4.8 },
  { label: "Accuracy", value: 4.8 },
  { label: "Communication", value: 4.8 },
  { label: "Location", value: 4.8 },
  { label: "Check-in", value: 4.8 },
  { label: "Value", value: 4.8 },
];

const reviewCards = [
  { author: "Hanna", date: "January 2023", rating: 5, content: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee." },
  { author: "Yuna", date: "March 2024", rating: 5, content: "The place was perfect! Great location, very clean, and the host was incredibly responsive." },
  { author: "Min-jun", date: "November 2023", rating: 5, content: "Beautiful home with amazing views. The kitchen was well-equipped and the beds were very comfortable." },
];

const highlightCards = [
  { iconImage: "/images/icon-top10.png", title: "Top 10% of homes", description: "This home is highly ranked based on ratings, reviews and reliability." },
  { iconImage: "/images/icon-beach.png", title: "Near Anmok Beach", description: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." },
  { iconImage: "/images/icon-kitchen.png", title: "Roomy home with a full kitchen", description: "A roomy private home with a full kitchen gives you the space to spread out." },
  { iconImage: "/images/icon-clean.png", title: "Guests praise the cleanliness", description: "Guests repeatedly praise the spotless rooms and the attention to detail." },
];

const allImages = [
  "/images/thumb-01.png",
  "/images/thumb-02.png",
  "/images/thumb-03.png",
  "/images/thumb-04.png",
  "/images/listing-main.png",
];

export default function ListingDetailPage() {
  const [saved, setSaved] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [checkIn, setCheckIn] = useState("2023-02-06");
  const [checkOut, setCheckOut] = useState("2023-02-11");
  const [guests, setGuests] = useState(1);

  // Get property data from URL params
  const [propertyData, setPropertyData] = useState({
    location: "Entire home in Gangneung-si, South Korea",
    image: "/images/listing-main.png",
    rating: 4.98,
    price: "$440",
    detail: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms",
  });

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("?")) {
      const params = new URLSearchParams(hash.split("?")[1]);
      setPropertyData({
        location: params.get("location") || propertyData.location,
        image: params.get("image") || propertyData.image,
        rating: parseFloat(params.get("rating") || "4.98"),
        price: params.get("price") || "$440",
        detail: params.get("detail") || propertyData.detail,
      });
      if (params.get("checkIn")) setCheckIn(params.get("checkIn")!);
      if (params.get("checkOut")) setCheckOut(params.get("checkOut")!);
      if (params.get("guests")) setGuests(parseInt(params.get("guests")!) || 1);
    }
  }, []);

  const handleReserve = () => {
    alert(`Reservation confirmed!\n\nProperty: ${propertyData.location}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\nTotal: $2,400`);
  };

  const incrementGuests = () => setGuests((g) => Math.min(g + 1, 16));
  const decrementGuests = () => setGuests((g) => Math.max(g - 1, 1));

  const openGallery = (index: number) => {
    setGalleryIndex(index);
    setGalleryOpen(true);
  };

  const closeGallery = () => setGalleryOpen(false);
  const nextImage = () => setGalleryIndex((i) => (i + 1) % allImages.length);
  const prevImage = () => setGalleryIndex((i) => (i - 1 + allImages.length) % allImages.length);

  const displayedReviews = showAllReviews ? reviewCards : reviewCards.slice(0, 2);

  return (
    <div className="ds-listing" style={{ width: 1440, margin: "0 auto", fontFamily: "var(--font-sans)" }}>
      <Navigation variant="listing" />

      <section className="ds-listing__hero">
        <div className="ds-listing__hero-bg" style={{ backgroundImage: `url(${propertyData.image})` }} />
        <div className="ds-listing__hero-overlay" />
        <div className="ds-listing__hero-content">
          <p className="ds-listing__hero-label">ROOM DETAILS</p>
          <h1 className="ds-listing__hero-title">Kalani's guesthouse TAHAA</h1>
          <p className="ds-listing__hero-capacity">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
        </div>
      </section>

      <div className="ds-listing__top-section">
        <div className="ds-listing__header">
          <div className="ds-listing__header-info">
            <h2 className="ds-listing__title">{propertyData.location}</h2>
            <p className="ds-listing__capacity">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
          </div>
          <div className="ds-listing__actions">
            <button className="ds-listing__action-btn"><Icon name="share" size="sm" /> Share</button>
            <button className="ds-listing__action-btn" onClick={() => setSaved(!saved)}>
              <Icon name={saved ? "heart-filled" : "heart"} size="sm" /> Save
            </button>
          </div>
        </div>

        <div className="ds-listing__gallery">
          <div className="ds-listing__thumbs">
            {allImages.slice(0, 4).map((img, i) => (
              <img key={i} src={img} alt="" className="ds-listing__thumb" onClick={() => openGallery(i)} style={{ cursor: "pointer" }} />
            ))}
          </div>
          <div className="ds-listing__main-photo" onClick={() => openGallery(4)} style={{ cursor: "pointer" }}>
            <img src={allImages[4]} alt="" className="ds-listing__main-img" />
            <button className="ds-listing__show-photos"><Icon name="search" size="sm" /> Show all photos</button>
          </div>
        </div>
      </div>

      <div className="ds-listing__main-layout">
        <div className="ds-listing__content">
          <section className="ds-listing__section">
            <h2 className="ds-listing__section-title">Overview</h2>
            <div className="ds-listing__overview-location">Gangneung-si, South Korea</div>
            <p className="ds-listing__overview-text">
              {showMore
                ? "This 70.18m² (755ft²) studio is on the top floor in central Gangneung. The studio is newly renovated with a brand new bed, AC, and a great view. The studio has a private balcony where you can enjoy the sunset. The studio is close to the beach, cafes, and restaurants. It's a great place to stay for couples or solo travelers."
                : "This 70.18m² (755ft²) studio is on the top floor in central Gangneung. The studio is newly renovated with a brand new bed, AC, and a great view."}
            </p>
            <p className="ds-listing__overview-text">
              {showMore && "The 2023 Summer Olympics opening ceremony will be held on a private beach."}
            </p>
            <Button variant="secondary" size="s" onClick={() => setShowMore(!showMore)}>
              {showMore ? "Show less" : "Show more"}
            </Button>
          </section>

          <section className="ds-listing__guest-fav">
            <div className="ds-listing__guest-fav-inner">
              <div className="ds-listing__guest-fav-badge">
                <img src="/images/laurel-left.png" alt="" className="ds-listing__guest-fav-laurel" />
                <div className="ds-listing__guest-fav-badge-text">
                  <span>Guest</span>
                  <span>favourite</span>
                </div>
                <img src="/images/laurel-right.png" alt="" className="ds-listing__guest-fav-laurel" />
              </div>
              <p className="ds-listing__guest-fav-desc">One of the most loved homes on Airbnb, according to guests.</p>
              <div className="ds-listing__guest-fav-rating">
                <span className="ds-listing__guest-fav-rating-value">{propertyData.rating.toFixed(2)}</span>
                <div className="ds-listing__guest-fav-stars">
                  <Icon name="star-filled" size="sm" />
                  <Icon name="star-filled" size="sm" />
                  <Icon name="star-filled" size="sm" />
                  <Icon name="star-filled" size="sm" />
                  <Icon name="star-filled" size="sm" />
                </div>
              </div>
              <div className="ds-listing__guest-fav-vdivider" />
              <div className="ds-listing__guest-fav-reviews">
                <span className="ds-listing__guest-fav-review-count">487</span>
                <span className="ds-listing__guest-fav-review-label">Reviews</span>
              </div>
            </div>
          </section>

          <div className="ds-listing__section-divider" />

          <section className="ds-listing__section">
            <h2 className="ds-listing__section-title">Why guests love this home</h2>
            <div className="ds-listing__highlights">
              {highlightCards.map((card) => (
                <HighlightCard key={card.title} iconImage={card.iconImage} title={card.title} description={card.description} />
              ))}
            </div>
            <div className="ds-listing__host">
              <img src="/images/highlight-host.png" alt="" className="ds-listing__host-avatar" />
              <div>
                <p className="ds-listing__host-name">Hosted by Jun-gu</p>
                <p className="ds-listing__host-info">Superhost · 6 years hosting</p>
              </div>
            </div>
          </section>

          <section className="ds-listing__section ds-listing__divider">
            <h2 className="ds-listing__section-title">Where you'll sleep</h2>
            <div className="ds-listing__bedrooms">
              <BedroomCard image="/images/bedroom-1.png" name="Bedroom 1" bedType="1 queen bed" />
              <BedroomCard image="/images/bedroom-2.png" name="Bedroom 2" bedType="1 queen bed" />
            </div>
          </section>

          <section className="ds-listing__section ds-listing__divider">
            <h2 className="ds-listing__section-title">Booking rules</h2>
            <div className="ds-listing__rules">
              <div className="ds-listing__rule">
                <p className="ds-listing__rule-label">Check-in</p>
                <p className="ds-listing__rule-value">15:00</p>
              </div>
              <div className="ds-listing__rule">
                <p className="ds-listing__rule-label">Check-out</p>
                <p className="ds-listing__rule-value">11:00</p>
              </div>
            </div>
            <p className="ds-listing__rule-note">Check-in: After 3:00 PM · Check-out: Before 11:00 AM · 2 nights minimum stay</p>
          </section>
        </div>

        <aside className="ds-listing__sidebar">
          <BookingCard
            originalPrice="$500"
            pricePerNight={propertyData.price}
            rating={propertyData.rating}
            reviewCount={487}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={`${guests} guest${guests !== 1 ? "s" : ""}`}
            nights={5}
            subtotal="2,500"
            discount="-$300"
            cleaningFee="$200"
            serviceFee="$0"
            total="$2,400"
            onReserve={handleReserve}
            onCheckInChange={setCheckIn}
            onCheckOutChange={setCheckOut}
            onGuestsChange={setGuests}
          />
        </aside>
      </div>

      <section className="ds-listing__review-section">
        <div className="ds-listing__review-inner">
          <h2 className="ds-listing__section-title">Room Review</h2>
          
          {/* Two-column layout: Left=Rating Summary, Right=Review Comments */}
          <div className="ds-listing__review-two-col">
            {/* LEFT COLUMN: Rating + Guest Favourite + Breakdown */}
            <div className="ds-listing__review-left">
              {/* Rating + Guest Favourite */}
              <div className="ds-listing__review-header">
                <div className="ds-listing__review-rating">
                  <span className="ds-listing__review-score">4.98</span>
                  <div className="ds-listing__review-stars">
                    <Icon name="star-filled" size="sm" />
                    <Icon name="star-filled" size="sm" />
                    <Icon name="star-filled" size="sm" />
                    <Icon name="star-filled" size="sm" />
                    <Icon name="star-filled" size="sm" />
                  </div>
                </div>
                <div className="ds-listing__review-guest-fav">
                  <div className="ds-listing__review-guest-fav-badge">
                    <img src="/images/laurel-left.png" alt="" className="ds-listing__review-guest-fav-laurel" />
                    <div className="ds-listing__review-guest-fav-text">
                      <span>Guest</span>
                      <span>favourite</span>
                    </div>
                    <img src="/images/laurel-right.png" alt="" className="ds-listing__review-guest-fav-laurel" />
                  </div>
                </div>
              </div>

              {/* Rating Breakdown */}
              <div className="ds-listing__breakdown">
                {ratingBreakdownItems.map((item) => (
                  <div key={item.label} className="ds-listing__breakdown-row">
                    <span className="ds-listing__breakdown-label">{item.label}</span>
                    <div className="ds-listing__breakdown-bar-bg">
                      <div className="ds-listing__breakdown-bar-fill" style={{ width: `${(item.value / 5) * 100}%` }} />
                    </div>
                    <span className="ds-listing__breakdown-value">{item.value.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Review Comments */}
            <div className="ds-listing__review-right">
              {displayedReviews.map((review) => (
                <ReviewCard key={review.author} {...review} />
              ))}
              {reviewCards.length > 2 && (
                <Button variant="secondary" size="s" onClick={() => setShowAllReviews(!showAllReviews)}>
                  {showAllReviews ? "Show less reviews" : "Show all reviews"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer linkGroups={footerLinkGroups} />

      {/* Image Gallery Modal */}
      {galleryOpen && (
        <div className="ds-gallery-modal" onClick={closeGallery}>
          <div className="ds-gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="ds-gallery-close" onClick={closeGallery}><Icon name="close" size="md" /></button>
            <button className="ds-gallery-nav ds-gallery-prev" onClick={prevImage}><Icon name="chevron-left" size="lg" /></button>
            <img src={allImages[galleryIndex]} alt="" className="ds-gallery-image" />
            <button className="ds-gallery-nav ds-gallery-next" onClick={nextImage}><Icon name="chevron-right" size="lg" /></button>
            <div className="ds-gallery-dots">
              {allImages.map((_, i) => (
                <span key={i} className={`ds-gallery-dot ${i === galleryIndex ? "active" : ""}`} onClick={() => setGalleryIndex(i)} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
