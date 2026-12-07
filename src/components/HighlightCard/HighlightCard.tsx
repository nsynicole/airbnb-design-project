import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon, type IconName } from "../Icon";
import { Text } from "../Text";
import "./HighlightCard.css";

export interface HighlightCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Icon name from the Icon component. */
  icon: IconName;
  /** Card title. */
  title: string;
  /** Card description text. */
  description: string;
}

/**
 * A highlight card showing an icon, title, and description.
 * Used in the "Why guests love this home" section.
 */
export const HighlightCard = forwardRef<HTMLDivElement, HighlightCardProps>(function HighlightCard(
  { icon, title, description, className, ...rest },
  ref,
) {
  const classes = ["ds-highlightcard", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-highlightcard" {...rest}>
      <div className="ds-highlightcard__icon">
        <Icon name={icon} size="lg" />
      </div>
      <div className="ds-highlightcard__content">
        <span className="ds-highlightcard__title"><Text as="h3" variant="body">{title}</Text></span>
        <Text as="p" variant="body" tone="secondary">{description}</Text>
      </div>
    </div>
  );
});
