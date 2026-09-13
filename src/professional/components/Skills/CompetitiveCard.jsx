import React, { useRef, useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import { IconSkillRack, IconLeetCode } from './SkillIcons';
import './CompetitiveCard.css';

export default function CompetitiveCard({
  number = '06',
  title = 'Competitive Programming',
  description = 'Practice. Improve. Solve. Repeat.',
  direction = 'right',
  staggerDelay = 200
}) {
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState({ skillrack: 0, leetcode: 0 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  const cardRef = useRef(null);

  // Viewport Intersection Observer & Counter Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Smooth Count-Up Animation (0 -> 600+ and 0 -> 80+)
  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCounts({ skillrack: 600, leetcode: 80 });
      return;
    }

    const duration = 1200; // 1.2 seconds
    const startTime = performance.now();

    let animationFrameId;

    const updateCounters = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts({
        skillrack: Math.round(eased * 600),
        leetcode: Math.round(eased * 80)
      });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCounters);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounters);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [inView]);

  // Desktop subtle 3D tilt (max 1.5 deg, 2-3px trans)
  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -1.2;
    const rotateY = ((x - centerX) / centerX) * 1.2;
    const transX = ((x - centerX) / centerX) * 2;
    const transY = ((y - centerY) / centerY) * 2;

    setTilt({ rotateX, rotateY, transX, transY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  };

  return (
    <div
      ref={cardRef}
      className={`competitive-card enter-${direction} ${inView ? 'card-entered' : ''}`}
      style={{
        transitionDelay: `${staggerDelay}ms`,
        transform: inView 
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.transX}px, ${tilt.transY}px, 0)` 
          : undefined
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle Traveling Border Glow Effect */}
      <div className="card-border-glow" aria-hidden="true" />

      {/* Card Header */}
      <div className="competitive-card-header">
        <div className="competitive-title-wrapper">
          <div className="competitive-icon-box">
            <Trophy size={18} className="trophy-header-icon" />
          </div>
          <h3 className="competitive-card-title">{title}</h3>
        </div>
        <span className="competitive-number">{number}</span>
      </div>

      {/* Two Prominent Achievement Tiles */}
      <div className="competitive-tiles-row">
        {/* SkillRack Tile */}
        <div className="cp-platform-tile">
          <div className="cp-tile-icon-wrap">
            <div className="cp-icon-glow" aria-hidden="true" />
            <IconSkillRack className="cp-tech-icon" />
          </div>
          <div className="cp-platform-info">
            <span className="cp-platform-name">SkillRack</span>
            <div className="cp-metric-badge">
              <span className="cp-metric-number">{counts.skillrack}+</span>
              <span className="cp-metric-label">problems</span>
            </div>
          </div>
        </div>

        {/* LeetCode Tile */}
        <div className="cp-platform-tile">
          <div className="cp-tile-icon-wrap">
            <div className="cp-icon-glow" aria-hidden="true" />
            <IconLeetCode className="cp-tech-icon" />
          </div>
          <div className="cp-platform-info">
            <span className="cp-platform-name">LeetCode</span>
            <div className="cp-metric-badge">
              <span className="cp-metric-number">{counts.leetcode}+</span>
              <span className="cp-metric-label">problems</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="competitive-card-footer">
        <p className="competitive-description">{description}</p>
      </div>
    </div>
  );
}
