import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import FreeStyleFooter from './components/FreeStyleFooter';

import Home from './Home';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

export default function FreeStyleLayout() {
  const [activeSection, setActiveSection] = useState('home');
  const { section } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isInitialScrollDone = useRef(false);

  // Scroll to targeted section when URL changes
  useEffect(() => {
    const target = section || 'home';
    setActiveSection(target);

    const timer = setTimeout(() => {
      if (target === 'home' && !isInitialScrollDone.current) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        isInitialScrollDone.current = true;
        return;
      }

      const elem = document.getElementById(target);
      if (elem) {
        elem.scrollIntoView({ behavior: isInitialScrollDone.current ? 'smooth' : 'auto', block: 'start' });
        isInitialScrollDone.current = true;
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [section]);

  // Sync scroll position with activeSection and browser address bar
  useEffect(() => {
    let scrollTimeout = null;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + windowHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const contactEl = document.getElementById('contact');
      const projectsEl = document.getElementById('projects');
      const skillsEl = document.getElementById('skills');
      const aboutEl = document.getElementById('about');

      let current = 'home';
      if (contactEl && contactEl.getBoundingClientRect().top <= windowHeight * 0.55 && contactEl.getBoundingClientRect().bottom >= windowHeight * 0.2) {
        current = 'contact';
      } else if (projectsEl && projectsEl.getBoundingClientRect().top <= windowHeight * 0.55 && projectsEl.getBoundingClientRect().bottom >= windowHeight * 0.2) {
        current = 'projects';
      } else if (skillsEl && skillsEl.getBoundingClientRect().top <= windowHeight * 0.55 && skillsEl.getBoundingClientRect().bottom >= windowHeight * 0.2) {
        current = 'skills';
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= windowHeight * 0.55 && aboutEl.getBoundingClientRect().bottom >= windowHeight * 0.2) {
        current = 'about';
      } else {
        current = 'home';
      }

      setActiveSection(current);

      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const expectedPath = current === 'home' ? '/freestyle' : `/freestyle/${current}`;
        if (window.location.pathname.startsWith('/freestyle') && window.location.pathname !== expectedPath) {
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
    const targetPath = sectionId === 'home' ? '/freestyle' : `/freestyle/${sectionId}`;
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.pathname, navigate]);

  return (
    <div className="freestyle-theme relative min-h-screen w-full max-w-[100vw] bg-[#03050d] text-white overflow-x-hidden select-none font-sans scroll-smooth">
      {/* Top Fixed Frosted Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Multi-Section Showcase */}
      <div className="relative z-10 w-full min-h-screen">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      {/* Free Style Footer */}
      <FreeStyleFooter onScrollToTop={() => handleNavigate('home')} />
    </div>
  );
}
