import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PortfolioCard from './PortfolioCard';

export default function PortfolioSelector({
  onSelectPortfolio,
  selectedId = null,
  isTransitioning = false,
}) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const checkFullscreen = () => {
      const isDocFullscreen = Boolean(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement
      );

      const isDisplayModeFullscreen =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(display-mode: fullscreen)').matches;

      // Also detect browser F11 fullscreen (where window dimensions match screen dimensions)
      const isWindowFullscreen =
        typeof window !== 'undefined' &&
        typeof window.screen !== 'undefined' &&
        Math.abs(window.innerHeight - window.screen.height) <= 3 &&
        Math.abs(window.innerWidth - window.screen.width) <= 3;

      setIsFullscreen(Boolean(isDocFullscreen || isDisplayModeFullscreen || isWindowFullscreen));
    };

    checkFullscreen();

    const events = [
      'fullscreenchange',
      'webkitfullscreenchange',
      'mozfullscreenchange',
      'MSFullscreenChange',
      'resize',
    ];

    events.forEach((evt) => window.addEventListener(evt, checkFullscreen));

    let mql;
    if (typeof window !== 'undefined' && window.matchMedia) {
      mql = window.matchMedia('(display-mode: fullscreen)');
      if (mql.addEventListener) {
        mql.addEventListener('change', checkFullscreen);
      } else if (mql.addListener) {
        mql.addListener(checkFullscreen);
      }
    }

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, checkFullscreen));
      if (mql) {
        if (mql.removeEventListener) {
          mql.removeEventListener('change', checkFullscreen);
        } else if (mql.removeListener) {
          mql.removeListener(checkFullscreen);
        }
      }
    };
  }, []);

  const handleSelect = (id) => {
    if (isTransitioning) return;
    if (onSelectPortfolio) {
      onSelectPortfolio(id);
    } else {
      navigate(id === 'professional' ? '/professional' : '/freestyle');
    }
  };

  // Staggered choreography variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0.01 }
        : {
            staggerChildren: 0.12,
            delayChildren: 0.08,
          },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0.01 }
        : {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          },
    },
  };

  const headerVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0.01 }
        : {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          },
    },
  };

  const hintVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0.01 }
        : {
            duration: 0.65,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          },
    },
    exit: {
      opacity: 0,
      y: -4,
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className="relative min-h-screen lg:h-screen lg:max-h-screen w-full bg-[#020611] text-white flex flex-col justify-between overflow-x-hidden lg:overflow-hidden select-none font-sans">
      {/* Subtle Luxury Atmospheric Radial Gradients */}
      <div 
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[550px] rounded-full bg-gradient-to-b from-[#0066ff]/12 via-[#00a6ff]/6 to-transparent blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[650px] rounded-full bg-radial from-[#00a6ff]/4 via-transparent to-transparent blur-[160px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-gradient-to-t from-[#0033aa]/10 via-[#00a6ff]/4 to-transparent blur-[150px] pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Subtle Atmospheric Grid Mesh */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#0a1526_1px,transparent_1px),linear-gradient(to_bottom,#0a1526_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_45%,#000_70%,transparent_100%)] opacity-[0.25] pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Main Staggered Entrance Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 flex flex-col items-center flex-1 justify-between h-full min-h-0"
      >
        {/* Step 1: Top Centered Brand Header */}
        <motion.header variants={headerVariants} className="flex flex-col items-center text-center flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xl sm:text-2xl font-bold tracking-[0.22em] text-white">
              DINESH<span className="text-[#00a6ff]">.N</span>
            </span>
          </div>
          <p className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.26em] text-gray-400/90 uppercase mt-0.5">
            Computer Science Engineering Undergraduate
          </p>
        </motion.header>

        {/* Step 2-4: Selector Hero Section */}
        <div className="w-full flex flex-col items-center text-center my-auto py-1 sm:py-2 min-h-0 flex-1 justify-center">
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-2 sm:mb-2.5 flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#00a6ff]/25 bg-[#051433]/50 backdrop-blur-md text-[#38bdf8] text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase shadow-[0_0_12px_rgba(0,166,255,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00a6ff] animate-pulse" />
              WELCOME TO MY PORTFOLIO
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants} 
            className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-extrabold tracking-tight text-white max-w-3xl leading-[1.1] flex-shrink-0"
          >
            Choose Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d0ff] via-[#00a6ff] to-[#0077ff] drop-shadow-[0_0_20px_rgba(0,166,255,0.45)]">
              Experience
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants} 
            className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-gray-400 max-w-lg mx-auto leading-relaxed font-normal flex-shrink-0"
          >
            Two sides of my work.{' '}
            <span className="text-gray-300">One focused on professional engineering.</span>{' '}
            The other built for creative exploration.
          </motion.p>

          {/* Step 4.5: Subtle Fullscreen Experience Hint */}
          <AnimatePresence>
            {!isFullscreen && (
              <motion.div
                variants={hintVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="mt-1.5 sm:mt-2 flex items-center justify-center flex-wrap gap-1.5 text-[11px] sm:text-xs text-slate-300/85 font-normal tracking-wide select-none flex-shrink-0"
                aria-label="Press F11 for the best fullscreen experience"
              >
                <span>Press</span>
                <kbd
                  className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] sm:text-[10.5px] font-mono font-semibold text-cyan-300 bg-[#051329]/90 border border-cyan-500/35 rounded-[5px] shadow-[0_0_8px_rgba(0,166,255,0.2)] f11-glow-breathe transition-all duration-300 hover:border-cyan-300 hover:text-cyan-200 hover:shadow-[0_0_14px_rgba(0,166,255,0.55)] cursor-default"
                >
                  F11
                </kbd>
                <span>for the best fullscreen experience</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step 5: TWO INTERACTIVE PORTFOLIO CARDS */}
          <motion.div 
            variants={itemVariants} 
            className="w-full max-w-4xl xl:max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 xl:gap-6 mt-2.5 sm:mt-3 lg:mt-3.5 xl:mt-4"
          >
            {/* CARD 1: PROFESSIONAL */}
            <PortfolioCard
              id="professional"
              label="PROFESSIONAL EDITION"
              title="Professional"
              subtitle="Clean • Modern"
              description="A clean, modern portfolio focused on software development, projects, technical skills, and career opportunities."
              features={[
                'Recruiter Friendly',
                'Clean UI',
                'Technical Focus',
                'Projects & Skills',
              ]}
              buttonText="Explore Professional →"
              previewUrl="dinesh.dev/professional"
              previewImage="/assets/professional/home/home-final.png"
              onSelect={handleSelect}
              isTransitioning={isTransitioning}
              isSelected={selectedId === 'professional'}
              isOtherSelected={isTransitioning && selectedId === 'freestyle'}
            />

            {/* CARD 2: FREE STYLE */}
            <PortfolioCard
              id="freestyle"
              label="CREATIVE EDITION"
              title="Free Style"
              subtitle="Creative • Unique"
              description="A more expressive version of my portfolio designed to showcase creativity, personality, and experimentation."
              features={[
                'Creative Design',
                'Experimental UI',
                'Personal Expression',
                'Interactive Experience',
              ]}
              buttonText="Explore Free Style →"
              previewUrl="dinesh.dev/freestyle"
              previewImage={null}
              onSelect={handleSelect}
              isTransitioning={isTransitioning}
              isSelected={selectedId === 'freestyle'}
              isOtherSelected={isTransitioning && selectedId === 'professional'}
            />
          </motion.div>
        </div>

        {/* Bottom subtle bar */}
        <motion.footer variants={itemVariants} className="w-full pt-1 sm:pt-2 flex items-center justify-between text-[10px] text-gray-500 tracking-wider flex-shrink-0">
          <span>DINESH N. PORTFOLIO</span>
          <span className="hidden sm:inline">SELECT AN EXPERIENCE TO PROCEED</span>
          <span>© {new Date().getFullYear()}</span>
        </motion.footer>
      </motion.div>
    </div>
  );
}
