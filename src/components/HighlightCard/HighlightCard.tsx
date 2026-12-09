import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Text } from "../Text";
import "./HighlightCard.css";

export interface HighlightCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Icon image URL (from Figma assets). */
  iconImage?: string;
  /** Icon name (fallback to Icon component). */
  icon?: string;
  /** Card title. */
  title: string;
  /** Card description text. */
  description: string;
}

/**
 * A highlight card showing an icon, title, and description.
 * Used in the "Why guests love this home" section.
 * Matches Figma design: #f7f7f7 background, 34x34px icon, 12px gap.
 */
export const HighlightCard = forwardRef<HTMLDivElement, HighlightCardProps>(function HighlightCard(
  { iconImage, icon, title, description, className, ...rest },
  ref,
) {
  const classes = ["ds-highlightcard", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-highlightcard" {...rest}>
      <div className="ds-highlightcard__icon">
        {iconImage ? (
          <img src={iconImage} alt="" className="ds-highlightcard__icon-img" />
        ) : icon ? (
          <div className="ds-highlightcard__icon-placeholder">{icon}</div>
        ) : null}
      </div>
      <div className="ds-highlightcard__content">
        <span className="ds-highlightcard__title"><Text as="h3" variant="body">{title}</Text></span>
        <Text as="p" variant="body" tone="secondary">{description}</Text>
      </div>
    </div>
  );
});
