import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./CategoryItems.css";

export interface CategoryItem {
  id: string;
  label: string;
  icon: string;
}

export interface CategoryItemsProps extends HTMLAttributes<HTMLDivElement> {
  /** Category items to display. */
  items: CategoryItem[];
  /** Currently selected category ID. */
  value?: string;
  /** Called when a category is selected. */
  onValueChange?: (id: string) => void;
}

/**
 * Category navigation bar with icon tabs.
 * Used in the Homepage below the Hero section.
 * Features a floating white card with shadow and selected state border.
 */
export const CategoryItems = forwardRef<HTMLDivElement, CategoryItemsProps>(function CategoryItems(
  { items, value, onValueChange, className, ...rest },
  ref,
) {
  const classes = ["ds-categoryitems", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-categoryitems" {...rest}>
      <div className="ds-categoryitems__inner">
        {items.map((item) => {
          const isSelected = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onValueChange?.(item.id)}
              className={`ds-categoryitems__item ${isSelected ? "ds-categoryitems__item--selected" : ""}`}
            >
              <div className="ds-categoryitems__icon-wrapper">
                <div className="ds-categoryitems__icon">
                  <img src={`/images/cat-${item.id}.png`} alt="" width={48} height={48} />
                </div>
              </div>
              <span className="ds-categoryitems__label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
});
