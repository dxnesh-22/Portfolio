import React, { useRef, useState, useEffect } from 'react';
import './ContactHero.css';

export default function ContactHero() {
  const [inView, setInView] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={heroRef} className="contact-hero-container">
      {/* Eyebrow */}
      <div className="contact-eyebrow-wrapper">
        <span className={`contact-eyebrow ${inView ? 'revealed' : ''}`}>
          LET'S CONNECT
        </span>
      </div>

      {/* Mask Reveal Heading */}
      <h1 className="contact-heading-group">
        <span className="contact-mask-line">
          <span 
            className={`contact-heading-text ${inView ? 'revealed' : ''}`}
            style={{ transitionDelay: '80ms' }}
          >
            Have an idea or
          </span>
        </span>
        <span className="contact-mask-line">
          <span 
            className={`contact-heading-text electric-accent ${inView ? 'revealed' : ''}`}
            style={{ transitionDelay: '180ms' }}
          >
            opportunity&nbsp;
          </span>
          <span 
            className={`contact-heading-text ${inView ? 'revealed' : ''}`}
            style={{ transitionDelay: '260ms' }}
          >
            in mind?
          </span>
        </span>
      </h1>

      {/* Description Narrative */}
      <div className="contact-description-wrapper">
        <p className={`contact-description ${inView ? 'revealed' : ''}`}>
          I'm always open to discussing new projects, collaboration opportunities, internships, or just a tech conversation. Let's connect and turn ideas into something meaningful.
        </p>
      </div>
    </div>
  );
}
