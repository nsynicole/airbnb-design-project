import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon } from "@/components/Icon";
import "./PropertyCard.css";

export interface PropertyCardProps extends HTMLAttributes<HTMLDivElement> {
  image: string;
  location: string;
  detail?: string;
  rating: number;
  price: string;
  onFavorite?: (e?: React.MouseEvent) => void;
  favorited?: boolean;
  onRemove?: (e?: React.MouseEvent) => void;
}

export const PropertyCard = forwardRef<HTMLDivElement, PropertyCardProps>(function PropertyCard(
  { image, location, detail, rating, price, onFavorite, favorited, onRemove, className, style, ...rest },
  ref,
) {
  const classes = ["ds-propertycard", className].filter(Boolean).join(" ");
  const isUrl = image.startsWith("/");
  const bgColor = image.startsWith("#") ? image : undefined;

  return (
    <div ref={ref} className={classes} data-testid="ds-propertycard" style={style} {...rest}>
      <div
        className="ds-propertycard__image"
        style={{
          backgroundColor: isUrl ? "transparent" : (bgColor ?? "var(--color-neutral-06)"),
          backgroundImage: isUrl ? `url(${image})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {onRemove && (
          <button className="ds-propertycard__close" onClick={onRemove} aria-label="Remove card">
            <Icon name="close" size="sm" />
          </button>
        )}
        <button className="ds-propertycard__heart" onClick={onFavorite} aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}>
          <Icon name={favorited ? "heart-filled" : "heart"} size="sm" />
        </button>
        <div className="ds-propertycard__dots" aria-hidden>
          <span className="ds-propertycard__dot ds-propertycard__dot--active" />
          <span className="ds-propertycard__dot" />
          <span className="ds-propertycard__dot" />
          <span className="ds-propertycard__dot" />
          <span className="ds-propertycard__dot" />
        </div>
      </div>

      <div className="ds-propertycard__info">
        {/* Row 1: Location (left) + Rating (right) */}
        <div className="ds-propertycard__row">
          <span className="ds-propertycard__location">{location}</span>
          <div className="ds-propertycard__rating">
            <Icon name="star-filled" size="sm" />
            <span className="ds-propertycard__rating-value">{rating.toFixed(2)}</span>
          </div>
        </div>
        {/* Row 2: Price+/night (left group) + Date (right) */}
        <div className="ds-propertycard__row ds-propertycard__row--price">
          <div className="ds-propertycard__price-group">
            <span className="ds-propertycard__price">{price}</span>
            <span className="ds-propertycard__price-night"> night</span>
          </div>
          <span className="ds-propertycard__date">{detail ?? ""}</span>
        </div>
      </div>
    </div>
  );
});
