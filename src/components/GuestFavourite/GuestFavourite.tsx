import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon } from "../Icon";
import "./GuestFavourite.css";

export interface GuestFavouriteProps extends HTMLAttributes<HTMLDivElement> {
  rating: number;
  reviewCount: number;
}

/**
 * Guest Favourite card — horizontal layout matching Figma design.
 * One row: Badge + Description + Rating + Divider + Reviews
 */
export const GuestFavourite = forwardRef<HTMLDivElement, GuestFavouriteProps>(function GuestFavourite(
  { rating, reviewCount, className, ...rest },
  ref,
) {
  const classes = ["ds-guestfavourite", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-guestfavourite" {...rest}>
      {/* Guest Favourite Badge */}
      <div className="ds-guestfavourite__badge">
        <img src="/images/laurel-left.png" alt="" className="ds-guestfavourite__laurel" />
        <div className="ds-guestfavourite__badge-text">
          <span>Guest</span>
          <span>favourite</span>
        </div>
        <img src="/images/laurel-right.png" alt="" className="ds-guestfavourite__laurel" />
      </div>

      {/* Description */}
      <p className="ds-guestfavourite__description">
        One of the most loved homes on Airbnb, according to guests.
      </p>

      {/* Rating */}
      <div className="ds-guestfavourite__rating">
        <span className="ds-guestfavourite__rating-value">{rating.toFixed(2)}</span>
        <div className="ds-guestfavourite__stars">
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
          <Icon name="star-filled" size="sm" />
        </div>
      </div>

      {/* Vertical Divider */}
      <div className="ds-guestfavourite__vdivider" />

      {/* Reviews */}
      <div className="ds-guestfavourite__reviews">
        <span className="ds-guestfavourite__review-count">{reviewCount}</span>
        <span className="ds-guestfavourite__review-label">Reviews</span>
      </div>
    </div>
  );
});
