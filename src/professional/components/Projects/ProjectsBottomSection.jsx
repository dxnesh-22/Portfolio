import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import './ProjectsBottomSection.css';

export default function ProjectsBottomSection({ onOpenContact }) {
  const [inView, setInView] = useState(false);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Subtle magnetic movement on button (max 4px on desktop)
  const handleBtnMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
    setBtnOffset({ x, y });
  };

  const handleBtnMouseLeave = () => {
    setBtnOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={sectionRef}
      className={`projects-closing-section ${inView ? 'closing-in-view' : ''}`}
    >
      <div className="closing-content-box">
        <div className="closing-sparkle-wrap">
          <Sparkles size={20} className="closing-sparkle-icon" />
        </div>

        <div className="closing-text-wrap">
          <h4 className="closing-heading">More projects are on the way.</h4>
          <p className="closing-subtext">
            Building, learning, and improving one project at a time.
          </p>
        </div>

        <button
          type="button"
          className="closing-cta-button"
          onClick={onOpenContact}
          onMouseMove={handleBtnMouseMove}
          onMouseLeave={handleBtnMouseLeave}
          style={{
            transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`
          }}
          aria-label="Let's Build Something Together"
        >
          <span>Let's Build Something Together</span>
          <ArrowRight size={15} className="closing-btn-arrow" />
        </button>
      </div>
    </div>
  );
}
