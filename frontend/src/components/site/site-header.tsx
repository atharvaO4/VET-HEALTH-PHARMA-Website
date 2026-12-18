"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Factory,
  FlaskConical,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { getNavigationItems } from "@/lib/home-content";
import styles from "./site-header.module.css";

const expertiseIcons = [Factory, ShieldCheck, FlaskConical];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  const navItems = getNavigationItems();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className={`${styles.headerShell} ${scrolled ? styles.isScrolled : ""}`}>
      <div className={styles.topbar}>
        <div className={styles.topInner}>
          <div className={styles.topPoints}>
            <span className={styles.statusBadge}>
              <Sparkles aria-hidden="true" size={11} />
              <span>Veterinary Healthcare</span>
            </span>
            <span className={styles.topTag}>Quality Care</span>
            <span className={styles.topTag}>Healthy Animals</span>
            <span className={styles.topTag}>Better Tomorrow</span>
          </div>
          <div className={styles.topLinks}>
            <Link href="/partnerships">Distributors</Link>
            <Link href="/products">Catalogue</Link>
            <Link href="/contact">Enquiry</Link>
          </div>
        </div>
      </div>

      <header
        className={styles.header}
        ref={navRef}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            setOpenDropdown(null);
          }
        }}
      >
        <div className={styles.inner}>
          <Link className={styles.logoLink} href="/" aria-label="VETHEALTH PHARMA home">
            <Image
              src="/assets/vethealth-primary-logo.png"
              alt="VETHEALTH PHARMA"
              width={245}
              height={54}
              priority
              className={styles.logoImg}
            />
          </Link>

          <nav className={styles.desktopNav} aria-label="Main navigation">
            <ul className={styles.navPill}>
              {navItems.map((item) =>
                item.children ? (
                  <li
                    key={item.href}
                    className={styles.dropdownItem}
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${isActive(item.href) ? styles.navActive : ""}`}
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="menu"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        size={13}
                        className={openDropdown === item.label ? styles.chevronOpen : ""}
                      />
                    </Link>
                    {openDropdown === item.label && (
                      <div className={styles.megaMenu} role="menu">
                        <div className={styles.megaIntro}>
                          <span className={styles.megaEyebrow}>Our Expertise</span>
                          <strong>Science, Quality &amp; Responsible Operations</strong>
                          <p>
                            Explore how VetHealth Pharma approaches manufacturing, quality assurance, and R&amp;D.
                          </p>
                          <Link
                            href={item.href}
                            className={styles.megaOverviewLink}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                          >
                            View Overview <ArrowUpRight aria-hidden="true" size={14} />
                          </Link>
                        </div>
                        <div className={styles.megaList}>
                          {item.children.map((child, idx) => {
                            const Icon = expertiseIcons[idx] ?? ShieldCheck;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={styles.megaItem}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                              >
                                <span className={styles.megaIcon} aria-hidden="true">
                                  <Icon size={16} />
                                </span>
                                <span>
                                  <strong>{child.label}</strong>
                                  <span>{child.description}</span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      className={`${styles.navLink} ${isActive(item.href) ? styles.navActive : ""}`}
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Link
              className={styles.iconBtn}
              href="/products"
              aria-label="Search products"
              title="Search products"
            >
              <Search aria-hidden="true" size={15} />
            </Link>
            <Link className={styles.enquire} href="/contact">
              <span>Enquire</span>
              <span className={styles.enquireBadge} aria-hidden="true">
                <ArrowUpRight size={14} />
              </span>
            </Link>
            <button
              className={styles.menuToggle}
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-navigation" : undefined}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className={styles.mobileNav} id="mobile-navigation" aria-label="Mobile navigation">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.href} className={styles.mobileGroup}>
                  <button
                    type="button"
                    className={styles.mobileGroupTrigger}
                    aria-expanded={mobileExpertiseOpen}
                    onClick={() => setMobileExpertiseOpen((open) => !open)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      size={16}
                      className={mobileExpertiseOpen ? styles.chevronOpen : ""}
                    />
                  </button>
                  {mobileExpertiseOpen && (
                    <div className={styles.mobileSublinks}>
                      <Link href={item.href} onClick={() => setMenuOpen(false)}>
                        Overview
                      </Link>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive(item.href) ? styles.mobileActive : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <Link className={styles.mobileEnquire} href="/contact" onClick={() => setMenuOpen(false)}>
              <span>Send an Enquiry</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}
