import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon } from "../Icon";
import "./SearchBar.css";

export interface SearchBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Search query value. */
  searchQuery?: string;
  /** Called when search query changes. */
  onSearchQueryChange?: (value: string) => void;
  /** Check-in date value. */
  checkIn?: string;
  /** Called when check-in changes. */
  onCheckInChange?: (value: string) => void;
  /** Check-out date value. */
  checkOut?: string;
  /** Called when check-out changes. */
  onCheckOutChange?: (value: string) => void;
  /** Guest count. */
  guests?: number;
  /** Called when guests change. */
  onGuestsChange?: (value: number) => void;
  /** Called when search is submitted. */
  onSearch?: () => void;
}

/**
 * Airbnb-style search bar with 4 fields: Where, Check-in, Check-out, Who + Search button.
 * Used in the Hero section of the Homepage.
 */
export const SearchBar = forwardRef<HTMLDivElement, SearchBarProps>(function SearchBar(
  {
    searchQuery = "",
    onSearchQueryChange,
    checkIn = "",
    onCheckInChange,
    checkOut = "",
    onCheckOutChange,
    guests = 1,
    onGuestsChange,
    onSearch,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-searchbar", className].filter(Boolean).join(" ");

  const incrementGuests = () => onGuestsChange?.(Math.min((guests || 1) + 1, 16));
  const decrementGuests = () => onGuestsChange?.(Math.max((guests || 1) - 1, 1));

  return (
    <div ref={ref} className={classes} data-testid="ds-searchbar" role="search" {...rest}>
      {/* Where */}
      <div className="ds-searchbar__field">
        <span className="ds-searchbar__label">Where</span>
        <input
          type="text"
          placeholder="Search destinations"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange?.(e.target.value)}
          className="ds-searchbar__input"
        />
      </div>

      <div className="ds-searchbar__divider" />

      {/* Check-in */}
      <div className="ds-searchbar__field">
        <span className="ds-searchbar__label">Check-in</span>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => onCheckInChange?.(e.target.value)}
          lang="en"
          className="ds-searchbar__input"
        />
      </div>

      <div className="ds-searchbar__divider" />

      {/* Check-out */}
      <div className="ds-searchbar__field">
        <span className="ds-searchbar__label">Check-out</span>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => onCheckOutChange?.(e.target.value)}
          lang="en"
          className="ds-searchbar__input"
        />
      </div>

      <div className="ds-searchbar__divider" />

      {/* Who */}
      <div className="ds-searchbar__field">
        <span className="ds-searchbar__label">Who</span>
        <div className="ds-searchbar__guests">
          <button type="button" onClick={decrementGuests} className="ds-searchbar__guest-btn">-</button>
          <span className="ds-searchbar__guest-count">{guests} guest{guests !== 1 ? "s" : ""}</span>
          <button type="button" onClick={incrementGuests} className="ds-searchbar__guest-btn">+</button>
        </div>
      </div>

      {/* Search Button */}
      <button type="button" className="ds-searchbar__btn" onClick={onSearch} aria-label="Search">
        <Icon name="search" size="md" />
      </button>
    </div>
  );
});
