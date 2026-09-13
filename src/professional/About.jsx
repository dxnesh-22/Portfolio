import React from 'react';
import AboutPage from './components/About/AboutPage';

export default function About({ onOpenContact, onOpenResume }) {
  return (
    <section id="about" className="portfolio-section about-section">
      <AboutPage
        onOpenContact={onOpenContact}
        onOpenResume={onOpenResume}
      />
    </section>
  );
}
