"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links } from "@/data/links";
import { profile } from "@/data/profile";

export function Header() {
  const pathname = usePathname();
  const [isWide, setIsWide] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const isWideRef = useRef(false);
  const lastWidthRef = useRef(0);

  const navLinks = [
    ["Skills", "/#skills"],
    ["Projects", "/#work"],
    ["Research", "/#research"],
    ["Education", "/#education"],
    ["About", "/#about"],
  ] as const;

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      void import("@oddbird/popover-polyfill");
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const measure = () => {
      let wasOpen = false;
      try {
        wasOpen = menu.matches(":popover-open");
      } catch {
        wasOpen = false;
      }

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");

      const wide = inner.scrollWidth <= inner.clientWidth;
      isWideRef.current = wide;
      lastWidthRef.current = header.getBoundingClientRect().width;

      if (wide) {
        menu.removeAttribute("popover");
        setIsWide(true);
        setMenuOpen(false);
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        setIsWide(false);
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore if popover cannot be shown during transition
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    measure();

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    menu.addEventListener("toggle", handleToggle);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver((entries) => {
        const headerEntry = entries.find((entry) => entry.target === header);
        if (!isWideRef.current && headerEntry) {
          const width = headerEntry.contentRect.width;
          if (width <= lastWidthRef.current) return;
        }
        measure();
      });
      observer.observe(header);
      observer.observe(menu);
    }

    return () => {
      menu.removeEventListener("toggle", handleToggle);
      observer?.disconnect();
    };
  }, []);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (menu && typeof menu.hidePopover === "function") {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Ignore when popover is not open or unsupported
      }
    }
    setMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isWide ? " is-wide" : ""}`}
    >
      <div ref={innerRef} className="nav-shell header-inner">
        <Link
          className="monogram"
          href="/"
          aria-label="Ashraful Islam Tanzil home"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          AIT<span>.</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <button
            className="menu-toggle menu-button"
            type="button"
            popoverTarget="primary-nav"
            popoverTargetAction="toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
          <ul id="primary-nav" ref={menuRef} className="site-menu">
            {navLinks.map(([label, href]) => (
              <li key={label}>
                <Link href={href} onClick={closeMenu}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={links.cv}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                CV
              </a>
            </li>
            <li>
              <Link href="/#contact" onClick={closeMenu}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const socialLinks = [
    ["LinkedIn", links.linkedin],
    ["GitHub", links.github],
    ["Hugging Face", links.huggingFace],
    ["Kaggle", links.kaggle],
    ["PyPI", links.pypi],
    ["Figma", links.figma],
  ] as const;

  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emailAddress = links.emailAddress;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setEmailCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setEmailCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  return (
    <footer id="contact">
      <div className="footer-shell">
        <p className="eyebrow">Availability</p>
        <div className="footer-title">
          <h2>{profile.availability}</h2>
          <p className="footer-availability">{profile.availabilityDetail}</p>
        </div>

        <div className="email-block">
          <a
            className="email"
            href={links.email}
            rel="noopener noreferrer"
          >
            {emailAddress}
          </a>
          <button
            type="button"
            className={`copy-email-btn${emailCopied ? " copied" : ""}`}
            onClick={copyEmail}
            aria-label={`Copy email address: ${emailAddress}`}
          >
            {emailCopied ? "Copied!" : "Copy"}
          </button>
          <span className="sr-only" aria-live="polite">
            {emailCopied ? "Email address copied to clipboard." : ""}
          </span>
        </div>

        <div className="social-pills">
          {socialLinks.map(([label, url]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Cloudflare Turnstile widget */}
        <div className="footer-turnstile">
          <div
            className="cf-turnstile"
            data-sitekey="0x4AAAAAAGdJAU7Ur3vVXQIX"
            data-appearance="always"
            data-theme="light"
          />
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ashraful Islam Tanzil</span>
          <div className="footer-meta">
            <a
              href="https://www.cloudflare.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Protected and accelerated by Cloudflare"
              className="cloudflare-status"
            >
              <span className="cloudflare-status-dot" aria-hidden="true" />
              <span>Protected by Cloudflare</span>
            </a>
            <Link href="/#top">Back to top</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
