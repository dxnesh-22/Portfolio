import React, { useRef, useState, useEffect } from 'react';
import { Users, Briefcase, Laptop, MessageSquare } from 'lucide-react';
import { OPPORTUNITY_ITEMS } from './contactData';
import './OpportunitySection.css';

export default function OpportunitySection() {
  const [inView, setInView] = useState(false);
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

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'users':
        return <Users size={16} />;
      case 'briefcase':
        return <Briefcase size={16} />;
      case 'laptop':
        return <Laptop size={16} />;
      case 'chat':
      default:
        return <MessageSquare size={16} />;
    }
  };

  return (
    <div ref={sectionRef} className="opportunity-section">
      {/* Header with blue accent bar */}
      <div className="opportunity-header">
        <h3 className="opportunity-title">Let's build something great!</h3>
        <span className="opportunity-accent-line" aria-hidden="true" />
      </div>

      {/* 4 Opportunity Indicator Items */}
      <div className="opportunity-items-grid">
        {OPPORTUNITY_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`opportunity-item ${inView ? 'item-entered' : ''}`}
            style={{ transitionDelay: `${item.staggerDelay}ms` }}
          >
            <div className="opportunity-icon-wrap">
              {renderIcon(item.icon)}
            </div>
            <div className="opportunity-text-group">
              <span className="opportunity-text-title">{item.title}</span>
              <span className="opportunity-text-subtitle">{item.subtitle}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
