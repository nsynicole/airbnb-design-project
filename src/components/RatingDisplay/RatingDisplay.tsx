import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon } from "../Icon";
import { Text } from "../Text";
import "./RatingDisplay.css";

export type RatingDisplaySize = "sm" | "md" | "lg";

export interface RatingDisplayProps extends HTMLAttributes<HTMLDivElement> {
  /** Numeric rating value (e.g. 4.98). */
  value: number;
  /** Maximum rating (default 5). */
  max?: number;
  /** Figma: Size */
  size?: RatingDisplaySize;
  /** Whether to show the numeric value. */
  showValue?: boolean;
  /** Accessible label for the rating. */
  label?: string;
}

/**
 * A rating display showing a numeric value alongside star icons.
 * Used in Property Cards and Review sections.
 */
export const RatingDisplay = forwardRef<HTMLDivElement, RatingDisplayProps>(function RatingDisplay(
  { value, max = 5, size = "md", showValue = true, label, className, ...rest },
  ref,
) {
  const fullStars = Math.floor(value);
  const hasHalf = value - fullStars >= 0.25;
  const classes = ["ds-ratingdisplay", `ds-ratingdisplay--${size}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-ratingdisplay" role={label ? "img" : undefined} aria-label={label} {...rest}>
      {showValue && (
        <span className="ds-ratingdisplay__value">
          <Text as="span" variant={size === "lg" ? "title" : "body"}>
            {value.toFixed(max === 5 ? 2 : 1)}
          </Text>
        </span>
      )}
      <div className="ds-ratingdisplay__stars" aria-hidden>
        {Array.from({ length: max }, (_, i) => {
          const filled = i < fullStars;
          const half = !filled && i === fullStars && hasHalf;
          return (
            <span key={i} className={`ds-ratingdisplay__star ${filled ? "ds-ratingdisplay__star--full" : half ? "ds-ratingdisplay__star--half" : ""}`}>
              <Icon name={filled ? "star-filled" : "star"} size={size === "lg" ? "md" : "sm"} />
            </span>
          );
        })}
      </div>
    </div>
  );
});
