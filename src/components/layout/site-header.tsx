"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about-us/",
    children: [{ label: "Clientele", href: "/our-clients/" }],
  },
  { label: "Services", href: "/our-services/" },
  { label: "Wireless Solution", href: "/wireless-cctv-solution/" },
  { label: "Intercoms", href: "/intercom-solutions/" },
  { label: "Packages", href: "/packages/" },
  {
    label: "Contact",
    href: "/contact-us/",
    children: [
      { label: "Head Office", href: "/head-office/" },
      { label: "DHA Office", href: "/dha-office/" },
    ],
  },
];

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 8" className="h-2 w-3 fill-none stroke-current stroke-2">
      <path d="m1 1 5 5 5-5" />
    </svg>
  );
}

function normalizePath(path: string | null) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

export function SiteHeader() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const navigationRoot = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !navigationRoot.current?.contains(event.target)) {
        setMenuOpen(false);
        setExpandedMenu(null);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
    setExpandedMenu(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") return;
    event.preventDefault();

    if (expandedMenu) {
      setExpandedMenu(null);
      const item = (event.target as HTMLElement).closest<HTMLElement>(".nav-item");
      item?.querySelector<HTMLButtonElement>(".submenu-toggle")?.focus();
      return;
    }

    if (menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span className="utility-message">Security solutions for homes and businesses</span>
          <a className="utility-phone" href="tel:+923002369330">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.55 3.6.55a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.19 2.45.55 3.58a1 1 0 0 1-.25 1.02z" />
            </svg>
            <span>CALL US: +92 300 23 69 330</span>
          </a>
        </div>
      </div>

      <div className="site-container nav-row" ref={navigationRoot} onKeyDown={handleKeyDown}>
        <Link className="brand" href="/" aria-label="Pakistan Surveillance home" onClick={closeMenu}>
          <Image
            src="/reference/pakistan-surveillance-horizontal.png"
            alt="Pakistan Surveillance"
            width={620}
            height={150}
            priority
            className="brand-image"
          />
        </Link>

        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            const nextOpen = !menuOpen;
            setMenuOpen(nextOpen);
            if (!nextOpen) setExpandedMenu(null);
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => {
            const itemPath = normalizePath(item.href);
            const active = currentPath === itemPath || item.children?.some((child) => currentPath === normalizePath(child.href));
            const expanded = expandedMenu === item.label;

            return (
              <div className={`nav-item${active ? " is-active" : ""}`} key={item.label}>
                <div className="nav-link-row">
                  <Link href={item.href} onClick={closeMenu} aria-current={currentPath === itemPath ? "page" : undefined}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      className="submenu-toggle"
                      type="button"
                      aria-label={`${expanded ? "Close" : "Open"} ${item.label} submenu`}
                      aria-expanded={expanded}
                      aria-controls={`submenu-${item.label.toLowerCase()}`}
                      onClick={() => setExpandedMenu(expanded ? null : item.label)}
                    >
                      <Chevron />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div id={`submenu-${item.label.toLowerCase()}`} className={`submenu${expanded ? " submenu-open" : ""}`}>
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        onClick={closeMenu}
                        aria-current={currentPath === normalizePath(child.href) ? "page" : undefined}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
