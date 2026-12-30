"use client";

import React from "react";
import { PROGRAMS_LIST, ProgramItem, SITE_MEDIA } from "@/data/siteData";
import {
  FestivalMealIcon,
  FoodVanIcon,
  RationKitIcon,
  ReliefBoxIcon,
} from "./BrandIcons";
import Reveal from "./Reveal";

function renderProgramIcon(icon: ProgramItem["icon"]) {
  switch (icon) {
    case "ration":
      return <RationKitIcon size={48} />;
    case "van":
      return <FoodVanIcon size={48} />;
    case "festival":
      return <FestivalMealIcon size={48} />;
    case "relief":
      return <ReliefBoxIcon size={48} />;
  }
}

export default function ProgramsSection() {
  return (
    <section id="programs" className="section-block">
      <div className="container">
        <Reveal className="text-center mb-5">
          <h2 className="section-heading">
            Programs We <span className="text-brand-green">Offer</span>
          </h2>
          <p className="section-lead">
            From daily mobile lunch vans to monthly dry ration kits and festival
            Anna Dhanam drives, every initiative is crafted for lasting dignity.
          </p>
        </Reveal>

        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Portrait Image */}
          <div className="col-lg-5">
            <Reveal>
              <div className="programs-portrait-wrap">
                <img
                  src={SITE_MEDIA.programsPortrait}
                  alt={SITE_MEDIA.programsPortraitAlt}
                />
              </div>
            </Reveal>
          </div>

          {/* Right 2x2 Initiatives Grid */}
          <div className="col-lg-7">
            <div className="row g-3 g-md-4">
              {PROGRAMS_LIST.map((item, idx) => (
                <div className="col-sm-6" key={item.id}>
                  <Reveal delay={idx * 0.08} className="h-100">
                    <div className="program-item-card">
                      <div className="program-icon-box">
                        {renderProgramIcon(item.icon)}
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
