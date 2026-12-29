"use client";

import { useEffect, useRef } from "react";
import SiteLink from "./SiteLink";

export default function MobileNavigation({
  navigation,
  socialLinks,
  activeHref,
}: {
  activeHref?: string;
  navigation: { label: string; href: string }[];
  socialLinks: { label: string; href: string }[];
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    const details = menu.current;
    if (!details) return;

    const desktop = matchMedia("(min-width: 881px)");
    const closeOnResize = () => {
      if (desktop.matches) details.open = false;
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        trigger.current?.focus();
      }
    };

    desktop.addEventListener("change", closeOnResize);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnResize);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <details
      ref={menu}
      className="mobile-nav"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
    >
      <summary ref={trigger}>
        Menu
        <span className="menu-icon" aria-hidden="true">
          <span />
        </span>
      </summary>
      <nav
        className="mobile-nav-panel"
        aria-label="Mobile navigation"
        onClick={(event) => {
          if (!(event.target instanceof Element)) return;
          const link = event.target.closest("a");
          if (link && menu.current) {
            menu.current.open = false;
            trigger.current?.focus({ preventScroll: true });
          }
        }}
      >
        <ul className="mobile-nav-links">
          {navigation.map((link) => (
            <li key={link.href}>
              <SiteLink
                href={link.href}
                aria-current={activeHref === link.href ? "location" : undefined}
              >
                {link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
        <ul className="mobile-nav-socials">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <SiteLink href={link.href}>{link.label}</SiteLink>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
