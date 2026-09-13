import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const STATS = [
  { value: 2, suffix: '+', label1: 'PROJECTS', label2: '' },
  { value: 600, suffix: '+', label1: 'SKILLRACK', label2: 'PROBLEMS' },
  { value: 80, suffix: '+', label1: 'LEETCODE', label2: 'PROBLEMS' },
];

function StatCounter({ target, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1600;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroContent({ onReplayDomain }) {
  return (
    <div className="relative z-10 flex flex-col justify-center min-h-screen pt-44 sm:pt-48 lg:pt-56 pb-16 px-8 sm:px-14 lg:px-20 max-w-3xl">
      {/* 4. MAIN HERO LABEL: WHITE, NOT CYAN, serif font, uppercase, ~18px desktop */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-cinzel text-sm sm:text-base lg:text-[18px] font-medium tracking-[0.25em] text-white/95 uppercase mb-3 lg:mb-4"
      >
        HELLO, I'M
      </motion.div>

      {/* 5. MAIN HERO TITLE: VERY LARGE (~80-90px desktop), pure white, NO CYAN DOT, serif font */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="text-4xl sm:text-6xl lg:text-8xl xl:text-[88px] font-bold tracking-tight font-cinzel text-white leading-[1.05] drop-shadow-[0_0_25px_rgba(0,180,255,0.6)] drop-shadow-[0_4px_15px_rgba(0,0,0,0.9)] mb-4 lg:mb-5"
      >
        DINESH.N
      </motion.h1>

      {/* 6. HERO SUBTITLE: serif font, white/off-white, medium weight, ~15-17px, not cyan */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex flex-wrap items-center font-cinzel font-medium text-[10px] sm:text-sm lg:text-[16px] tracking-[0.1em] sm:tracking-[0.14em] text-gray-100/90 uppercase mb-6 lg:mb-7 gap-y-1"
      >
        <span>CSE UNDERGRADUATE</span>
        <span className="text-cyan-400/50 mx-2 sm:mx-2.5 font-light">|</span>
        <span>DEVELOPER</span>
        <span className="text-cyan-400/50 mx-2 sm:mx-2.5 font-light">|</span>
        <span>PROBLEM SOLVER</span>
      </motion.div>

      {/* 7. HERO DESCRIPTION: white/light gray, serif, ~15-16px, 2 clean lines, comfortable line-height */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="font-cinzel text-xs sm:text-sm lg:text-[16px] text-gray-200/90 leading-relaxed font-normal max-w-lg mb-9 lg:mb-10"
      >
        <span>
          BUILDING REAL-WORLD SOLUTIONS WITH CODE, DATA AND CREATIVITY.
        </span>
        <span className="block mt-1">
          TURNING IDEAS INTO IMPACT.
        </span>
      </motion.div>

      {/* 8. HERO BUTTONS: Larger (approx 255x54 & 225x54), serif typography, blue glowing border on primary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex flex-wrap items-center gap-4 sm:gap-6 mb-12 sm:mb-14"
      >
        {/* Primary Button (~255px x 54px, moderate rounded corners) */}
        <button
          onClick={onReplayDomain}
          className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-[255px] h-[50px] sm:h-[54px] rounded-xl border-[1.5px] border-[#0099ff] bg-[#041a40]/60 backdrop-blur-md font-cinzel text-[13px] sm:text-[14px] font-semibold tracking-[0.18em] text-white uppercase transition-all duration-300 shadow-[0_0_25px_rgba(0,150,255,0.65)] hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(0,180,255,0.9)] hover:bg-[#06245c]/70 active:scale-95 cursor-pointer"
        >
          <span>ENTER DOMAIN</span>
          <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1.5 group-hover:text-neon-cyan transition-all duration-200" />
        </button>

        {/* Secondary Button (~225px x 54px, moderate rounded corners) */}
        <a
          href="#projects"
          className="inline-flex items-center justify-center w-full sm:w-[225px] h-[50px] sm:h-[54px] rounded-xl border border-white/30 bg-[#061026]/40 backdrop-blur-md font-cinzel text-[13px] sm:text-[14px] font-semibold tracking-[0.18em] text-gray-200 uppercase transition-all duration-300 hover:border-cyan-400/60 hover:text-white hover:bg-cyan-500/10 hover:shadow-[0_0_18px_rgba(0,240,255,0.3)] active:scale-95"
        >
          VIEW PROJECTS
        </a>
      </motion.div>

      {/* 9. STATISTICS: Larger numbers, serif typography, blue/white-blue accent, vertical separators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.95 }}
        className="flex items-center gap-4 sm:gap-8 lg:gap-12 pt-1 flex-wrap sm:flex-nowrap"
      >
        {STATS.map((stat, idx) => (
          <React.Fragment key={stat.label1}>
            <div className="flex flex-col">
              <div className="font-cinzel text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#b8ecff] leading-none drop-shadow-[0_0_18px_rgba(0,180,255,0.75)]">
                <StatCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-cinzel text-[11px] sm:text-xs lg:text-[13px] font-medium text-gray-200/90 tracking-[0.18em] uppercase mt-1.5 leading-snug">
                <div>{stat.label1}</div>
                {stat.label2 && <div>{stat.label2}</div>}
              </div>
            </div>

            {/* Vertical Separator */}
            {idx < STATS.length - 1 && (
              <div className="h-12 w-[1px] bg-gradient-to-b from-cyan-400/40 via-cyan-400/20 to-transparent" />
            )}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}
