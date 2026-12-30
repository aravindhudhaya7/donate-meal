"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  DONATION_TIERS,
  GalleryItem,
  SITE_INFO,
  SITE_MEDIA,
  StoryItem,
} from "@/data/siteData";

function useEscapeClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);
}

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number>(1500);
  const [customInput, setCustomInput] = useState<string>("");
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pan, setPan] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEscapeClose(isOpen, onClose);

  const effectiveAmount = isCustom
    ? Math.max(0, Number(customInput) || 0)
    : amount;
  const mealsCount = Math.floor(effectiveAmount / SITE_INFO.costPerMealInr);

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (effectiveAmount < 50) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="dm-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="donateModalTitle"
        >
          <motion.div
            className="dm-modal-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dm-modal-close"
              onClick={handleResetAndClose}
              aria-label="Close donation dialog"
            >
              <i className="bi bi-x-lg" />
            </button>

            <div
              className="px-4 pt-4 pb-3 border-bottom"
              style={{ backgroundColor: "var(--dm-bg-soft)" }}
            >
              <span className="badge rounded-pill mb-2 px-3 py-1 fw-semibold" style={{ backgroundColor: "var(--dm-green)", fontSize: "0.7rem" }}>
                <i className="bi bi-shield-check me-1" />
                {SITE_INFO.taxExemption}
              </span>
              <h2
                id="donateModalTitle"
                className="h4 fw-bold mb-1"
              >
                Sponsor Fresh Meals Today
              </h2>
              <p className="mb-0 small text-muted">
                Every ₹{SITE_INFO.costPerMealInr} serves one hot, nutritious
                South Indian meal with dignity.
              </p>
            </div>

            <div className="dm-modal-body">
              {submitted ? (
                <div className="text-center py-4">
                  <div
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: 68,
                      height: 68,
                      backgroundColor: "var(--dm-green-soft)",
                      color: "var(--dm-green)",
                      fontSize: "2rem",
                    }}
                  >
                    <i className="bi bi-check-circle-fill" />
                  </div>
                  <h3 className="h4 fw-bold mb-2">
                    Thank You, {name || "Kind Donor"}!
                  </h3>
                  <p className="text-muted mb-3">
                    Your {frequency === "monthly" ? "monthly" : "one-time"}{" "}
                    pledge of{" "}
                    <strong className="text-dark">
                      ₹{effectiveAmount.toLocaleString("en-IN")}
                    </strong>{" "}
                    will provide{" "}
                    <strong className="text-brand-orange">
                      {mealsCount} hot meals
                    </strong>{" "}
                    across our Chennai community centers.
                  </p>
                  <p className="small text-muted mb-4">
                    This prototype records your intent locally. In production,
                    this step connects cleanly to Razorpay / UPI and issues an
                    instant 80G tax receipt to{" "}
                    <strong>{email || "your email"}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-dm-green"
                    onClick={handleResetAndClose}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Frequency Toggle */}
                  <div className="d-flex gap-2 p-1 rounded-pill border mb-4" style={{ backgroundColor: "var(--dm-bg-soft)" }}>
                    <button
                      type="button"
                      className={`btn rounded-pill flex-fill fw-semibold btn-sm ${
                        frequency === "once" ? "btn-dm-green shadow-sm" : "border-0 text-dark"
                      }`}
                      style={frequency === "once" ? { padding: "0.52rem 1rem" } : undefined}
                      onClick={() => setFrequency("once")}
                    >
                      Give Once
                    </button>
                    <button
                      type="button"
                      className={`btn rounded-pill flex-fill fw-semibold btn-sm ${
                        frequency === "monthly" ? "btn-dm-green shadow-sm" : "border-0 text-dark"
                      }`}
                      style={frequency === "monthly" ? { padding: "0.52rem 1rem" } : undefined}
                      onClick={() => setFrequency("monthly")}
                    >
                      Give Monthly
                    </button>
                  </div>

                  {/* Preset Amount Grid */}
                  <div className="row g-2 mb-3">
                    {DONATION_TIERS.map((tier) => (
                      <div className="col-4" key={tier.amount}>
                        <button
                          type="button"
                          className={`tier-btn ${
                            !isCustom && amount === tier.amount
                              ? "is-selected"
                              : ""
                          }`}
                          onClick={() => {
                            setIsCustom(false);
                            setAmount(tier.amount);
                          }}
                        >
                          <div className="mb-1">
                            <span className="tier-badge">{tier.tag}</span>
                          </div>
                          <div className="fw-bold fs-5 text-dark">
                            ₹{tier.amount.toLocaleString("en-IN")}
                          </div>
                          <div
                            className="small fw-semibold"
                            style={{ color: "var(--dm-green)", fontSize: "0.74rem" }}
                          >
                            {tier.label}
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div className="mb-3">
                    <label
                      htmlFor="customDonationAmount"
                      className="form-label small fw-semibold text-dark mb-1"
                    >
                      Or enter custom amount (INR)
                    </label>
                    <div className="input-group">
                      <span className="input-group-text fw-bold bg-white">₹</span>
                      <input
                        id="customDonationAmount"
                        type="number"
                        min={50}
                        step={50}
                        className="form-control"
                        placeholder="e.g. 2500"
                        value={customInput}
                        onFocus={() => setIsCustom(true)}
                        onChange={(e) => {
                          setIsCustom(true);
                          setCustomInput(e.target.value);
                        }}
                      />
                      <span
                        className="input-group-text small fw-semibold"
                        style={{
                          backgroundColor: "var(--dm-orange-soft)",
                          color: "var(--dm-orange-dark)",
                        }}
                      >
                        {mealsCount} Meals
                      </span>
                    </div>
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-sm-6">
                      <label htmlFor="donorName" className="form-label small fw-semibold mb-1">
                        Full Name
                      </label>
                      <input
                        id="donorName"
                        type="text"
                        required
                        className="form-control"
                        placeholder="Suresh Krishnan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="donorEmail" className="form-label small fw-semibold mb-1">
                        Email Address
                      </label>
                      <input
                        id="donorEmail"
                        type="email"
                        required
                        className="form-control"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="donorPan" className="form-label small fw-semibold mb-1">
                      PAN Number{" "}
                      <span className="text-muted fw-normal">
                        (optional, for 80G tax receipt)
                      </span>
                    </label>
                    <input
                      id="donorPan"
                      type="text"
                      className="form-control text-uppercase"
                      placeholder="ABCDE1234F"
                      maxLength={10}
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase())}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={effectiveAmount < 50}
                    className="btn btn-dm-orange w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                  >
                    <i className="bi bi-heart-fill" />
                    <span>
                      Donate ₹{effectiveAmount.toLocaleString("en-IN")}{" "}
                      {frequency === "monthly" ? "/ Month" : ""} (
                      {mealsCount} Meals)
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDonate: () => void;
}

export function VideoModal({ isOpen, onClose, onOpenDonate }: VideoModalProps) {
  useEscapeClose(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="dm-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Inside the Donate Meal kitchen story"
        >
          <motion.div
            className="dm-modal-dialog modal-lg-custom"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dm-modal-close"
              onClick={onClose}
              aria-label="Close video modal"
            >
              <i className="bi bi-x-lg" />
            </button>

            <div className="position-relative" style={{ aspectRatio: "16/9", backgroundColor: "#111827" }}>
              {SITE_MEDIA.aboutVideoEmbedUrl ? (
                <iframe
                  src={SITE_MEDIA.aboutVideoEmbedUrl}
                  title="Donate Meal Story Video"
                  className="w-100 h-100 border-0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src={SITE_MEDIA.aboutVideoThumbnail}
                    alt={SITE_MEDIA.aboutVideoAlt}
                    className="w-100 h-100 object-fit-cover"
                    style={{ opacity: 0.65 }}
                  />
                  <div
                    className="position-absolute inset-0 d-flex flex-column align-items-center justify-content-center text-center text-white p-4"
                    style={{
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(20,38,16,0.35), rgba(20,38,16,0.78))",
                    }}
                  >
                    <span
                      className="rounded-pill px-3 py-1 mb-3 fw-bold"
                      style={{
                        backgroundColor: "var(--dm-orange)",
                        fontSize: "0.72rem",
                        letterSpacing: "0.06em",
                      }}
                    >
                      SHORT DOCUMENTARY · 03:45
                    </span>
                    <h3 className="text-white fw-bold h2 mb-2">
                      A Morning Inside Our Chennai Kitchen
                    </h3>
                    <p
                      className="mb-3 small"
                      style={{ maxWidth: 500, opacity: 0.94, lineHeight: 1.65 }}
                    >
                      Every dawn at 4:30 AM, our cooks and weekend volunteers
                      prepare fresh rice, sambar, and seasonal vegetables in
                      stainless-steel vessels—reaching elders, children, and
                      daily-wage families warm by noon.
                    </p>
                    <div
                      className="d-flex flex-wrap justify-content-center gap-2 mb-4"
                      style={{ fontSize: "0.74rem" }}
                    >
                      <span className="px-3 py-1 rounded-pill bg-white bg-opacity-25 fw-semibold">
                        04:30 AM · Prep
                      </span>
                      <span className="px-3 py-1 rounded-pill bg-white bg-opacity-25 fw-semibold">
                        08:00 AM · Pack
                      </span>
                      <span className="px-3 py-1 rounded-pill bg-white bg-opacity-25 fw-semibold">
                        11:30 AM · Serve
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-dm-orange"
                      onClick={() => {
                        onClose();
                        onOpenDonate();
                      }}
                    >
                      Sponsor a Morning Batch
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface StoryModalProps {
  story: StoryItem | null;
  onClose: () => void;
  onOpenDonate: () => void;
}

export function StoryModal({ story, onClose, onOpenDonate }: StoryModalProps) {
  useEscapeClose(Boolean(story), onClose);

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          className="dm-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="storyModalTitle"
        >
          <motion.div
            className="dm-modal-dialog modal-lg-custom"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dm-modal-close"
              onClick={onClose}
              aria-label="Close story"
            >
              <i className="bi bi-x-lg" />
            </button>

            <div style={{ aspectRatio: "16/9", overflow: "hidden", flexShrink: 0 }}>
              <img
                src={story.image}
                alt={story.imageAlt}
                className="w-100 h-100 object-fit-cover"
              />
            </div>

            <div className="dm-modal-body">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{ backgroundColor: "var(--dm-green)" }}
                >
                  {story.mealsServedLabel}
                </span>
                <span className="small text-muted fw-medium">
                  {story.date} · {story.location}
                </span>
              </div>
              <h2 id="storyModalTitle" className="h3 fw-bold mb-3">
                {story.title}
              </h2>
              {story.fullText.map((para, i) => (
                <p key={i} className="mb-3" style={{ fontSize: "0.96rem" }}>
                  {para}
                </p>
              ))}
              <div className="pt-2 d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-dm-orange"
                  onClick={() => {
                    onClose();
                    onOpenDonate();
                  }}
                >
                  Support This Drive
                </button>
                <button
                  type="button"
                  className="btn btn-dm-outline"
                  onClick={onClose}
                >
                  Close Story
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface TaxVolunteerModalProps {
  isOpen: boolean;
  initialTab: "tax" | "volunteer";
  onClose: () => void;
}

export function TaxVolunteerModal({
  isOpen,
  initialTab,
  onClose,
}: TaxVolunteerModalProps) {
  const [tab, setTab] = useState<"tax" | "volunteer">(initialTab);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setTab(initialTab);
    setSent(false);
  }, [initialTab, isOpen]);

  useEscapeClose(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="dm-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="80G Tax Information and Volunteer Portal"
        >
          <motion.div
            className="dm-modal-dialog"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dm-modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              <i className="bi bi-x-lg" />
            </button>

            <div className="px-4 pt-4 pb-3 border-bottom" style={{ backgroundColor: "var(--dm-bg-soft)" }}>
              <h2 className="h4 fw-bold mb-3">
                Transparency &amp; Volunteer Portal
              </h2>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                    tab === "tax" ? "btn-dm-green" : "btn-outline-secondary"
                  }`}
                  onClick={() => setTab("tax")}
                >
                  80G Tax Exemption
                </button>
                <button
                  type="button"
                  className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                    tab === "volunteer" ? "btn-dm-green" : "btn-outline-secondary"
                  }`}
                  onClick={() => setTab("volunteer")}
                >
                  Volunteer Login / Join
                </button>
              </div>
            </div>

            <div className="dm-modal-body">
              {tab === "tax" ? (
                <div>
                  <div className="p-3 rounded-3 mb-3 border" style={{ backgroundColor: "var(--dm-green-soft)" }}>
                    <div className="fw-bold text-brand-green mb-1">
                      <i className="bi bi-patch-check-fill me-2" />
                      50% Tax Deduction Under Section 80G
                    </div>
                    <p className="small mb-0 text-dark">
                      All donations made to {SITE_INFO.legalName} are eligible
                      for tax exemption under Section 80G of the Indian Income
                      Tax Act, 1961.
                    </p>
                  </div>
                  <ul className="list-unstyled small mb-0">
                    <li className="mb-2">
                      <strong>Trust Registration:</strong> {SITE_INFO.regNumber}
                    </li>
                    <li className="mb-2">
                      <strong>Certification:</strong> 12A &amp; 80G Provisional
                      / Active Status
                    </li>
                    <li className="mb-2">
                      <strong>Receipt Dispatch:</strong> Automated digital 80G
                      certificate emailed within 24 hours of verified donation.
                    </li>
                    <li>
                      <strong>Audit Reports:</strong> Annual audited balance
                      sheets shared transparently upon request at{" "}
                      <a href={`mailto:${SITE_INFO.email}`} className="text-brand-green fw-semibold">
                        {SITE_INFO.email}
                      </a>
                      .
                    </li>
                  </ul>
                </div>
              ) : sent ? (
                <div className="text-center py-3">
                  <i className="bi bi-check-circle-fill fs-1 text-brand-green" />
                  <h3 className="h5 fw-bold mt-2">
                    Welcome Aboard!
                  </h3>
                  <p className="small text-muted mb-3">
                    Our volunteer coordinator will send weekend kitchen drive
                    timings and portal access to your email.
                  </p>
                  <button
                    type="button"
                    className="btn btn-dm-green"
                    onClick={onClose}
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <p className="small text-muted mb-3">
                    Join 437+ compassionate volunteers serving weekend meals in
                    Chennai, Madurai, Coimbatore, and Bengaluru.
                  </p>
                  <div className="mb-3">
                    <label htmlFor="volEmail" className="form-label small fw-semibold mb-1">
                      Email Address
                    </label>
                    <input
                      id="volEmail"
                      type="email"
                      required
                      className="form-control"
                      placeholder="volunteer@donatemeal.org"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="volCity" className="form-label small fw-semibold mb-1">
                      Preferred City Hub
                    </label>
                    <select id="volCity" className="form-select" defaultValue="Chennai">
                      <option>Chennai</option>
                      <option>Madurai</option>
                      <option>Coimbatore</option>
                      <option>Kanchipuram</option>
                      <option>Bengaluru</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-dm-orange w-100">
                    Request Volunteer Access
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  useEscapeClose(Boolean(item), onClose);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="dm-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
        >
          <motion.div
            className="dm-modal-dialog modal-lg-custom"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dm-modal-close"
              onClick={onClose}
              aria-label="Close photo preview"
            >
              <i className="bi bi-x-lg" />
            </button>
            <img
              src={item.src}
              alt={item.alt}
              className="w-100 d-block"
              style={{ maxHeight: "74vh", objectFit: "cover" }}
            />
            <div className="p-3 text-center bg-white">
              <p className="mb-0 fw-semibold small text-dark">{item.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
