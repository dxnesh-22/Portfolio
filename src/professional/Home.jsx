import React from 'react';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import ScrollIndicator from './components/ScrollIndicator';

export default function Home({ onExploreProjects, onContactClick, onScrollToAbout }) {
  return (
    <section id="home" className="portfolio-section home-section">
      <div className="hero-wrapper">
        <div className="hero-main-area">
          <Hero
            onExploreProjects={onExploreProjects}
            onContactClick={onContactClick}
          />
        </div>

        <div className="hero-bottom-area">
          <Statistics />
          <ScrollIndicator onClick={onScrollToAbout} />
        </div>
      </div>
    </section>
  );
}
