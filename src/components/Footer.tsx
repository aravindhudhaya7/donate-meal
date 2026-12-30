"use client";

import React from "react";
import {
  GALLERY_ITEMS,
  GalleryItem,
  SITE_INFO,
  SITE_MEDIA,
  SOCIAL_LINKS,
} from "@/data/siteData";

interface FooterProps {
  onOpenTaxInfo: (tab: "tax" | "volunteer") => void;
  onSelectGallery: (item: GalleryItem) => void;
}

export default function Footer({
  onOpenTaxInfo,
  onSelectGallery,
}: FooterProps) {
  return (
    <footer id="contact" className="dm-footer">
      <div
        className="dm-footer-backdrop"
        style={{ backgroundImage: `url('${SITE_MEDIA.footerBackdrop}')` }}
        aria-hidden="true"
      />

      <div className="container dm-footer-content">
        <div className="row g-4 g-lg-5">
          {/* Column 1: Logo & Social */}
          <div className="col-lg-3 col-md-6">
            <img
              src={SITE_MEDIA.logo}
              alt={`${SITE_INFO.name} logo`}
              className="footer-logo"
            />
            <p
              className="mb-3"
              style={{ fontSize: "0.86rem", color: "var(--dm-muted)" }}
            >
              {SITE_INFO.tagline}. Serving freshly cooked meals with dignity and
              100% transparent reporting.
            </p>
            <div className="d-inline-flex align-items-center gap-2 mb-3 px-2 py-1 rounded-pill bg-white border">
              <i
                className="bi bi-patch-check-fill text-brand-green"
                aria-hidden="true"
              />
              <span className="fw-semibold" style={{ fontSize: "0.73rem" }}>
                {SITE_INFO.taxExemption}
              </span>
            </div>

            <div className="d-flex align-items-center gap-2 mt-1">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="footer-social-btn"
                  aria-label={s.name}
                >
                  <i className={`bi ${s.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="col-lg-2 col-md-6">
            <h3 className="footer-heading">Useful Links</h3>
            <ul className="footer-link-list">
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#programs">Our Programs</a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpenTaxInfo("tax")}
                >
                  80G Exemption
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpenTaxInfo("volunteer")}
                >
                  Volunteer
                </button>
              </li>
              <li>
                <a href="#contact">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h3 className="footer-heading">Contact Info</h3>
            <div>
              <p className="footer-contact-label">Address:</p>
              <p className="footer-contact-value">{SITE_INFO.address}</p>

              <p className="footer-contact-label">Email:</p>
              <p className="footer-contact-value">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-decoration-none text-reset"
                >
                  {SITE_INFO.email}
                </a>
              </p>

              <p className="footer-contact-label">Phone:</p>
              <p className="footer-contact-value mb-0">
                <a
                  href={SITE_INFO.phoneHref}
                  className="text-decoration-none text-reset fw-semibold"
                >
                  {SITE_INFO.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: 3x2 Gallery / Instagram Grid */}
          <div className="col-lg-4 col-md-6">
            <h3 className="footer-heading">Gallery &amp; Moments</h3>
            <div className="footer-gallery-grid">
              {GALLERY_ITEMS.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="footer-gallery-tile"
                  onClick={() => onSelectGallery(item)}
                  aria-label={`View photo: ${item.caption}`}
                >
                  <img src={item.src} alt={item.alt} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 text-center text-sm-start">
          <p className="mb-0">
            © {new Date().getFullYear()} {SITE_INFO.legalName}. All rights
            reserved.
          </p>
          <p className="mb-0">{SITE_INFO.regNumber}</p>
        </div>
      </div>
    </footer>
  );
}
