import React, { useEffect, useRef, useState } from 'react';
import { Target, Code2, Heart, Rocket } from 'lucide-react';
import './InfoCardsGrid.css';

const INTERESTS = [
  'AI / Machine Learning',
  'Data Analysis',
  'Software Development',
  'Problem Solving',
  'Exploring New Technologies'
];

const VALUES = [
  'Consistency',
  'Curiosity',
  'Continuous Learning',
  'Creativity',
  'Real-World Impact'
];

const CURRENTLY = [
  'Improving DSA and problem solving skills',
  'Building personal projects',
  'Exploring AI and data engineering',
  'Preparing for placement opportunities'
];

export default function InfoCardsGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const gridRef = useRef(null);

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

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={gridRef} 
      className={`info-cards-grid ${isVisible ? 'visible' : ''}`}
    >
      {/* Card 1: MY GOAL */}
      <div className="about-glass-card info-card card-goal">
        <div className="info-card-header">
          <div className="info-icon-box cyan">
            <Target size={18} />
          </div>
          <h4 className="info-card-title">MY GOAL</h4>
        </div>
        <p className="goal-desc">
          To contribute to innovative projects, learn from real-world experiences, and grow as a developer who creates meaningful impact.
        </p>
      </div>

      {/* Card 2: INTERESTS */}
      <div className="about-glass-card info-card card-interests">
        <div className="info-card-header">
          <div className="info-icon-box blue">
            <Code2 size={18} />
          </div>
          <h4 className="info-card-title">INTERESTS</h4>
        </div>
        <div className="pills-wrap">
          {INTERESTS.map((item, idx) => (
            <span key={idx} className="interactive-pill">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Card 3: VALUES */}
      <div className="about-glass-card info-card card-values">
        <div className="info-card-header">
          <div className="info-icon-box heart-box">
            <Heart size={18} className="heart-svg" />
          </div>
          <h4 className="info-card-title">VALUES</h4>
        </div>
        <div className="pills-wrap">
          {VALUES.map((val, idx) => (
            <span key={idx} className="interactive-pill">
              {val}
            </span>
          ))}
        </div>
      </div>

      {/* Card 4: CURRENTLY */}
      <div className="about-glass-card info-card card-currently">
        <div className="info-card-header">
          <div className="info-icon-box cyan">
            <Rocket size={18} />
          </div>
          <h4 className="info-card-title">CURRENTLY</h4>
        </div>
        <ul className="currently-list">
          {CURRENTLY.map((item, idx) => (
            <li key={idx} className="currently-item" style={{ animationDelay: `${0.4 + idx * 0.1}s` }}>
              <span className="currently-ring-indicator" />
              <span className="currently-text">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
