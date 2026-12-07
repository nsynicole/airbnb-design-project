import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Card } from "../Card";
import { Text } from "../Text";
import { RatingDisplay } from "../RatingDisplay";
import "./ReviewCard.css";

export interface ReviewCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Reviewer name. */
  author: string;
  /** Review date (e.g. "March 2024"). */
  date: string;
  /** Rating value. */
  rating: number;
  /** Review content text. */
  content: string;
}

/**
 * A guest review card showing author, date, rating, and content.
 */
export const ReviewCard = forwardRef<HTMLDivElement, ReviewCardProps>(function ReviewCard(
  { author, date, rating, content, className, ...rest },
  ref,
) {
  const classes = ["ds-reviewcard", className].filter(Boolean).join(" ");

  return (
    <Card ref={ref} className={classes} data-testid="ds-reviewcard" {...rest}>
      <div className="ds-reviewcard__header">
        <Text as="span" variant="body"><strong>{author}</strong></Text>
        <Text as="span" variant="body" tone="secondary">{date}</Text>
      </div>
      <RatingDisplay value={rating} size="sm" showValue={false} />
      <Text as="p" variant="body">{content}</Text>
    </Card>
  );
});
