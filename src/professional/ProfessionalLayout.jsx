import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import BackgroundLayer from './components/BackgroundLayer';
import BuildInitializer from './components/BuildInitializer';
import Navbar from './components/Navbar';
import ScrollProgressBar from './components/About/ScrollProgressBar';
import ResumeModal from './components/ResumeModal';
import ContactModal from './components/ContactModal';
import ProfessionalFooter from './components/ProfessionalFooter';

import Home from './Home';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

import './professional.css';

export default function ProfessionalLayout() {
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const { section } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isInitialScrollDone = useRef(false);

  // Synchronize theme attribute to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Scroll to targeted section when URL has section or changes
  useEffect(() => {
    const target = section || 'home';
    setActiveSection(target);

    // Initial mount or route transition scroll
    const timer = setTimeout(() => {
      if (target === 'home' && !isInitialScrollDone.current) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        isInitialScrollDone.current = true;
        return;
      }

      const elem = document.getElementById(target);
      if (elem) {
        elem.scrollIntoView({ behavior: isInitialScrollDone.current ? 'smooth' : 'auto' });
        isInitialScrollDone.current = true;
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [section]);

  // Synchronize activeSection and browser URL as the user scrolls
  useEffect(() => {
    let scrollTimeout = null;

    const handleScroll = () => {
      const contactElem = document.getElementById('contact');
      const projectsElem = document.getElementById('projects');
      const skillsElem = document.getElementById('skills');
      const aboutElem = document.getElementById('about');
      const vh = window.innerHeight;

      let current = 'home';
      if (contactElem && contactElem.getBoundingClientRect().top <= vh * 0.45) {
        current = 'contact';
      } else if (projectsElem && projectsElem.getBoundingClientRect().top <= vh * 0.45) {
        current = 'projects';
      } else if (skillsElem && skillsElem.getBoundingClientRect().top <= vh * 0.45) {
        current = 'skills';
      } else if (aboutElem && aboutElem.getBoundingClientRect().top <= vh * 0.45) {
        current = 'about';
      } else {
        current = 'home';
      }

      setActiveSection(current);

      // Debounce URL state update to prevent excessive history writes
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const expectedPath = current === 'home' ? '/professional' : `/professional/${current}`;
        if (window.location.pathname.startsWith('/professional') && window.location.pathname !== expectedPath) {
          window.history.replaceState(null, '', expectedPath);
        }
      }, 120);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const targetPath = sectionId === 'home' ? '/professional' : `/professional/${sectionId}`;
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.pathname, navigate]);

  return (
    <div className="professional-theme app-container" data-theme={theme}>
      {/* 2.5px Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 450ms Initial Horizontal Line Sweep Effect */}
      <BuildInitializer />

      {/* Atmospheric Parallax Background with Crossfading sections */}
      <BackgroundLayer activeSection={activeSection} />

      {/* Fixed Top Navbar with Brand, Links, Theme Toggle & Switch Portfolio */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Continuous Multi-Section Professional Portfolio */}
      <div className="portfolio-scroll-container">
        <Home
          onExploreProjects={() => handleNavigate('projects')}
          onContactClick={() => handleNavigate('contact')}
          onScrollToAbout={() => handleNavigate('about')}
        />

        <About
          onOpenContact={() => handleNavigate('contact')}
          onOpenResume={() => setResumeOpen(true)}
        />

        <Skills
          onOpenContact={() => handleNavigate('contact')}
          onOpenResume={() => setResumeOpen(true)}
        />

        <Projects />

        <Contact />
      </div>

      {/* Professional Footer */}
      <ProfessionalFooter onScrollToTop={() => handleNavigate('home')} />

      {/* Modals */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
