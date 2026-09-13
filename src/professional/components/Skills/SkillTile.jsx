import React from 'react';
import './SkillTile.css';

export default function SkillTile({ 
  name, 
  icon: IconComponent, 
  animationType = 'scale',
  staggerIndex = 0,
  inView = true
}) {
  return (
    <div 
      className={`skill-tile anim-${animationType} ${inView ? 'tile-visible' : ''}`}
      style={{
        transitionDelay: `${staggerIndex * 60}ms`
      }}
      tabIndex={0}
      role="article"
      aria-label={name}
    >
      <div className="tile-icon-wrapper">
        <div className="tile-icon-glow" aria-hidden="true" />
        <IconComponent className="skill-tech-icon" />
      </div>
      <span className="skill-tile-name">{name}</span>
    </div>
  );
}
