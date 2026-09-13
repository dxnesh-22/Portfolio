import React, { useEffect, useRef, useState } from 'react';
import { Code } from 'lucide-react';
import './SkillsHeader.css';

export default function SkillsHeader() {
  const [inView, setInView] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={headerRef} className={`skills-intro-area ${inView ? 'animate-in' : ''}`}>
      {/* Left Column: Eyebrow & Mask Reveal Heading */}
      <div className="skills-intro-left">
        <div className="skills-eyebrow-wrapper">
          <span className="skills-eyebrow">MY SKILLS</span>
        </div>

        <div className="skills-heading-container">
          <div className="mask-line mask-line-1">
            <h2 className="heading-text heading-white">Tools &amp; Technologies</h2>
          </div>
          <div className="mask-line mask-line-2">
            <h2 className="heading-text heading-accent">I Work With</h2>
          </div>
        </div>
      </div>

      {/* Center Column: Description & Sub-tagline with Divider */}
      <div className="skills-intro-center">
        <div className="intro-divider" aria-hidden="true" />
        <div className="intro-copy-content">
          <p className="skills-description">
            A combination of technical knowledge, practical experience, and continuous learning helps me turn ideas into impactful solutions.
          </p>
          <div className="skills-tagline-group">
            <span className="skills-sub-motto">LEARN / BUILD / SOLVE / IMPROVE</span>
            <div className="skills-accent-line" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Right Column: Philosophy Glass Card */}
      <div className="skills-intro-right">
        <div className="philosophy-glass-card">
          <div className="philosophy-icon-badge">
            <Code size={20} className="philosophy-icon" strokeWidth={2.4} />
          </div>
          <p className="philosophy-text">
            Consistent learning today, greater impact tomorrow.
          </p>
        </div>
      </div>
    </div>
  );
}
