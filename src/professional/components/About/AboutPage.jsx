import React from 'react';
import EducationTimeline from './EducationTimeline';
import LocationCard from './LocationCard';
import InfoCardsGrid from './InfoCardsGrid';
import AboutStatsBar from './AboutStatsBar';
import './AboutPage.css';

export default function AboutPage({ onOpenContact, onOpenResume }) {
  return (
    <div className="about-page-container">

      {/* Main Two-Column Section */}
      <section className="about-main-section">
        {/* Left Column: Heading & Narrative */}
        <div className="about-left-col">
          <span className="about-eyebrow">ABOUT ME</span>

          <div className="about-heading-mask">
            <h1 className="about-heading">
              <span className="heading-line-1">Building solutions</span>
              <span className="heading-line-2">
                <span className="text-white">for a better</span>
                <span className="text-accent">tomorrow.</span>
              </span>
            </h1>
          </div>

          <div className="about-heading-line-accent" aria-hidden="true" />

          <div className="about-bio-text">
            <p>
              Hello! I’m Dinesh N., a passionate developer, problem solver, and curious learner who loves turning ideas into real-world solutions. I enjoy working with technology, exploring AI and data, and constantly improving through new challenges.
            </p>
            <p>
              I believe in consistency, creativity, and the power of continuous learning. My goal is to contribute to meaningful projects, gain real-world experience, and grow into a well-rounded engineer who creates impact.
            </p>
          </div>
        </div>

        {/* Right Column: Education Timeline & Location Cards */}
        <div className="about-right-col">
          <EducationTimeline onViewDetails={onOpenResume} />
          <LocationCard />
        </div>
      </section>

      {/* Four Information Cards Grid */}
      <InfoCardsGrid />

      {/* Bottom Statistics Bar */}
      <AboutStatsBar />
    </div>
  );
}
