import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./AccountMenu.css";

export interface AccountMenuProps extends HTMLAttributes<HTMLDivElement> {}

export const AccountMenu = forwardRef<HTMLDivElement, AccountMenuProps>(function AccountMenu(
  { className, ...rest },
  ref,
) {
  const classes = ["ds-accountmenu", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-accountmenu" {...rest}>
      {/* Become a Host link */}
      <span className="ds-accountmenu__host">Become a Host</span>

      {/* Globe icon: 16x16, 3 SVG parts */}
      <button className="ds-accountmenu__globe" aria-label="Language">
        <div className="ds-accountmenu__globe-icon">
          <img src="/images/globe-outline.svg" alt="" width={16} height={16} className="ds-accountmenu__globe-outline" />
          <img src="/images/globe-meridian.svg" alt="" width={6} height={16} className="ds-accountmenu__globe-meridian" />
          <img src="/images/globe-equator.svg" alt="" width={16} height={0} className="ds-accountmenu__globe-equator" />
        </div>
      </button>

      {/* Account menu button: 81x38 capsule */}
      <button className="ds-accountmenu__btn" aria-label="Account menu">
        {/* Hamburger menu icon */}
        <img src="/images/menu-icon.svg" alt="" width={14} height={8} className="ds-accountmenu__menu-icon" />
        {/* Avatar */}
        <div className="ds-accountmenu__avatar">
          <img src="/images/avatar-bg.svg" alt="" width={30} height={30} className="ds-accountmenu__avatar-bg" />
          <img src="/images/avatar-person.svg" alt="" width={22} height={22} className="ds-accountmenu__avatar-person" />
          {/* Notification indicator */}
          <img src="/images/notification-dot.svg" alt="" width={10} height={10} className="ds-accountmenu__notification" />
        </div>
      </button>
    </div>
  );
});
