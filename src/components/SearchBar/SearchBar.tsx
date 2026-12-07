import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Search } from "../Search";
import { Button } from "../Button";
import { Icon } from "../Icon";
import "./SearchBar.css";

export interface SearchBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Called when search is submitted. */
  onSearch?: (query: string) => void;
  /** Placeholder for the search field. */
  placeholder?: string;
}

/**
 * A search bar with a search field and search button.
 * Used in the Hero section.
 */
export const SearchBar = forwardRef<HTMLDivElement, SearchBarProps>(function SearchBar(
  { onSearch, placeholder = "Search destinations", className, ...rest },
  ref,
) {
  const classes = ["ds-searchbar", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-searchbar" role="search" {...rest}>
      <div className="ds-searchbar__input">
        <Search size="lg" placeholder={placeholder} label="Search destinations" />
      </div>
      <Button variant="primary" size="l" className="ds-searchbar__button" onClick={() => onSearch?.("")}>
        <Icon name="search" size="md" />
      </Button>
    </div>
  );
});
