import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Card } from "../Card";
import { Button } from "../Button";
import { Link } from "../Link";
import { Text } from "../Text";
import "./BookingCard.css";

export interface BookingCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Price per night (e.g. "$100"). */
  pricePerNight: string;
  /** Check-in date text (e.g. "1/15/2025"). */
  checkIn: string;
  /** Check-out date text (e.g. "1/20/2025"). */
  checkOut: string;
  /** Guest count text (e.g. "2 guests"). */
  guests: string;
  /** Total price before taxes (e.g. "$500"). */
  subtotal: string;
  /** Cleaning fee (e.g. "$50"). */
  cleaningFee?: string;
  /** Service fee (e.g. "$70"). */
  serviceFee?: string;
  /** Total price (e.g. "$620"). */
  total: string;
  /** Called when Reserve is clicked. */
  onReserve?: () => void;
  /** Called when Report listing is clicked. */
  onReport?: () => void;
}

/**
 * A booking/reservation card shown on the Listing Detail page.
 */
export const BookingCard = forwardRef<HTMLDivElement, BookingCardProps>(function BookingCard(
  { pricePerNight, checkIn, checkOut, guests, subtotal, cleaningFee, serviceFee, total, onReserve, onReport, className, ...rest },
  ref,
) {
  const classes = ["ds-bookingcard", className].filter(Boolean).join(" ");

  return (
    <Card ref={ref} className={classes} data-testid="ds-bookingcard" {...rest}>
      <div className="ds-bookingcard__price-header">
        <Text as="span" variant="title">
          <strong>{pricePerNight}</strong>
        </Text>
        <Text as="span" variant="body" tone="secondary">night</Text>
      </div>

      <div className="ds-bookingcard__dates">
        <div className="ds-bookingcard__date">
          <Text as="span" variant="body" tone="secondary">CHECK-IN</Text>
          <Text as="span" variant="body">{checkIn}</Text>
        </div>
        <div className="ds-bookingcard__date">
          <Text as="span" variant="body" tone="secondary">CHECKOUT</Text>
          <Text as="span" variant="body">{checkOut}</Text>
        </div>
        <div className="ds-bookingcard__date">
          <Text as="span" variant="body" tone="secondary">GUESTS</Text>
          <Text as="span" variant="body">{guests}</Text>
        </div>
      </div>

      <Button variant="primary" fullWidth onClick={onReserve}>Reserve</Button>

      <p className="ds-bookingcard__login">
        <Text as="span" variant="body" tone="secondary">You won't be charged yet</Text>
      </p>

      <div className="ds-bookingcard__breakdown">
        <div className="ds-bookingcard__breakdown-row">
          <span className="ds-bookingcard__breakdown-label"><Text as="span" variant="body">{pricePerNight} × 5 nights</Text></span>
          <Text as="span" variant="body">{subtotal}</Text>
        </div>
        {cleaningFee && (
          <div className="ds-bookingcard__breakdown-row">
            <span className="ds-bookingcard__breakdown-label"><Text as="span" variant="body">Cleaning fee</Text></span>
            <Text as="span" variant="body">{cleaningFee}</Text>
          </div>
        )}
        {serviceFee && (
          <div className="ds-bookingcard__breakdown-row">
            <span className="ds-bookingcard__breakdown-label"><Text as="span" variant="body">Service fee</Text></span>
            <Text as="span" variant="body">{serviceFee}</Text>
          </div>
        )}
      </div>

      <div className="ds-bookingcard__total">
        <Text as="span" variant="body"><strong>Total before taxes</strong></Text>
        <Text as="span" variant="body"><strong>{total}</strong></Text>
      </div>

      <div className="ds-bookingcard__report">
        <Link variant="inline" size="sm" href="#" onClick={(e) => { e.preventDefault(); onReport?.(); }}>
          Report listing
        </Link>
      </div>
    </Card>
  );
});
