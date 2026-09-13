import React from 'react';
import SkillsPage from './components/Skills/SkillsPage';

export default function Skills({ onOpenContact, onOpenResume }) {
  return (
    <section id="skills" className="portfolio-section skills-section">
      <SkillsPage
        onOpenContact={onOpenContact}
        onOpenResume={onOpenResume}
      />
    </section>
  );
}
