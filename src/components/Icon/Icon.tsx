import { forwardRef } from "react";
import "./Icon.css";

export type IconName =
  | "add" | "close" | "search"
  | "star" | "star-filled" | "heart" | "heart-filled" | "share"
  | "home" | "hotel" | "experience" | "service" | "flame"
  | "user" | "menu" | "redirect"
  | "chevron-left" | "chevron-right"
  | "globe" | "info-circle"
  | "medal" | "beach" | "kitchen" | "sparkle";
export type IconSize = "sm" | "md" | "lg";
export type IconTone = "inherit" | "default" | "secondary";

export interface IconProps {
  /** One name from a fixed list of icons whose source has been checked. */
  name: IconName;
  /** Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size. */
  size?: IconSize;
  /** With inherit, the icon follows the parent's semantic color. */
  tone?: IconTone;
  /** Decorative icons are hidden from screen readers; meaningful mode (false) requires a label. */
  decorative?: boolean;
  /** The accessible name in meaningful mode. Do not provide it in decorative mode. */
  label?: string;
}

/**
 * Original sources in this repository for the approved spec Icon revision 2. Every viewBox is 0 0 16 16.
 * add: src/components/IconButton/IconButton.stories.tsx
 * close: src/components/Modal/Modal.tsx
 * search: src/components/Search/Search.tsx
 * The original geometry, stroke and fill are kept unchanged. These are not student Figma assets.
 */
const glyphs: Record<IconName, React.ReactNode> = {
  add: <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" fill="none" />,
  close: <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" />,
  search: <>
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
    <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
  </>,
  star: <path d="M8 2.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 11.47l-3.52 1.88.67-3.93L2.3 6.64l3.94-.57L8 2.5z" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" fill="none" />,
  heart: <path d="M8 13.5s-5-3.5-5-7.5A2.5 2.5 0 018 4.24 2.5 2.5 0 0113 6c0 4-5 7.5-5 7.5z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" fill="none" />,
  "heart-filled": <path d="M8 13.5s-5-3.5-5-7.5A2.5 2.5 0 018 4.24 2.5 2.5 0 0113 6c0 4-5 7.5-5 7.5z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" fill="currentColor" />,
  "star-filled": <path d="M8 2.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 11.47l-3.52 1.88.67-3.93L2.3 6.64l3.94-.57L8 2.5z" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" fill="currentColor" />,
  share: <path d="M4 8v5a1 1 0 001 1h6a1 1 0 001-1V8M12 4L8 1m0 0L4 4m4-3v9" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  home: <path d="M3 8.5L8 3.5l5 5M4.5 7.5V13h7V7.5" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  hotel: <path d="M3 14V5l5-3 5 3v9M3 14h10M6 7v2M10 7v2M6 10v2M10 10v2" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  experience: <path d="M8 2a6 6 0 100 12 6 6 0 000-12zM2 8h12M8 2c1.5 2 1.5 10 0 12M8 2c-1.5 2-1.5 10 0 12" stroke="currentColor" strokeWidth={1.2} fill="none" />,
  service: <path d="M8 2a4 4 0 014 4c0 3-4 8-4 8S4 9 4 6a4 4 0 014-4z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" fill="none" />,
  flame: <path d="M8 2c0 3-3 4-3 7a3 3 0 006 0c0-2-1-3-1-5 0 2-2 2-2-2z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" fill="none" />,
  user: <path d="M8 8a3 3 0 100-6 3 3 0 000 6zM3 14c0-2.5 2.5-4 5-4s5 1.5 5 4" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  menu: <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" fill="none" />,
  redirect: <path d="M7 3h6v6M13 3L7 9M11 9.5V13H3V5h3.5" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  "chevron-left": <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  "chevron-right": <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  globe: <path d="M8 2a6 6 0 100 12 6 6 0 000-12zM2 8h12M8 2c1.5 2 1.5 10 0 12M8 2c-1.5 2-1.5 10 0 12" stroke="currentColor" strokeWidth={1.2} fill="none" />,
  "info-circle": <path d="M8 14a6 6 0 100-12 6 6 0 000 12zM8 7v4M8 5.5v.01" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" fill="none" />,
  medal: <path d="M8 2l2 4 4 .5-3 3 .7 4L8 11.5 4.3 13.5l.7-4-3-3L6 6l2-4z" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" fill="none" />,
  beach: <path d="M2 12c2-2 4-2 6 0s4 2 6 0M8 2v8M5 5c1.5-1 3-1 3 0M11 5c-1.5-1-3-1-3 0" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" fill="none" />,
  kitchen: <path d="M5 2v5a3 3 0 006 0V2M8 7v5M5 14h6" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  sparkle: <path d="M8 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM13 9l.5 1.5L15 11l-1.5.5L13 13l-.5-1.5L11 11l1.5-.5L13 9zM4 10l.5 1 1 .5-1 .5L4 13l-.5-1-1-.5 1-.5L4 10z" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round" fill="none" />,
};

/** A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = "md", tone = "inherit", decorative = true, label },
  ref,
) {
  if (!Object.hasOwn(glyphs, name)) throw new Error(`Icon: name is not registered: ${String(name)}`);
  if (decorative && label !== undefined) throw new Error("Icon: do not provide a label in decorative mode.");
  if (!decorative && (typeof label !== "string" || label.trim().length === 0)) {
    throw new Error("Icon: meaningful mode needs a non-empty label.");
  }

  return (
    <svg
      ref={ref}
      className={`ds-icon ds-icon--${size} ds-icon--${tone}`}
      data-testid="ds-icon"
      viewBox="0 0 16 16"
      fill="currentColor"
      focusable="false"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {glyphs[name]}
    </svg>
  );
});
