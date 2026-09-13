import React, { useState, useRef } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import './Hero.css';

export default function Hero({ onExploreProjects, onContactClick }) {
  const [btnMagnet, setBtnMagnet] = useState({ x: 0, y: 0 });
  const primaryBtnRef = useRef(null);

  const handleMouseMove = (e) => {
    // Check if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!primaryBtnRef.current) return;

    const rect = primaryBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Subtle magnetic attraction (max 5px)
    const deltaX = (e.clientX - centerX) * 0.14;
    const deltaY = (e.clientY - centerY) * 0.14;
    const clampedX = Math.max(-5, Math.min(5, deltaX));
    const clampedY = Math.max(-5, Math.min(5, deltaY));

    setBtnMagnet({ x: clampedX, y: clampedY });
  };

  const handleMouseLeave = () => {
    setBtnMagnet({ x: 0, y: 0 });
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-content-col">
        {/* Intro Tag */}
        <div className="hero-intro-tag">HELLO, I'M</div>

        {/* Main Heading with Mask Reveal */}
        <div className="hero-heading-mask">
          <h1 className="hero-heading">
            <span className="name-first">DINESH</span>
            <span className="name-last">N.</span>
            <span className="heading-cursor" aria-hidden="true" />
          </h1>
        </div>

        {/* Subtitle */}
        <h2 className="hero-subtitle">
          Computer Science Engineering Undergraduate
        </h2>

        {/* Description Bio */}
        <p className="hero-description">
          I'm a passionate developer, problem solver, and curious learner who
          loves turning ideas into real-world solutions. I enjoy working with
          technology, exploring AI and data, and constantly improving
          through new challenges.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta-group">
          {/* Primary CTA with Magnetic Interaction */}
          <button
            ref={primaryBtnRef}
            type="button"
            className="hero-primary-btn"
            onClick={onExploreProjects}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `translate3d(${btnMagnet.x}px, ${btnMagnet.y}px, 0)`
            }}
          >
            <span>View My Projects</span>
            <ArrowRight size={18} className="cta-arrow" />
          </button>

          {/* Secondary CTA */}
          <button
            type="button"
            className="hero-secondary-btn"
            onClick={onContactClick}
          >
            <Mail size={17} className="cta-mail-icon" />
            <span>Get In Touch</span>
          </button>
        </div>
      </div>
    </section>
  );
}
