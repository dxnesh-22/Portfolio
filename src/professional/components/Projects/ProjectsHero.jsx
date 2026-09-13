import React, { useRef, useState, useEffect } from 'react';
import { Code, Database, Lightbulb } from 'lucide-react';
import './ProjectsHero.css';

export default function ProjectsHero() {
  const [inView, setInView] = useState(false);
  const [metrics, setMetrics] = useState({ projects: 0, tech: 0 });
  const heroRef = useRef(null);

  // Viewport Intersection Observer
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

  // Smooth Count-Up Animation (0 -> 2+ and 0 -> 4+)
  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setMetrics({ projects: 2, tech: 4 });
      return;
    }

    const duration = 1000;
    const startTime = performance.now();
    let animationFrameId;

    const animateCounters = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setMetrics({
        projects: Math.round(eased * 2),
        tech: Math.round(eased * 4)
      });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateCounters);
      }
    };

    animationFrameId = requestAnimationFrame(animateCounters);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [inView]);

  return (
    <div ref={heroRef} className={`projects-hero ${inView ? 'hero-in-view' : ''}`}>
      {/* Left Column: Eyebrow + Mask Reveal Heading + Subtitle */}
      <div className="projects-hero-left">
        <div className="projects-eyebrow-wrap">
          <span className="projects-eyebrow">MY PROJECTS</span>
        </div>

        <div className="projects-heading-mask">
          <h1 className="projects-heading">
            <span className="heading-text-white">Ideas into </span>
            <span className="heading-text-electric">Impact</span>
          </h1>
        </div>

        <p className="projects-narrative-subtitle">
          A collection of projects that reflect my curiosity, problem-solving mindset, and passion for building real-world solutions.
        </p>
      </div>

      {/* Right Column: Three Summary Statistics */}
      <div className="projects-hero-right">
        <div className="projects-stats-cluster">
          {/* Stat 1: 02+ Projects Completed */}
          <div className="project-stat-item">
            <div className="stat-icon-wrap">
              <Code size={24} className="stat-tech-icon" strokeWidth={2.2} />
            </div>
            <div className="stat-text-col">
              <span className="stat-value">{metrics.projects}+</span>
              <span className="stat-label">Projects<br />Completed</span>
            </div>
          </div>

          <div className="stat-hairline-divider" aria-hidden="true" />

          {/* Stat 2: 04+ Technologies Used */}
          <div className="project-stat-item">
            <div className="stat-icon-wrap">
              <Database size={24} className="stat-tech-icon" strokeWidth={2.2} />
            </div>
            <div className="stat-text-col">
              <span className="stat-value">{metrics.tech}+</span>
              <span className="stat-label">Technologies<br />Used</span>
            </div>
          </div>

          <div className="stat-hairline-divider" aria-hidden="true" />

          {/* Stat 3: Real-World Problem Solving Focus */}
          <div className="project-stat-item">
            <div className="stat-icon-wrap">
              <Lightbulb size={24} className="stat-tech-icon" strokeWidth={2.2} />
            </div>
            <div className="stat-text-col">
              <span className="stat-value text-focus">Real-World</span>
              <span className="stat-label">Problem Solving<br />Focus</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
