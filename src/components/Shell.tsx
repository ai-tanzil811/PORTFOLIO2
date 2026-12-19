"use client";

import Link from "next/link";
import { useState } from "react";
import { links } from "@/data/links";
import { profile } from "@/data/profile";

export function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    ["Skills", "/#skills"],
    ["Projects", "/#work"],
    ["Research", "/#research"],
    ["Education", "/#education"],
    ["About", "/#about"],
  ] as const;

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="monogram" href="/" aria-label="Ashraful Islam Tanzil home">
          AIT<span>.</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <nav
          id="primary-nav"
          className={open ? "is-open" : ""}
          aria-label="Primary navigation"
        >
          {navLinks.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a
            href={links.cv}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            CV
          </a>
          <Link href="/#contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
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

  // Email state for copy button
  const [emailCopied, setEmailCopied] = useState(false);
  const emailAddress = "ahmedtanzil174@gmail.com";

  // Copy email to clipboard
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setEmailCopied(true);
      // Reset after 2 seconds
      setTimeout(() => setEmailCopied(false), 2000);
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
            href={`mailto:${emailAddress}`}
            rel="noopener noreferrer"
          >
            {emailAddress}
          </a>
          <button
            className="copy-email-btn"
            onClick={copyEmail}
            aria-label={`Copy email address: ${emailAddress}`}
          >
            {emailCopied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Reused social links as pill buttons beneath the email */}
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
          <div className="footer-links">
            {socialLinks.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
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
