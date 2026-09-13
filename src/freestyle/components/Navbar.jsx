import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, Menu, X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { name: 'HOME', href: '#home', id: 'home' },
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'SKILLS', href: '#skills', id: 'skills' },
  { name: 'PROJECTS', href: '#projects', id: 'projects' },
  { name: 'CONTACT', href: '#contact', id: 'contact' },
];

export default function Navbar({ activeSection = 'home', onNavigate }) {
  const [activeTab, setActiveTab] = useState(activeSection.toUpperCase());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync activeTab with activeSection prop
  useEffect(() => {
    if (activeSection) {
      setActiveTab(activeSection.toUpperCase());
    }
  }, [activeSection]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveTab(item.name);
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(item.id);
    } else {
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full max-w-[100vw] z-50 h-[70px] px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center backdrop-blur-md bg-[#020714]/90 border-b border-white/10">
      <div className="w-full max-w-[1700px] mx-auto flex items-center justify-between">
        {/* Left: Brand Logo & Subtle Kanji Inscription */}
        <div className="flex items-center flex-shrink-0">
          <motion.a 
            href="#home"
            onClick={(e) => handleNavClick(e, { name: 'HOME', href: '#home', id: 'home' })}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-lg sm:text-2xl lg:text-[26px] xl:text-[28px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] text-white font-cinzel hover:text-cyan-100 transition-colors whitespace-nowrap"
          >
            DINESH.N
          </motion.a>

          {/* Subtle Inscription from Final About mockup */}
          <div className="hidden xl:flex flex-col ml-4 xl:ml-5 pl-4 xl:pl-5 border-l border-white/15 select-none whitespace-nowrap">
            <span className="font-kanji text-[10.5px] text-cyan-300/60 font-bold tracking-widest leading-none">無限の可能性</span>
            <span className="font-cinzel text-[7.5px] text-gray-400 tracking-[0.2em] uppercase mt-1">INFINITE POSSIBILITIES</span>
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-4 lg:space-x-5 xl:space-x-8 font-cinzel text-xs lg:text-[12.5px] xl:text-[13.5px] font-semibold tracking-[0.14em] xl:tracking-[0.16em] text-white whitespace-nowrap px-2 xl:px-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.name;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative py-1 transition-colors duration-300 whitespace-nowrap ${
                  isActive 
                    ? 'text-[#4de0ff] font-bold drop-shadow-[0_0_14px_#0099ff]' 
                    : 'text-white/85 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0066ff] via-[#00c8ff] to-[#0066ff] shadow-[0_0_10px_#00c8ff]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Section: Switch Portfolio & Resume Button */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 flex-shrink-0"
        >
          {/* Switch Portfolio Button */}
          <Link
            to="/"
            className="group relative inline-flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-4 py-2 rounded-full border border-cyan-500/40 bg-cyan-950/25 backdrop-blur-md font-cinzel text-[11px] xl:text-xs font-semibold tracking-[0.14em] text-cyan-200 transition-all duration-300 hover:border-cyan-400 hover:text-white hover:bg-cyan-500/20 hover:shadow-[0_0_18px_rgba(0,240,255,0.4)] active:scale-95 whitespace-nowrap flex-shrink-0"
            title="Return to Portfolio Selector"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-cyan-400 group-hover:-translate-x-0.5 transition-transform duration-200 flex-shrink-0" />
            <span className="whitespace-nowrap">SWITCH <span className="hidden xl:inline">PORTFOLIO</span></span>
          </Link>

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            download="Dinesh_N_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 px-4 xl:px-5 py-2 rounded-full border border-[#0099ff]/80 bg-[#051433]/40 backdrop-blur-md font-cinzel text-[11px] xl:text-xs font-semibold tracking-[0.16em] text-white transition-all duration-300 hover:border-cyan-400 hover:text-[#a5e8ff] hover:bg-cyan-500/15 hover:shadow-[0_0_20px_rgba(0,166,255,0.6)] active:scale-95 shadow-[0_0_15px_rgba(0,150,255,0.4)] whitespace-nowrap flex-shrink-0"
          >
            <span className="whitespace-nowrap">RESUME</span>
            <Download className="w-3.5 h-3.5 text-cyan-300 group-hover:translate-y-0.5 group-hover:text-neon-cyan transition-transform duration-200 flex-shrink-0" />
            
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cyan-400/10 blur-sm -z-10" />
          </a>

          {/* Far right atmospheric slogan */}
          <div className="hidden min-[1720px]:flex flex-col text-right ml-3 pl-3 border-l border-white/10 font-cinzel text-[8.5px] tracking-[0.25em] text-gray-400/80 uppercase select-none leading-tight whitespace-nowrap flex-shrink-0">
            <span>SAME DREAMS</span>
            <span className="text-gray-500">DIFFERENT REALITY</span>
          </div>
        </motion.div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-cyan-400 focus:outline-none flex-shrink-0 ml-auto"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-[70px] left-0 right-0 mx-4 p-6 rounded-2xl bg-[#070d1e]/95 backdrop-blur-xl border border-cyan-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50"
          >
            <div className="flex flex-col space-y-4 font-cinzel">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`text-sm tracking-widest font-semibold py-2 px-3 rounded-lg transition-colors ${
                    activeTab === item.name
                      ? 'text-neon-cyan bg-cyan-950/40 border-l-2 border-neon-cyan font-bold'
                      : 'text-gray-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.name}
                </a>
              ))}

              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 mt-2 px-6 py-2.5 rounded-full border border-cyan-400/40 bg-cyan-950/40 text-xs font-cinzel font-semibold tracking-wider text-cyan-200 hover:text-white shadow-[0_0_15px_rgba(0,240,255,0.2)]"
              >
                <ArrowLeft className="w-4 h-4 text-neon-cyan" />
                <span>SWITCH PORTFOLIO</span>
              </Link>

              <a
                href="/resume.pdf"
                download="Dinesh_N_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 mt-2 px-6 py-2.5 rounded-full border border-cyan-400 bg-cyan-500/20 text-xs font-semibold tracking-wider text-white shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                <span>RESUME</span>
                <Download className="w-4 h-4 text-neon-cyan" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
