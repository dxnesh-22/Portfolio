import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Menu, X, ArrowLeft } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ 
  activeSection = 'home', 
  onNavigate, 
  theme = 'dark', 
  onToggleTheme,
  onOpenResume 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    if (onNavigate) onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Left: Brand Identity */}
        <a 
          href="#home" 
          className="navbar-brand" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
        >
          <div className="brand-logo-text">
            <span className="brand-name">DINESH.</span>
            <span className="brand-accent">N</span>
          </div>
          <span className="brand-subtitle">CSE UNDERGRADUATE</span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="navbar-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="nav-item">
                  <button
                    type="button"
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => handleNavClick(link.id)}
                  >
                    {link.label}
                    {isActive && <span className="nav-active-pill" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Actions & Motto */}
        <div className="navbar-actions">
          {/* Switch Portfolio Button */}
          <Link
            to="/"
            className="switch-portfolio-btn"
            title="Return to Portfolio Selector"
          >
            <ArrowLeft size={13} />
            <span>Switch Portfolio</span>
          </Link>

          {/* Resume CTA Pill */}
          <a 
            href="/resume.pdf" 
            download="Dinesh_N_Resume.pdf"
            className="resume-btn" 
            title="Download Dinesh's Resume (PDF)"
          >
            <span>Resume</span>
            <Download size={14} className="resume-icon" />
          </a>

          {/* Thin Vertical Divider */}
          <div className="nav-divider" />

          {/* Subtle 4-line Motto */}
          <div className="nav-motto">
            <span>BUILD</span>
            <span>LEARN</span>
            <span>IMPROVE</span>
            <span>REPEAT</span>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button 
            type="button" 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => handleNavClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="mobile-switch-wrapper" style={{ marginTop: '8px' }}>
            <Link 
              to="/" 
              className="switch-portfolio-btn mobile" 
              onClick={() => setMobileMenuOpen(false)}
              style={{ justifyContent: 'center', width: '100%', padding: '10px 16px' }}
            >
              <ArrowLeft size={14} />
              <span>Switch Portfolio</span>
            </Link>
          </li>
          <li className="mobile-resume-wrapper">
            <a 
              href="/resume.pdf" 
              download="Dinesh_N_Resume.pdf"
              className="resume-btn mobile" 
              onClick={() => setMobileMenuOpen(false)}
              title="Download Dinesh's Resume (PDF)"
            >
              <span>Resume</span>
              <Download size={14} />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
