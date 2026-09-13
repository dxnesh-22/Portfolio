import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: Github, href: 'https://github.com/dxnesh-22' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/dinesh-n-53036a306/' },
  { name: 'Email', icon: Mail, href: 'mailto:dineshn060629@gmail.com' },
];

export default function HUDDecorations() {
  return (
    <>
      {/* 3. TOP-LEFT: Japanese Kanji & Gojo Quote (Under navbar, compact, elegant serif, atmospheric) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="hidden lg:flex absolute top-[68px] lg:top-[74px] left-6 sm:left-10 lg:left-14 z-20 items-start gap-3 select-none pointer-events-none"
      >
        {/* Vertical Kanji in dark/electric blue */}
        <div className="flex flex-col items-center text-[#007acc]/75 font-kanji text-sm lg:text-base font-bold tracking-widest drop-shadow-[0_0_8px_rgba(0,150,255,0.4)]">
          <span>五</span>
          <span>条</span>
          <span>悟</span>
        </div>

        {/* Quote Block in elegant serif */}
        <div className="flex flex-col font-cinzel text-[9.5px] lg:text-[10.5px] tracking-[0.16em] text-gray-300/75 uppercase leading-[1.4] mt-0.5">
          <span>“THROUGH CODE</span>
          <span>AND CURIOSITY,</span>
          <span>I SEE A BRIGHTER</span>
          <span>TOMORROW.”</span>
          <span className="text-[#0099ff]/90 font-semibold mt-1 tracking-[0.18em] text-[9px] lg:text-[9.5px]">- GOJO SATORU</span>
        </div>
      </motion.div>

      {/* 2. TOP-RIGHT: "LIMITLESS POSSIBILITIES" Quote in elegant serif */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="hidden lg:flex absolute top-28 right-20 xl:right-32 z-20 flex-col items-end select-none pointer-events-none text-right"
      >
        <div className="font-cinzel text-xs lg:text-[14px] font-semibold tracking-[0.3em] text-cyan-100/90 uppercase drop-shadow-[0_0_12px_rgba(0,240,255,0.5)]">
          <div>“LIMITLESS</div>
          <div>POSSIBILITIES”</div>
        </div>
      </motion.div>

      {/* RIGHT SIDE: Vertical Social Dock with Connecting Lines */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-5"
      >
        {/* Top subtle vertical line */}
        <div className="w-[1px] h-14 bg-gradient-to-b from-transparent via-cyan-400/40 to-cyan-400/80" />

        {/* Social Icons */}
        <div className="flex flex-col items-center gap-4">
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className="group relative p-1.5 text-gray-300/80 transition-all duration-300 hover:text-neon-cyan hover:scale-115"
              >
                <Icon className="w-4 h-4 transition-transform duration-200 group-hover:drop-shadow-[0_0_8px_#00f0ff]" />
                
                {/* Tooltip */}
                <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded bg-[#061026] border border-cyan-500/40 text-[10px] font-semibold text-cyan-200 tracking-wider opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg font-cinzel">
                  {item.name}
                </span>
              </a>
            );
          })}
        </div>

        {/* Bottom subtle vertical line */}
        <div className="w-[1px] h-14 bg-gradient-to-t from-transparent via-cyan-400/40 to-cyan-400/80" />
      </motion.div>

      {/* 12. BOTTOM-RIGHT: Torii Gate Arch Inscription & Handwritten Accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="hidden md:flex absolute bottom-8 right-12 lg:right-20 z-20 flex-col items-end pointer-events-none select-none"
      >
        {/* Torii Arch Kanji Inscription in subtle blue */}
        <div className="text-base lg:text-lg font-kanji font-bold text-cyan-300/35 tracking-[0.35em] mb-3 mr-4 drop-shadow-[0_0_10px_rgba(0,180,255,0.4)]">
          無限の可能性
        </div>

        {/* Handwritten Accent in bright electric blue */}
        <div className="flex flex-col items-end text-3xl lg:text-[38px] font-script text-[#00f0ff] text-glow-cyan leading-none -rotate-6">
          <span>A Better</span>
          <span>Version</span>
          <span>Ahead ...</span>
        </div>
      </motion.div>

      {/* 10. BOTTOM-LEFT: CODE / CREATE / EVOLVE in small elegant serif */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-7 left-8 sm:left-14 lg:left-20 z-20 flex items-center gap-4 font-cinzel text-xs lg:text-[13px] font-medium tracking-[0.35em] text-gray-300/75 select-none uppercase pointer-events-none"
      >
        <span>CODE</span>
        <span className="text-cyan-500/40 font-light">/</span>
        <span>CREATE</span>
        <span className="text-cyan-500/40 font-light">/</span>
        <span>EVOLVE</span>
      </motion.div>

      {/* 11. BOTTOM-CENTER: Scroll Mouse Indicator in elegant typography */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-gray-400/80 select-none cursor-pointer group"
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight * 0.9,
            behavior: 'smooth'
          });
        }}
      >
        <span className="font-cinzel text-xs tracking-[0.25em] text-cyan-200/85 uppercase group-hover:text-neon-cyan transition-colors font-medium">
          SCROLL
        </span>

        {/* Mouse Pill Icon */}
        <div className="w-5 h-7 rounded-full border-[1.5px] border-cyan-400/70 flex items-start justify-center p-1 shadow-[0_0_10px_rgba(0,240,255,0.3)] group-hover:border-neon-cyan group-hover:shadow-[0_0_15px_rgba(0,240,255,0.6)] transition-all">
          <motion.div
            animate={{
              y: [0, 7, 0],
              opacity: [1, 0.4, 1],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_6px_#00f0ff]"
          />
        </div>

        {/* Down Arrow */}
        <motion.div
          animate={{
            y: [0, 2, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-cyan-300 group-hover:text-neon-cyan transition-colors -mt-0.5" />
        </motion.div>
      </motion.div>
    </>
  );
}
