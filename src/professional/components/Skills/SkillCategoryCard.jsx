import React, { useRef, useState, useEffect } from 'react';
import SkillTile from './SkillTile';
import './SkillCategoryCard.css';

export default function SkillCategoryCard({
  number,
  title,
  icon: CategoryIcon,
  skills,
  description,
  direction = 'up', // 'left' | 'up' | 'right'
  staggerDelay = 0
}) {
  const [inView, setInView] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  const cardRef = useRef(null);

  // Scroll entrance observer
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

  // Desktop subtle 3D tilt (max 1.5 deg, 2-3px trans)
  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -1.2;
    const rotateY = ((x - centerX) / centerX) * 1.2;
    const transX = ((x - centerX) / centerX) * 2;
    const transY = ((y - centerY) / centerY) * 2;

    setTilt({ rotateX, rotateY, transX, transY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  };

  return (
    <div
      ref={cardRef}
      className={`skill-category-card enter-${direction} ${inView ? 'card-entered' : ''}`}
      style={{
        transitionDelay: `${staggerDelay}ms`,
        transform: inView 
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.transX}px, ${tilt.transY}px, 0)` 
          : undefined
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle Traveling Border Glow Effect */}
      <div className="card-border-glow" aria-hidden="true" />

      {/* Card Header: Icon + Title + Number */}
      <div className="category-card-header">
        <div className="category-title-wrapper">
          <div className="category-icon-box">
            <CategoryIcon size={18} className="category-header-icon" />
          </div>
          <h3 className="category-card-title">{title}</h3>
        </div>
        <span className="category-number">{number}</span>
      </div>

      {/* Skills Tiles Container */}
      <div className="category-tiles-container">
        {skills.map((skill, idx) => (
          <SkillTile
            key={skill.name}
            name={skill.name}
            icon={skill.icon}
            animationType={skill.anim}
            staggerIndex={idx}
            inView={inView}
          />
        ))}
      </div>

      {/* Bottom Description */}
      <div className="category-card-footer">
        <p className="category-description">{description}</p>
      </div>
    </div>
  );
}
