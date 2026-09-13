import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Monitor,
  Database,
  Settings,
  BookOpen,
  Boxes,
  Network,
  BarChart2,
  GitFork,
  Brain
} from 'lucide-react';

/* =========================================================================
   SKILL BADGE ICONS (High-fidelity inline SVGs matching skills final.png)
   ========================================================================= */

function CLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <circle cx="16" cy="16" r="14" fill="#00599C" />
      <path
        d="M21 11a7 7 0 1 0 0 10"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function CppLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <circle cx="16" cy="16" r="14" fill="#004482" />
      <path
        d="M17 11a6 6 0 1 0 0 10"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M20 14v4M18 16h4M25 14v4M23 16h4"
        stroke="#00D0FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function JavaLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M11 23c4 1 10 1 12-1-2 1-9 2-12 1zm-1-3c5 1 12 1 14-2-3 2-10 3-14 2zm13-8c1 3-1 5-4 7 3-1 5-3 4-7zm-4-4c2 3-1 6-5 8 3-2 5-4 5-8z"
        fill="#E76F00"
      />
      <path
        d="M9 25c6 1 15 1 17-2-2 1-13 3-17 2z"
        fill="#5382A1"
      />
    </svg>
  );
}

function PythonLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M15.9 4c-4.2 0-7.4.4-7.4 2.5v3.2h7.6v1H6.8C4.6 10.7 4 13.5 4 16.5c0 3.2.7 5.7 2.8 5.7h1.7v-2.7c0-2.3 2-4.3 4.4-4.3h7.6c2 0 3.6-1.6 3.6-3.6V6.5c0-2.1-3.2-2.5-8.2-2.5zm-2.4 2.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
        fill="#387EB8"
      />
      <path
        d="M16.1 28c4.2 0 7.4-.4 7.4-2.5v-3.2h-7.6v-1h9.3c2.2 0 2.8-2.8 2.8-5.8 0-3.2-.7-5.7-2.8-5.7h-1.7v2.7c0 2.3-2 4.3-4.4 4.3H11.5c-2 0-3.6 1.6-3.6 3.6v5.1c0 2.1 3.2 2.5 8.2 2.5zm2.4-2.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
        fill="#FFE873"
      />
    </svg>
  );
}

function HtmlLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path d="M5 4l2.5 24 8.5 2.5 8.5-2.5 2.5-24H5z" fill="#E34F26" />
      <path d="M16 28.2l6.5-2 2-19.2H16v23.2z" fill="#EF652A" />
      <path
        d="M16 11.5h-5.2l.3 3.5H16v-3.5zm0 7.2l-3.3-.9-.2-2.8h-3.5l.4 5 6.6 1.8v-3.1zm5.2-7.2H16v3.5h5l-.5 5.5-4.5 1.2v3.2l6.6-1.8 1-11.6z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function CssLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path d="M5 4l2.5 24 8.5 2.5 8.5-2.5 2.5-24H5z" fill="#1572B6" />
      <path d="M16 28.2l6.5-2 2-19.2H16v23.2z" fill="#33A9DC" />
      <path
        d="M16 11.5h-5.2l.3 3.5H16v-3.5zm0 7.2l-3.3-.9-.2-2.8h-3.5l.4 5 6.6 1.8v-3.1zm5.2-7.2H16v3.5h5l-.5 5.5-4.5 1.2v3.2l6.6-1.8 1-11.6z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function JsLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="4" fill="#F7DF1E" />
      <path
        d="M10 19.5c.5.8 1.2 1.3 2.1 1.3 1.1 0 1.9-.6 1.9-1.9v-7.9h2.3v8c0 2.5-1.5 3.5-3.8 3.5-1.7 0-2.9-.8-3.5-2l1-1zm8.5.2c.7 1.2 1.9 1.8 3.4 1.8 1.4 0 2.3-.7 2.3-1.6 0-1.1-.9-1.5-2.5-2.2-2.2-.9-3.6-1.8-3.6-3.8 0-2 1.6-3.6 4-3.6 1.7 0 2.9.6 3.7 2l-1.7 1.1c-.5-.8-1.1-1.2-2-1.2-1 0-1.7.6-1.7 1.4 0 .9.7 1.3 2.2 1.9 2.5 1.1 3.9 2 3.9 4.1 0 2.3-1.8 3.7-4.5 3.7-2.3 0-3.8-.9-4.6-2.5l1.1-1.1z"
        fill="#000000"
      />
    </svg>
  );
}

function FlaskLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M13 5v6l-5.5 11c-1 2 .5 5 3 5h11c2.5 0 4-3 3-5L19 11V5h-6zm2 2h2v4.5l.5 1 4.8 9.5H9.7l4.8-9.5.5-1V7z"
        fill="#00d0ff"
      />
      <circle cx="16" cy="20" r="1.5" fill="#00f0ff" />
      <circle cx="13" cy="22" r="1" fill="#00f0ff" />
      <circle cx="18" cy="21" r="1" fill="#00f0ff" />
    </svg>
  );
}

function NumpyLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M7 9l9-5 9 5v14l-9 5-9-5V9zm9-2.5L9.5 10.7l6.5 3.6 6.5-3.6L16 6.5zm-7 5.7v9.6l6 3.3v-9.6l-6-3.3zm14 0l-6 3.3v9.6l6-3.3v-9.6z"
        fill="#4DABCF"
      />
    </svg>
  );
}

function PandasLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <rect x="7" y="12" width="4" height="12" rx="1" fill="#130654" stroke="#00d0ff" strokeWidth="1" />
      <rect x="14" y="6" width="4" height="18" rx="1" fill="#FFD43B" />
      <rect x="21" y="10" width="4" height="14" rx="1" fill="#E70488" />
    </svg>
  );
}

function MysqlLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M16 6c-5 0-9 4-9 9 0 3.5 2 6.5 5 8 .5-1 1-2.5 1-3.5 0-.5-.5-1-1-1.5 2-1 3.5-3 3.5-5.5 0-3.5-2.5-6-5.5-6 6 0 10 3 10 7 0 2-.8 3.8-2 5l2 1.5c1.8-1.8 3-4.2 3-7 0-4.5-3.5-7.5-7-7.5z"
        fill="#00758F"
      />
      <circle cx="11" cy="12" r="1" fill="#F29111" />
    </svg>
  );
}

function GitLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M27.5 14.5l-10-10a2 2 0 0 0-2.8 0L12 7.2l3.4 3.4a2.5 2.5 0 0 1 3.2 3.2l3.3 3.3a2.5 2.5 0 1 1-1.4 1.4L17.3 15v5.2a2.5 2.5 0 1 1-2 0V14a2.5 2.5 0 0 1-1.3-3.3L10.5 7.3 4.5 13.3a2 2 0 0 0 0 2.8l10 10a2 2 0 0 0 2.8 0l10.2-10.2a2 2 0 0 0 0-2.8z"
        fill="#F05032"
      />
    </svg>
  );
}

function GithubLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M16 4C9.4 4 4 9.4 4 16c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.9 1.2 2 1.2 3.3 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 28 16c0-6.6-5.4-12-12-12z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function VsCodeLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <path
        d="M23 4.5a2 2 0 0 0-1.4.5L11 13.7 6.5 10a1.5 1.5 0 0 0-2 0l-1 1a1.5 1.5 0 0 0 0 2L7 16l-3.5 3a1.5 1.5 0 0 0 0 2l1 1a1.5 1.5 0 0 0 2 0l4.5-3.7 10.6 8.7a2 2 0 0 0 2.9-1.5V6a2 2 0 0 0-1.5-1.5z"
        fill="#007ACC"
      />
    </svg>
  );
}

function ReactLogo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <ellipse cx="16" cy="16" rx="12" ry="4.5" fill="none" stroke="#00D8FF" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="12" ry="4.5" transform="rotate(60 16 16)" fill="none" stroke="#00D8FF" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="12" ry="4.5" transform="rotate(120 16 16)" fill="none" stroke="#00D8FF" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="2" fill="#00D8FF" />
    </svg>
  );
}

/* =========================================================================
   SKILL CATEGORY DATA
   ========================================================================= */

const SKILL_CATEGORIES = [
  {
    number: '01',
    title: 'Programming Languages',
    icon: Code2,
    tagline: 'WRITE  /  LOGIC  /  SOLVE  /  REPEAT',
    skills: [
      { name: 'C', icon: CLogo },
      { name: 'C++', icon: CppLogo },
      { name: 'Java', icon: JavaLogo },
      { name: 'Python', icon: PythonLogo },
    ],
  },
  {
    number: '02',
    title: 'Web Development',
    icon: Monitor,
    tagline: 'DESIGN  /  DEVELOP  /  DEPLOY  /  IMPROVE',
    skills: [
      { name: 'HTML', icon: HtmlLogo },
      { name: 'CSS', icon: CssLogo },
      { name: 'JavaScript', icon: JsLogo },
      { name: 'Flask', icon: FlaskLogo },
    ],
  },
  {
    number: '03',
    title: 'Data & Libraries',
    icon: Database,
    tagline: 'ANALYZE  /  VISUALIZE  /  PREDICT  /  INNOVATE',
    skills: [
      { name: 'NumPy', icon: NumpyLogo },
      { name: 'Pandas', icon: PandasLogo },
      { name: 'MySQL', icon: MysqlLogo },
      { name: 'Machine Learning', icon: Brain, isLucide: true },
    ],
  },
  {
    number: '04',
    title: 'Tools & Technologies',
    icon: Settings,
    tagline: 'BUILD  /  COLLABORATE  /  DEVELOP  /  CREATE',
    skills: [
      { name: 'Git', icon: GitLogo },
      { name: 'GitHub', icon: GithubLogo },
      { name: 'VS Code', icon: VsCodeLogo },
      { name: 'React', icon: ReactLogo },
    ],
  },
  {
    number: '05',
    title: 'Core Concepts',
    icon: BookOpen,
    tagline: 'UNDERSTAND  /  APPLY  /  BUILD  /  GROW',
    skills: [
      { name: 'OOP', icon: Boxes, isLucide: true },
      { name: 'Problem Solving', icon: Network, isLucide: true },
      { name: 'Data Analysis', icon: BarChart2, isLucide: true },
      { name: 'DSA', icon: GitFork, isLucide: true },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative h-screen w-full bg-[#03050d] text-white pt-16 pb-2 sm:pb-2.5 px-4 sm:px-8 lg:px-10 xl:px-14 flex flex-col justify-between overflow-hidden select-none"
    >
      {/* =========================================================================
          1. BACKGROUND VISUAL: Strictly contained inside #skills below navbar
         ========================================================================= */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src="/assets/freestyle/skills/background left.png"
          alt="Skills Background Gojo"
          className="w-full h-full object-cover object-left-top opacity-90"
        />

        {/* Deep atmospheric gradients preserving negative space */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#03050d] via-[#03050d]/85 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-72 bg-gradient-to-l from-[#03050d]/75 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#03050d]/60 to-transparent" />
      </div>

      {/* =========================================================================
          2. FOREGROUND CONTENT: Clean 2-column layout fitted exactly to viewport
         ========================================================================= */}
      <div className="relative z-10 max-w-[1680px] mx-auto w-full flex flex-col lg:flex-row gap-5 xl:gap-8 items-stretch justify-between flex-1 min-h-0 pt-0.5 lg:pt-1">
        {/* -----------------------------------------------------------------------
            LEFT COLUMN: Character, Japanese Inscriptions, Title & Eye Banner
           ----------------------------------------------------------------------- */}
        <div className="w-full lg:w-[35%] xl:w-[34%] flex flex-col justify-between self-stretch pointer-events-none min-h-0 py-0.5">
          {/* Top Decorative Japanese Rail */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex items-start gap-3 select-none pt-0.5 flex-shrink-0"
          >
            {/* Vertical Accent Line */}
            <div className="w-[2px] h-10 xl:h-13 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent" />

            <div className="flex flex-col">
              <div className="font-cinzel text-[9px] xl:text-[10.5px] font-bold tracking-[0.25em] text-white/95 uppercase">
                SKILLS //
              </div>
              <div className="font-kanji text-xs xl:text-sm font-bold text-cyan-300/90 tracking-widest my-0.5 drop-shadow-[0_0_10px_rgba(0,180,255,0.5)]">
                俺の術式は、まだ進化する。
              </div>
              <div className="font-cinzel text-[7.5px] xl:text-[8.5px] tracking-[0.16em] text-gray-400 uppercase">
                "MY TECHNIQUES ARE STILL EVOLVING."
              </div>
            </div>
          </motion.div>

          {/* Flexible Spacer: allows Gojo's face & glowing energy hand to remain clear */}
          <div className="flex-1 min-h-[15px] xl:min-h-[35px]" />

          {/* Bottom Left: Bold SKILLS Heading & Eye Close-Up Banner */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="pointer-events-auto flex flex-col flex-shrink-0"
          >
            {/* Bold Stylized SKILLS Title */}
            <div className="mb-1.5 xl:mb-2">
              <div className="font-cinzel text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-wider italic text-white drop-shadow-[0_0_20px_rgba(0,180,255,0.85)] leading-none">
                SKILLS
              </div>
              <div className="font-cinzel text-[8.5px] xl:text-[9.5px] font-semibold tracking-[0.26em] text-cyan-300/85 uppercase mt-1">
                TOOLS TO TURN IDEAS INTO REALITY
              </div>
            </div>

            {/* Eye Close-Up Banner (left most bottom.png) */}
            <div className="rounded-xl xl:rounded-2xl overflow-hidden border border-[#0088ff]/40 shadow-[0_0_20px_rgba(0,120,255,0.22)] w-full max-w-[260px] sm:max-w-[290px] xl:max-w-[340px] bg-[#040817] group">
              <img
                src="/assets/freestyle/skills/left most bottom.png"
                alt="Gojo Eye Close-Up - Discipline Creates Freedom"
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>

        {/* -----------------------------------------------------------------------
            RIGHT COLUMN: Header Row, 5 Skill Cards & Mini Skyline Card
           ----------------------------------------------------------------------- */}
        <div className="w-full lg:w-[65%] xl:w-[66%] flex flex-col justify-between relative min-h-0 h-full">
          {/* Header Row: Title & Description on Left, Quote Banner on Right */}
          <div className="flex items-center justify-between gap-4 mb-1.5 xl:mb-2 relative z-10 flex-shrink-0">
            {/* Left part: Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="max-w-sm sm:max-w-md xl:max-w-lg"
            >
              <div className="font-cinzel text-[9px] xl:text-[10.5px] font-semibold tracking-[0.3em] text-cyan-300/80 uppercase">
                M A S T E R I N G &nbsp; T O D A Y
              </div>

              <h2 className="font-cinzel text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-white leading-tight my-0.5">
                SK
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#00aaff] to-[#0077ff] drop-shadow-[0_0_18px_rgba(0,180,255,0.9)]">
                  ILLS
                </span>
              </h2>

              <p className="font-sans text-[10.5px] sm:text-[11.5px] xl:text-xs leading-snug text-gray-300/90 mt-0.5">
                A combination of technical knowledge, practical experience, and continuous
                learning helps me turn ideas into impactful solutions.
              </p>
            </motion.div>

            {/* Right part: Quote Banner (top right.png) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="hidden sm:block w-44 sm:w-52 lg:w-56 xl:w-64 h-16 sm:h-18 lg:h-18 xl:h-20 rounded-xl xl:rounded-2xl overflow-hidden border border-[#0088ff]/35 shadow-[0_0_18px_rgba(0,120,255,0.18)] flex-shrink-0 relative group bg-[#040817]"
            >
              <img
                src="/assets/freestyle/skills/top right.png"
                alt="Limitless Learning Limitless Possibilities - Gojo Satoru"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#03050d] via-[#03050d]/60 to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* 5 Glassmorphic Skill Cards in 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 xl:gap-2.5 z-10 relative flex-1 min-h-0 my-0.5 xl:my-1">
            {/* Column 1: Card 01, Card 03, Card 05 */}
            <div className="flex flex-col gap-2 xl:gap-2.5 flex-1 min-h-0">
              {/* Card 01: Programming Languages */}
              <SkillCard category={SKILL_CATEGORIES[0]} delay={0.08} />

              {/* Card 03: Data & Libraries */}
              <SkillCard category={SKILL_CATEGORIES[2]} delay={0.16} />

              {/* Card 05: Core Concepts */}
              <SkillCard category={SKILL_CATEGORIES[4]} delay={0.24} />
            </div>

            {/* Column 2: Card 02, Card 04, Mini Skyline Card */}
            <div className="flex flex-col gap-2 xl:gap-2.5 flex-1 min-h-0">
              {/* Card 02: Web Development */}
              <SkillCard category={SKILL_CATEGORIES[1]} delay={0.12} />

              {/* Card 04: Tools & Technologies */}
              <SkillCard category={SKILL_CATEGORIES[3]} delay={0.2} />

              {/* Mini Skyline Card (bottom right.png) matching Card 05 height */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="rounded-xl xl:rounded-2xl overflow-hidden border border-[#0088ff]/35 shadow-[0_0_20px_rgba(0,120,255,0.18)] relative flex-1 min-h-0 bg-[#040817] group flex items-stretch"
              >
                <img
                  src="/assets/freestyle/skills/bottom right.png"
                  alt="Same Dreams Different Reality - Gojo Skyline"
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03050d]/50 via-transparent to-transparent pointer-events-none" />

                {/* Right side vertical stacked text matching skills final.png */}
                <div className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex flex-col items-start select-none pointer-events-none drop-shadow-[0_0_12px_rgba(0,0,0,0.95)]">
                  <div className="font-cinzel text-[8px] sm:text-[9.5px] xl:text-[11px] font-bold tracking-[0.24em] text-white/95 leading-tight space-y-0.5">
                    <div>STILL</div>
                    <div>MUCH</div>
                    <div>MORE</div>
                    <div>TO COME.</div>
                  </div>
                  <div className="w-8 sm:w-11 h-[1.5px] bg-cyan-400 mt-1 sm:mt-1.5 shadow-[0_0_8px_#00f0ff]" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. FAR-RIGHT VERTICAL DECORATIVE RAIL
         ========================================================================= */}
      <div className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 flex-col items-center gap-2 select-none pointer-events-none z-20">
        <span className="font-kanji text-[11px] text-cyan-300/40 font-bold tracking-widest [writing-mode:vertical-rl]">
          学び続ける。
        </span>
        <span className="text-cyan-400/40 text-sm font-light leading-none">∞</span>
      </div>

      {/* =========================================================================
          4. BOTTOM BAR: Left Slogan & Right Version Indicator
         ========================================================================= */}
      <div className="max-w-[1680px] mx-auto w-full flex items-center justify-between pt-1 xl:pt-1.5 border-t border-white/5 relative z-10 select-none flex-shrink-0">
        <div className="font-cinzel text-[8.5px] xl:text-[9.5px] font-medium tracking-[0.25em] text-gray-400/75 uppercase">
          CODE &nbsp;/&nbsp; CREATE &nbsp;/&nbsp; EVOLVE
        </div>

        <div className="flex items-center gap-2 font-cinzel text-[8.5px] xl:text-[9.5px] tracking-[0.22em] text-cyan-300/65 uppercase">
          <span>A BETTER VERSION AHEAD</span>
          <span className="text-cyan-400 text-xs xl:text-sm font-light">── ∞</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   INDIVIDUAL SKILL CARD COMPONENT (Dynamic Proportional Fit)
   ========================================================================= */

function SkillCard({ category, delay }) {
  const HeaderIcon = category.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay }}
      className="bg-[#051126]/65 backdrop-blur-md border border-[#0088ff]/30 rounded-xl xl:rounded-2xl p-2 sm:p-2.5 xl:p-3.5 flex flex-col justify-between transition-all duration-300 hover:border-cyan-400/65 hover:shadow-[0_0_18px_rgba(0,180,255,0.22)] hover:-translate-y-0.5 group flex-1 min-h-0"
    >
      {/* Top Header Row: Icon + Category Name + Number */}
      <div className="flex items-center justify-between mb-1 xl:mb-1.5 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1 xl:p-1.5 rounded-lg bg-cyan-950/60 border border-cyan-400/25 text-cyan-300 group-hover:scale-110 transition-transform">
            <HeaderIcon className="w-3.5 h-3.5 xl:w-4 xl:h-4 drop-shadow-[0_0_6px_#00f0ff]" />
          </div>
          <span className="font-sans text-xs sm:text-[12.5px] xl:text-[14px] font-bold text-white tracking-wide">
            {category.title}
          </span>
        </div>

        <span className="font-cinzel text-[10.5px] xl:text-xs font-bold text-cyan-400/80 tracking-wider">
          {category.number}
        </span>
      </div>

      {/* 4 Skill Badges in Horizontal Row: Flexibly Centers & Expands */}
      <div className="grid grid-cols-4 gap-1 sm:gap-1.5 xl:gap-2 my-auto py-0.5 flex-1 items-center">
        {category.skills.map((skill) => {
          const IconComponent = skill.icon;
          return (
            <div
              key={skill.name}
              className="bg-[#040b1a]/85 border border-white/10 rounded-lg xl:rounded-xl py-1.5 sm:py-2 xl:py-3 px-1 sm:px-1.5 flex flex-col items-center justify-center text-center transition-all duration-200 hover:border-cyan-400/60 hover:bg-[#071838] hover:shadow-[0_0_12px_rgba(0,200,255,0.25)] group/badge h-full min-h-0"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7.5 xl:h-7.5 flex items-center justify-center mb-0.5 sm:mb-1 group-hover/badge:scale-110 transition-transform flex-shrink-0">
                {skill.isLucide ? (
                  <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5 xl:w-5.5 xl:h-5.5 text-cyan-300 drop-shadow-[0_0_6px_#00f0ff]" />
                ) : (
                  <IconComponent className="w-full h-full max-w-[24px] max-h-[24px] xl:max-w-[28px] xl:max-h-[28px]" />
                )}
              </div>
              <span className="font-sans text-[8.5px] sm:text-[9.5px] xl:text-[11px] font-semibold text-gray-200 leading-tight truncate max-w-full tracking-wide">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Tagline */}
      <div className="font-cinzel text-[7.5px] sm:text-[8px] xl:text-[9px] font-semibold tracking-[0.2em] text-cyan-300/70 text-center uppercase mt-1 xl:mt-1.5 pt-1 border-t border-white/5 flex-shrink-0">
        {category.tagline}
      </div>
    </motion.div>
  );
}
