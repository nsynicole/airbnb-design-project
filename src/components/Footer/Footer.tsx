import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Text } from "../Text";
import { Link } from "../Link";
import { Icon, type IconName } from "../Icon";
import "./Footer.css";

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Link groups (Support, Hosting, Airbnb). */
  linkGroups?: FooterLinkGroup[];
  /** Inspiration destination links. */
  destinationLinks?: FooterLink[];
  /** Social media icons. */
  socialIcons?: { name: IconName; href: string; label: string }[];
  /** Language text. */
  language?: string;
  /** Currency text. */
  currency?: string;
  /** Copyright text. */
  copyright?: string;
  /** Called when language button is clicked. */
  onLanguageChange?: () => void;
  /** Called when currency button is clicked. */
  onCurrencyChange?: () => void;
}

/**
 * The footer used on both Homepage and Listing Detail.
 */
export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(
  {
    linkGroups = [],
    destinationLinks = [],
    socialIcons = [],
    language = "English (US)",
    currency = "USD",
    copyright = "© 2026 Airbnb, Inc.",
    onLanguageChange,
    onCurrencyChange,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-footer", className].filter(Boolean).join(" ");

  return (
    <footer ref={ref} className={classes} data-testid="ds-footer" {...rest}>
      {destinationLinks.length > 0 && (
        <div className="ds-footer__inspiration">
          <Text as="h2" variant="title">Inspiration for future getaways</Text>
          <div className="ds-footer__destinations">
            {destinationLinks.map((link) => (
              <Link key={link.label} href={link.href} variant="inline" size="sm">{link.label}</Link>
            ))}
          </div>
        </div>
      )}

      <div className="ds-footer__links">
        {linkGroups.map((group) => (
          <div key={group.title} className="ds-footer__group">
            <Text as="h3" variant="body">{group.title}</Text>
            <ul className="ds-footer__list">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} variant="inline" size="sm">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="ds-footer__bottom">
        <div className="ds-footer__legal">
          <Text as="span" variant="body" tone="secondary">{copyright}</Text>
          <span className="ds-footer__separator">·</span>
          <Link href="#" variant="inline" size="sm">Privacy</Link>
          <span className="ds-footer__separator">·</span>
          <Link href="#" variant="inline" size="sm">Terms</Link>
          <span className="ds-footer__separator">·</span>
          <Link href="#" variant="inline" size="sm">Your Privacy Choices</Link>
        </div>

        <div className="ds-footer__meta">
          <button type="button" className="ds-footer__meta-button" onClick={onLanguageChange}>
            <Icon name="globe" size="sm" />
            <Text as="span" variant="body">{language}</Text>
          </button>
          <button type="button" className="ds-footer__meta-button" onClick={onCurrencyChange}>
            <Text as="span" variant="body">{currency}</Text>
          </button>
          <div className="ds-footer__social">
            {socialIcons.map((icon) => (
              <a key={icon.name} href={icon.href} aria-label={icon.label} className="ds-footer__social-link">
                <Icon name={icon.name} size="sm" decorative={false} label={icon.label} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
});
