import React, { useEffect, useState } from 'react';
import './BackgroundLayer.css';

export default function BackgroundLayer({ activeSection = 'home' }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorLight, setCursorLight] = useState({ x: -1000, y: -1000 });
  const [blends, setBlends] = useState({ home: 1, about: 0, skills: 0, projects: 0, contact: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const xOffset = (e.clientX / innerWidth - 0.5) * 5;
      const yOffset = (e.clientY / innerHeight - 0.5) * 5;

      targetX = xOffset;
      targetY = yOffset;

      setCursorLight({ x: e.clientX, y: e.clientY });
    };

    const animateParallax = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setMousePos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(animateParallax);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Smooth scroll-driven background crossfade across Home, About, Skills, Projects, and Contact
  useEffect(() => {
    const handleScroll = () => {
      const aboutElement = document.getElementById('about');
      const skillsElement = document.getElementById('skills');
      const projectsElement = document.getElementById('projects');
      const contactElement = document.getElementById('contact');
      const vh = window.innerHeight;

      let aboutProgress = 0;
      if (aboutElement) {
        const rect = aboutElement.getBoundingClientRect();
        aboutProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
      }

      let skillsProgress = 0;
      if (skillsElement) {
        const rect = skillsElement.getBoundingClientRect();
        skillsProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
      }

      let projectsProgress = 0;
      if (projectsElement) {
        const rect = projectsElement.getBoundingClientRect();
        projectsProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
      }

      let contactProgress = 0;
      if (contactElement) {
        const rect = contactElement.getBoundingClientRect();
        contactProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
      }

      setBlends({
        home: Math.max(0, 1 - aboutProgress),
        about: aboutProgress * (1 - skillsProgress),
        skills: skillsProgress * (1 - projectsProgress),
        projects: projectsProgress * (1 - contactProgress),
        contact: contactProgress
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  return (
    <div className="background-canvas" aria-hidden="true">
      {/* Parallax Background Container */}
      <div 
        className="bg-image-wrapper"
        style={{
          transform: `translate3d(${-mousePos.x}px, ${-mousePos.y}px, 0) scale(1.02)`
        }}
      >
        {/* Home Background Asset */}
        <div 
          className="bg-image-asset home-bg" 
          style={{ opacity: blends.home }}
        />

        {/* About Background Asset */}
        <div 
          className="bg-image-asset about-bg" 
          style={{ opacity: blends.about }}
        />

        {/* Skills Background Asset */}
        <div 
          className="bg-image-asset skills-bg" 
          style={{ opacity: blends.skills }}
        />

        {/* Projects Background Asset */}
        <div 
          className="bg-image-asset projects-bg" 
          style={{ opacity: blends.projects }}
        />

        {/* Contact Background Asset */}
        <div 
          className="bg-image-asset contact-bg" 
          style={{ opacity: blends.contact }}
        />
      </div>

      {/* Atmospheric Overlays */}
      <div 
        className="bg-gradient-overlay home-overlay" 
        style={{ opacity: blends.home }}
      />
      <div 
        className="bg-gradient-overlay about-overlay" 
        style={{ opacity: blends.about }}
      />
      <div 
        className="bg-gradient-overlay skills-overlay" 
        style={{ opacity: blends.skills }}
      />
      <div 
        className="bg-gradient-overlay projects-overlay" 
        style={{ opacity: blends.projects }}
      />
      <div 
        className="bg-gradient-overlay contact-overlay" 
        style={{ opacity: blends.contact }}
      />

      {/* Ambient Pulse Glow */}
      <div 
        className="laptop-ambient-pulse" 
        style={{ opacity: (blends.home + blends.skills * 0.7 + blends.projects * 0.5 + blends.contact * 0.6) * 0.22 }}
      />

      {/* Ambient Cursor Glow */}
      <div 
        className="cursor-follower-glow"
        style={{
          transform: `translate3d(${cursorLight.x}px, ${cursorLight.y}px, 0)`
        }}
      />
    </div>
  );
}
