"use client";

import React, { useEffect, useState } from "react";
import { NAV_LINKS, SITE_INFO, SITE_MEDIA } from "@/data/siteData";

interface NavbarProps {
  onOpenDonate: () => void;
}

export default function Navbar({ onOpenDonate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header className={`dm-navbar ${scrolled ? "is-scrolled" : ""}`}>
      <nav
        className="navbar navbar-expand-lg p-0"
        aria-label="Primary navigation"
      >
        <div className="container">
          <a
            className="navbar-brand py-0 d-flex align-items-center"
            href="#home"
            onClick={() => handleNavClick("#home")}
          >
            <img
              src={SITE_MEDIA.logo}
              alt={`${SITE_INFO.name} logo`}
              width={150}
              height={46}
            />
          </a>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="dmNavbarMenu"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <i
              className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"} fs-4`}
              aria-hidden="true"
            />
          </button>

          <div
            className={`collapse navbar-collapse ${mobileOpen ? "show" : ""}`}
            id="dmNavbarMenu"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 mt-3 mt-lg-0 mb-3 mb-lg-0">
              {NAV_LINKS.map((link) => (
                <li className="nav-item" key={link.href}>
                  <a
                    className={`nav-link dm-nav-link ${
                      activeHref === link.href ? "active" : ""
                    }`}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="ms-lg-3 pb-2 pb-lg-0">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDonate();
                }}
                className="btn btn-dm-orange btn-dm-nav-cta w-100 w-lg-auto d-inline-flex align-items-center justify-content-center gap-2"
              >
                <i className="bi bi-heart-fill" aria-hidden="true" />
                <span>Donate Now</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
