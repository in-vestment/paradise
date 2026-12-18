"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VestmentLogo } from "@/components/brand/VestmentLogo";
import { headerNavItems } from "@/data/navigation";
import { strings } from "@/data/strings";
import styles from "./SiteHeader.module.css";

const emptySubscribe = () => () => {};

function normalizePath(path: string): string {
  if (!path || path === "/") {
    return "/";
  }
  return path.endsWith("/") ? path : `${path}/`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // False in static HTML so navigation remains visible without JS; true after hydration.
  const jsReady = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  // Measure sticky header height dynamically so anchor jumps and Learn drawer clear it.
  useEffect(() => {
    const header = headerRef.current;
    if (!header || typeof ResizeObserver === "undefined") {
      return;
    }

    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--header-height",
        `${header.getBoundingClientRect().height}px`,
      );
    };

    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape (returning focus to toggle) or resize above mobile breakpoint.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        closeMenu();
        toggleRef.current?.focus();
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 760px)");
    const onDesktopChange = () => closeMenu();

    document.addEventListener("keydown", onKeyDown);
    desktopMedia.addEventListener("change", onDesktopChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopMedia.removeEventListener("change", onDesktopChange);
    };
  }, [menuOpen, closeMenu]);

  const currentPath = normalizePath(pathname ?? "/");
  const navClassName = [
    styles.nav,
    jsReady ? (menuOpen ? styles.navOpen : styles.navCollapsed) : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header ref={headerRef} className={styles.siteHeader}>
      <div className={styles.navShell}>
        <Link
          className={styles.brandLink}
          href="/"
          aria-label={strings.a11y.homeLink}
        >
          <VestmentLogo markSize={28} />
        </Link>

        <button
          ref={toggleRef}
          className={styles.menuToggle}
          type="button"
          aria-label={
            menuOpen ? strings.a11y.closeNavigation : strings.a11y.openNavigation
          }
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          hidden={!jsReady}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <nav
          id="site-navigation"
          className={navClassName}
          aria-label={strings.a11y.mainNavigation}
        >
          {headerNavItems.map((item) => {
            const isCurrent = !item.href.includes("#") && currentPath === normalizePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
