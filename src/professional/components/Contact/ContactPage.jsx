import React, { useState, useEffect, useRef } from 'react';
import ContactHero from './ContactHero';
import ContactGrid from './ContactGrid';
import OpportunitySection from './OpportunitySection';
import BottomQuoteCard from './BottomQuoteCard';
import ContactForm from './ContactForm';
import './ContactPage.css';

export default function ContactPage() {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const containerRef = useRef(null);

  useEffect(() => {
    // Disable mouse ambient glow on touch or coarse pointer devices
    const isTouch = window.matchMedia('(hover: none) or (pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    };

    const handleMouseLeave = () => {
      setMousePos({ x: -1000, y: -1000 });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove, { passive: true });
      container.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="contact-container">
      {/* Soft Blue Radial Ambient Cursor Light */}
      <div
        className="contact-mouse-ambient"
        style={{
          transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`
        }}
        aria-hidden="true"
      />

      {/* Two-Column Responsive Layout */}
      <div className="contact-two-column-layout">
        {/* Left Column */}
        <div className="contact-left-column">
          <ContactHero />
          <ContactGrid />
          <OpportunitySection />
          
          {/* Desktop-only Quote Placement */}
          <div className="quote-desktop-wrapper">
            <BottomQuoteCard />
          </div>
        </div>

        {/* Right Column */}
        <div className="contact-right-column">
          <ContactForm />

          {/* Mobile-only Quote Placement (ordered below form) */}
          <div className="quote-mobile-wrapper">
            <BottomQuoteCard />
          </div>
        </div>
      </div>
    </div>
  );
}
