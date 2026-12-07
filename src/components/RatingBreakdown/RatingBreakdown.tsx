import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Text } from "../Text";
import { ProgressBar } from "../ProgressBar";
import "./RatingBreakdown.css";

export interface RatingBreakdownItem {
  label: string;
  value: number;
  max?: number;
}

export interface RatingBreakdownProps extends HTMLAttributes<HTMLDivElement> {
  /** List of rating categories with scores. */
  items: RatingBreakdownItem[];
  /** Maximum rating (default 5). */
  max?: number;
}

/**
 * A rating breakdown showing category scores as progress bars.
 * Used in the Reviews section.
 */
export const RatingBreakdown = forwardRef<HTMLDivElement, RatingBreakdownProps>(function RatingBreakdown(
  { items, max = 5, className, ...rest },
  ref,
) {
  const classes = ["ds-ratingbreakdown", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-ratingbreakdown" {...rest}>
      {items.map((item) => {
        const pct = max === 0 ? 0 : (item.value / max) * 100;
        return (
          <div key={item.label} className="ds-ratingbreakdown__row">
            <span className="ds-ratingbreakdown__label"><Text as="span" variant="body">{item.label}</Text></span>
            <div className="ds-ratingbreakdown__bar">
              <ProgressBar value={pct} max={100} size="sm" hideValue label={undefined} />
            </div>
            <span className="ds-ratingbreakdown__score"><Text as="span" variant="body">{item.value.toFixed(1)}</Text></span>
          </div>
        );
      })}
    </div>
  );
});
