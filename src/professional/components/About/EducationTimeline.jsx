import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, ArrowRight } from 'lucide-react';
import './EducationTimeline.css';

export default function EducationTimeline({ onViewDetails }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`about-glass-card education-card ${isVisible ? 'animated' : ''}`}
    >
      {/* Card Header */}
      <div className="edu-card-header">
        <div className="edu-title-group">
          <GraduationCap size={22} className="edu-cap-icon" />
          <h3 className="edu-title">EDUCATION</h3>
        </div>
        <button
          type="button"
          className="edu-details-link"
          onClick={onViewDetails}
          title="View detailed academic background"
        >
          <span>View Details</span>
          <ArrowRight size={14} className="details-arrow" />
        </button>
      </div>

      {/* Timeline Container */}
      <div className="edu-timeline-container">
        {/* Animated Drawing Vertical Track */}
        <div className="edu-timeline-line" />

        {/* Milestone 1: College / Current */}
        <div className="edu-item item-1">
          <div className="edu-node" />
          <div className="edu-content">
            <div className="edu-year-row">
              <span className="edu-year">2023 – 2027</span>
              <span className="edu-badge-current">Current</span>
            </div>
            <h4 className="edu-degree">B.E. Computer Science Engineering</h4>
            <p className="edu-institution">Velammal Engineering College, Chennai</p>
            <p className="edu-university">Anna University</p>
            <div className="edu-grade-highlight">
              CGPA: <strong>8.28</strong> (Till 5th Semester)
            </div>
          </div>
        </div>

        {/* Milestone 2: School */}
        <div className="edu-item item-2">
          <div className="edu-node" />
          <div className="edu-content">
            <div className="edu-year-row">
              <span className="edu-year">2022 – 2023</span>
            </div>
            <h4 className="edu-degree">Higher Secondary (12th Grade)</h4>
            <p className="edu-institution">St. Mary's Anglo-Indian Higher Secondary School</p>
            <p className="edu-university">State Board</p>
            <div className="edu-grade-highlight">
              Percentage: <strong>84.67%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
