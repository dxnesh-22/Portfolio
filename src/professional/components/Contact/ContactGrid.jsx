import React, { useRef, useState, useEffect } from 'react';
import { Mail, Github, Linkedin, MapPin, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from './contactData';
import './ContactGrid.css';

export default function ContactGrid() {
  const [inView, setInView] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderIcon = (id) => {
    switch (id) {
      case 'email':
        return <Mail size={20} className="contact-icon-svg" />;
      case 'github':
        return <Github size={20} className="contact-icon-svg" />;
      case 'linkedin':
        return <Linkedin size={20} className="contact-icon-svg" />;
      case 'location':
      default:
        return <MapPin size={20} className="contact-icon-svg" />;
    }
  };

  return (
    <div ref={gridRef} className="contact-grid">
      {CONTACT_INFO.map((item) => {
        const isClickable = Boolean(item.href);
        const CardTag = isClickable ? 'a' : 'div';

        return (
          <CardTag
            key={item.id}
            href={item.href || undefined}
            target={item.isExternal && !item.href?.startsWith('mailto:') ? '_blank' : undefined}
            rel={item.isExternal && !item.href?.startsWith('mailto:') ? 'noopener noreferrer' : undefined}
            className={`contact-card enter-${item.direction} icon-${item.id} ${isClickable ? 'is-link' : ''} ${inView ? 'card-entered' : ''}`}
            style={{ transitionDelay: `${item.staggerDelay}ms` }}
          >
            {/* Blue Icon Container */}
            <div className="contact-card-icon-box">
              {renderIcon(item.id)}
            </div>

            {/* Content info */}
            <div className="contact-card-content">
              <span className="contact-card-category">{item.category}</span>
              <span className="contact-card-value" title={item.value}>
                {item.value}
              </span>
            </div>

            {/* External Arrow Indicator */}
            {isClickable && (
              <ExternalLink size={15} className="contact-card-link-arrow" aria-hidden="true" />
            )}
          </CardTag>
        );
      })}
    </div>
  );
}
