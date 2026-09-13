import React, { useRef, useState, useEffect } from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import './SkillsBottomBar.css';

export default function SkillsBottomBar({ onOpenContact }) {
  const [inView, setInView] = useState(false);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Subtle magnetic movement on button (max 5px)
  const handleBtnMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setBtnOffset({ x, y });
  };

  const handleBtnMouseLeave = () => {
    setBtnOffset({ x: 0, y: 0 });
  };

  return (
    <div ref={barRef} className={`skills-bottom-cta-bar ${inView ? 'cta-in-view' : ''}`}>
      {/* Left: Continuous Improvement */}
      <div className="cta-left-group">
        <div className="cta-metric-icon-box">
          <TrendingUp size={22} className="cta-metric-icon" />
        </div>
        <div className="cta-title-wrap">
          <span className="cta-title-line">Continuous</span>
          <span className="cta-title-line">Improvement</span>
        </div>
      </div>

      {/* Subtle Vertical Divider */}
      <div className="cta-vertical-divider" aria-hidden="true" />

      {/* Center: Philosophy & Motto */}
      <div className="cta-center-group">
        <p className="cta-narrative-text">
          Always learning, building, and improving through practical experience.
        </p>
        <div className="cta-motto-row">
          <span className="cta-motto-text">LEARN / BUILD / IMPROVE</span>
          <div className="cta-accent-dot" aria-hidden="true" />
        </div>
      </div>

      {/* Right: Connect / CTA Button */}
      <div className="cta-right-group">
        <button
          type="button"
          className="cta-action-button"
          onClick={onOpenContact}
          onMouseMove={handleBtnMouseMove}
          onMouseLeave={handleBtnMouseLeave}
          style={{
            transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`
          }}
          aria-label="Let's Build Something Together"
        >
          <span className="cta-btn-text">Let's Build Something Together</span>
          <ArrowRight size={16} className="cta-btn-arrow" />
        </button>
      </div>
    </div>
  );
}
