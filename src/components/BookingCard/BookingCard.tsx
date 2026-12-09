import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Link } from "../Link";
import { Icon } from "../Icon";
import "./BookingCard.css";

export interface BookingCardProps extends HTMLAttributes<HTMLDivElement> {
  originalPrice?: string;
  pricePerNight: string;
  rating?: number;
  reviewCount?: number;
  checkIn: string;
  checkOut: string;
  guests: string;
  nights?: number;
  subtotal: string;
  discount?: string;
  cleaningFee?: string;
  serviceFee?: string;
  total: string;
  onReserve?: () => void;
  onReport?: () => void;
  onCheckInChange?: (value: string) => void;
  onCheckOutChange?: (value: string) => void;
  onGuestsChange?: (value: number) => void;
}

export const BookingCard = forwardRef<HTMLDivElement, BookingCardProps>(function BookingCard(
  {
    originalPrice,
    pricePerNight,
    rating,
    reviewCount,
    checkIn,
    checkOut,
    guests,
    nights = 5,
    subtotal,
    discount,
    cleaningFee,
    serviceFee,
    total,
    onReserve,
    onReport,
    onCheckInChange,
    onCheckOutChange,
    onGuestsChange,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-bookingcard", className].filter(Boolean).join(" ");
  const guestCount = parseInt(guests) || 1;

  const incrementGuests = () => onGuestsChange?.(Math.min(guestCount + 1, 16));
  const decrementGuests = () => onGuestsChange?.(Math.max(guestCount - 1, 1));

  return (
    <div ref={ref} className={classes} data-testid="ds-bookingcard" {...rest}>
      {/* Price Header */}
      <div className="ds-bookingcard__price-header">
        {originalPrice && (
          <div className="ds-bookingcard__original-price">
            <span className="ds-bookingcard__price-value">{originalPrice}</span>
            <div className="ds-bookingcard__strikethrough" />
          </div>
        )}
        <div className="ds-bookingcard__current-price">
          <span className="ds-bookingcard__price-value ds-bookingcard__price-value--current">{pricePerNight}</span>
          <span className="ds-bookingcard__price-night"> night</span>
        </div>
      </div>

      {/* Rating and Reviews */}
      {rating && reviewCount && (
        <div className="ds-bookingcard__rating">
          <div className="ds-bookingcard__stars">
            <Icon name="star-filled" size="sm" />
            <span>{rating.toFixed(2)}</span>
          </div>
          <span className="ds-bookingcard__rating-dot" />
          <span className="ds-bookingcard__reviews">{reviewCount} reviews</span>
        </div>
      )}

      {/* Date and Guest Selection */}
      <div className="ds-bookingcard__dates-container">
        <div className="ds-bookingcard__dates-row">
          <div className="ds-bookingcard__date-field">
            <span className="ds-bookingcard__date-label">CHECK-IN</span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => onCheckInChange?.(e.target.value)}
              className="ds-bookingcard__date-input"
            />
          </div>
          <div className="ds-bookingcard__date-field">
            <span className="ds-bookingcard__date-label">CHECKOUT</span>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => onCheckOutChange?.(e.target.value)}
              className="ds-bookingcard__date-input"
            />
          </div>
        </div>
        <div className="ds-bookingcard__guests-field">
          <span className="ds-bookingcard__date-label">GUESTS</span>
          <div className="ds-bookingcard__guests-selector">
            <button onClick={decrementGuests} className="ds-bookingcard__guest-btn">-</button>
            <span className="ds-bookingcard__guest-count">{guests}</span>
            <button onClick={incrementGuests} className="ds-bookingcard__guest-btn">+</button>
          </div>
        </div>
      </div>

      {/* Reserve Button */}
      <button className="ds-bookingcard__reserve-btn" onClick={onReserve}>
        Reserve
      </button>

      {/* Payment Information */}
      <p className="ds-bookingcard__login">You won't be charged yet</p>

      <div className="ds-bookingcard__breakdown">
        <div className="ds-bookingcard__breakdown-row">
          <span className="ds-bookingcard__breakdown-label">${subtotal} × {nights} nights</span>
          <span>${subtotal}</span>
        </div>
        {discount && (
          <div className="ds-bookingcard__breakdown-row">
            <span className="ds-bookingcard__breakdown-label">Long stay discount</span>
            <span className="ds-bookingcard__discount">{discount}</span>
          </div>
        )}
        {cleaningFee && (
          <div className="ds-bookingcard__breakdown-row">
            <span className="ds-bookingcard__breakdown-label">Cleaning fee</span>
            <span>{cleaningFee}</span>
          </div>
        )}
        {serviceFee && (
          <div className="ds-bookingcard__breakdown-row">
            <span className="ds-bookingcard__breakdown-label">Service fee</span>
            <span>{serviceFee}</span>
          </div>
        )}
      </div>

      <div className="ds-bookingcard__total">
        <span><strong>Total before taxes</strong></span>
        <span><strong>{total}</strong></span>
      </div>

      {/* Report Listing */}
      <div className="ds-bookingcard__report">
        <Link variant="inline" size="sm" href="#" onClick={(e) => { e.preventDefault(); onReport?.(); }}>
          Report listing
        </Link>
      </div>
    </div>
  );
});
