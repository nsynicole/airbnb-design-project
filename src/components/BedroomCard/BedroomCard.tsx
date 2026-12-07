import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Card } from "../Card";
import { Text } from "../Text";
import "./BedroomCard.css";

export interface BedroomCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Bedroom image URL or placeholder color. */
  image: string;
  /** Bedroom name (e.g. "Bedroom 1"). */
  name: string;
  /** Bed type (e.g. "1 queen bed"). */
  bedType: string;
}

/**
 * A bedroom card showing an image, name, and bed type.
 */
export const BedroomCard = forwardRef<HTMLDivElement, BedroomCardProps>(function BedroomCard(
  { image, name, bedType, className, ...rest },
  ref,
) {
  const classes = ["ds-bedroomcard", className].filter(Boolean).join(" ");

  return (
    <Card ref={ref} className={classes} data-testid="ds-bedroomcard" {...rest}>
      <div className="ds-bedroomcard__image" style={{ backgroundColor: image.startsWith("#") ? image : undefined }}>
        {!image.startsWith("#") && <img src={image} alt={name} className="ds-bedroomcard__img" />}
      </div>
      <div className="ds-bedroomcard__info">
        <Text as="h3" variant="body">{name}</Text>
        <Text as="p" variant="body" tone="secondary">{bedType}</Text>
      </div>
    </Card>
  );
});
