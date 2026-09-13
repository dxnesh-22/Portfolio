import React, { useRef, useState, useEffect } from 'react';
import { ExternalLink, Github, Package, Bot, Utensils } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const [inView, setInView] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  const cardRef = useRef(null);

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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Subtle 3D perspective tilt (max 1 deg, 2px trans on desktop)
  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -1.0;
    const rotateY = ((x - centerX) / centerX) * 1.0;
    const transX = ((x - centerX) / centerX) * 2;
    const transY = ((y - centerY) / centerY) * 2;

    setTilt({ rotateX, rotateY, transX, transY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  };

  const renderProjectIcon = () => {
    switch (project.iconType) {
      case 'bot':
        return <Bot size={18} className="project-type-icon" />;
      case 'utensils':
        return <Utensils size={18} className="project-type-icon" />;
      case 'box':
      default:
        return <Package size={18} className="project-type-icon" />;
    }
  };

  return (
    <div
      ref={cardRef}
      className={`project-card enter-${project.direction} ${inView ? 'card-entered' : ''}`}
      style={{
        transitionDelay: `${project.staggerDelay}ms`,
        transform: inView
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.transX}px, ${tilt.transY}px, 0)`
          : undefined
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Traveling Ambient Border Glow */}
      <div className="project-border-glow" aria-hidden="true" />

      {/* Top Number Badge */}
      <div className="project-top-row">
        <span className="project-number-badge">{project.number}</span>
      </div>

      {/* Laptop Screenshot Thumbnail Container */}
      <a
        href={project.projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-image-frame"
        aria-label={`View ${project.title} on GitHub`}
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          className="project-thumbnail-img"
          loading="eager"
          decoding="async"
        />
        <div className="image-ambient-shimmer" aria-hidden="true" />
      </a>

      {/* Card Content Area (fills remaining space) */}
      <div className="project-card-content">
        {/* Title & Subtitle Row */}
        <div className="project-title-group">
          <div className="project-title-header">
            <div className="project-icon-box">
              {renderProjectIcon()}
            </div>
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-title-link"
              aria-label={`View ${project.title} on GitHub`}
            >
              <h3 className="project-title-text">{project.title}</h3>
            </a>
          </div>
          <span className="project-subtitle-text">{project.subtitle}</span>
        </div>

        {/* Description */}
        <p className="project-description-text">
          {project.description}
        </p>

        {/* Technology Pills */}
        <div className="project-tech-pills-row">
          {project.technologies.map((tech) => (
            <span key={tech} className="project-tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Actions Row */}
      <div className="project-card-footer">
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-link view-link"
          aria-label={`View live project for ${project.title}`}
        >
          <span>View Project</span>
          <ExternalLink size={14} className="action-link-icon" />
        </a>

        <div className="action-divider" aria-hidden="true" />

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-link github-link"
          aria-label={`View source code on GitHub for ${project.title}`}
        >
          <Github size={15} className="github-icon" />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  );
}
