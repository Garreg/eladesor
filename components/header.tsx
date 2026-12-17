"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { nav } from "@/lib/site";

function isMenuState(state: unknown): boolean {
  return (
    typeof state === "object" &&
    state !== null &&
    "eladesorMenu" in state &&
    (state as { eladesorMenu?: unknown }).eladesorMenu === true
  );
}

export function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const skipReturnFocus = useRef(false);

  const closeMenu = useCallback(() => {
    if (isMenuState(window.history.state)) {
      window.history.back();
      return;
    }
    setOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    if (!isMenuState(window.history.state)) {
      window.history.pushState({ eladesorMenu: true }, "", window.location.href);
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    function onPop() {
      setOpen(isMenuState(window.history.state));
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    const main = document.getElementById("content");
    const footer = document.querySelector("footer");
    const previousOverflow = document.documentElement.style.overflow;
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    const focusable = drawerRef.current?.querySelector<HTMLElement>("a, button");
    focusable?.focus();
    return () => {
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.documentElement.style.overflow = previousOverflow;
      if (skipReturnFocus.current) {
        skipReturnFocus.current = false;
        return;
      }
      menuButton?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 1024px)");
    function onChange() {
      if (query.matches) closeMenu();
    }
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, closeMenu]);

  function followLink(href: string) {
    const url = new URL(href, window.location.origin);
    const sameDocument = url.pathname === window.location.pathname;
    if (sameDocument && url.hash) {
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.pushState(null, "", nextUrl);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelector(url.hash)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      return;
    }
    router.push(href);
  }

  function onNavigate(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!open) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      closeMenu();
      return;
    }
    const href = event.currentTarget.getAttribute("href");
    if (!href) return;
    event.preventDefault();
    skipReturnFocus.current = true;
    const go = () => followLink(href);
    if (isMenuState(window.history.state)) {
      const onPop = () => {
        window.removeEventListener("popstate", onPop);
        go();
      };
      window.addEventListener("popstate", onPop);
      window.history.back();
      return;
    }
    setOpen(false);
    go();
  }

  return (
    <header id="top" className="site-header">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-3 px-5">
        <Link href="/" aria-label="Eladesor home" className="rounded-full">
          <Logo />
        </Link>
        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="rounded-full px-3 py-2 text-sm text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/#approach" onClick={onNavigate} className="pill hidden lg:inline-flex">
            Our approach
          </Link>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="icon-button lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => (open ? closeMenu() : openMenu())}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {open ? (
        <>
          <button type="button" className="menu-scrim" aria-label="Close menu" onClick={closeMenu} />
          <div
            ref={drawerRef}
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="menu-drawer"
          >
            <p id={titleId} className="px-2 pb-2 text-sm text-muted">
              Menu
            </p>
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={onNavigate} className="menu-link">
                  {item.label}
                </Link>
              ))}
              <Link href="/#approach" onClick={onNavigate} className="pill mt-3 self-start">
                Our approach
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
