import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import type { TabItem } from "../Tabs/Tabs";
import { AccountMenu } from "../AccountMenu";
import { Icon } from "../Icon";
import "./Navigation.css";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  variant?: "home" | "listing";
  stayTabs?: TabItem[];
  onStayTabChange?: (id: string) => void;
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { variant = "home", stayTabs, onStayTabChange, className, ...rest },
  ref,
) {
  const classes = ["ds-navigation", className].filter(Boolean).join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" aria-label="Main navigation" {...rest}>
      {/* Airbnb Logo */}
      <a href="#/" className="ds-navigation__logo" aria-label="Airbnb homepage">
        <img src="/images/airbnb-logo.png" alt="Airbnb" width={102} height={32} />
      </a>

      {/* Center: Stay tabs (Home) or Search Dropdown (Listing) */}
      {variant === "home" && stayTabs && stayTabs.length > 0 && (
        <div className="ds-navigation__stay-tabs">
          {stayTabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => onStayTabChange?.(tab.id)}
              className={`ds-navigation__tab ${i === 0 ? "ds-navigation__tab--active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {variant === "listing" && (
        <div className="ds-navigation__search-dropdown">
          <span className="ds-navigation__search-label">Anywhere</span>
          <span className="ds-navigation__search-divider" />
          <span className="ds-navigation__search-label">Any week</span>
          <span className="ds-navigation__search-divider" />
          <span className="ds-navigation__search-label ds-navigation__search-label--muted">Add guests</span>
          <button className="ds-navigation__search-btn" aria-label="Search">
            <Icon name="search" size="sm" />
          </button>
        </div>
      )}

      {/* Account Menu */}
      <AccountMenu />
    </nav>
  );
});
