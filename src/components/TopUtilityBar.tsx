"use client";

import React from "react";
import { SITE_INFO } from "@/data/siteData";

interface TopUtilityBarProps {
  onOpenTaxInfo: () => void;
}

export default function TopUtilityBar({ onOpenTaxInfo }: TopUtilityBarProps) {
  return (
    <div className="top-utility-bar">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2">
            <span className="utility-icon-badge utility-icon-green">
              <i className="bi bi-geo-alt-fill" aria-hidden="true" />
            </span>
            <span className="fw-medium text-truncate">
              {SITE_INFO.locationBadge}
            </span>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3 gap-md-4">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="utility-link d-inline-flex align-items-center gap-2"
              aria-label={`Email ${SITE_INFO.email}`}
            >
              <span className="utility-icon-badge utility-icon-orange">
                <i className="bi bi-envelope-fill" aria-hidden="true" />
              </span>
              <span className="d-none d-sm-inline">{SITE_INFO.email}</span>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="utility-link d-inline-flex align-items-center gap-2"
            >
              <span className="utility-icon-badge utility-icon-green">
                <i className="bi bi-telephone-fill" aria-hidden="true" />
              </span>
              <span>{SITE_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={onOpenTaxInfo}
              className="utility-link d-inline-flex align-items-center gap-2 bg-transparent border-0 p-0"
            >
              <span className="utility-icon-badge utility-icon-orange">
                <i className="bi bi-person-check-fill" aria-hidden="true" />
              </span>
              <span className="d-none d-md-inline">
                Volunteer Login / 80G Tax Info
              </span>
              <span className="d-md-none">80G / Volunteer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
