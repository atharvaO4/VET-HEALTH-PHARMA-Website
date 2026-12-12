"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getNavigationItems } from "@/lib/home-content";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <Link className={styles.wordmark} href="/" aria-label="Vet Health Pharma home">
        <span className={styles.wordmarkName}>VET HEALTH</span>
        <span className={styles.wordmarkSub}>PHARMA</span>
      </Link>
      <nav className={styles.desktopNav} aria-label="Main navigation">
        <div className={styles.navPill}>
          {getNavigationItems().map((item) => (
            <Link key={item.href} className={styles.navLink} href={item.href}>{item.label}</Link>
          ))}
        </div>
      </nav>
      <Link className={styles.enquire} href="#contact">
        <span>Enquire</span><ArrowUpRight aria-hidden="true" size={16} />
      </Link>
      <button
        className={styles.menuToggle}
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? "mobile-navigation" : undefined}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {menuOpen && (
        <nav className={styles.mobileNav} id="mobile-navigation" aria-label="Mobile navigation">
          {getNavigationItems().map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
          ))}
          <Link href="#contact" onClick={() => setMenuOpen(false)}>Enquire <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </nav>
      )}
    </header>
  );
}
