import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  BookOpen,
  Target,
  Flame,
  Brain,
  Code2,
  BarChart3,
  Puzzle,
  TrendingUp,
  Compass,
  Sparkles
} from 'lucide-react';

const METRICS = [
  {
    icon: GraduationCap,
    value: '8.28',
    isLargeVal: true,
    title: 'CGPA',
    subtitle: '(Till 5th Semester)',
  },
  {
    icon: MapPin,
    value: 'Chennai, India',
    isLargeVal: false,
    title: '',
    subtitle: '',
  },
  {
    icon: BookOpen,
    value: 'Always Learning',
    isLargeVal: false,
    title: 'Current Status',
    subtitle: '',
  },
  {
    icon: Target,
    value: 'Create Impact',
    isLargeVal: false,
    title: 'Goal',
    subtitle: '',
  },
];

const INTERESTS = [
  { icon: Brain, title1: 'AI / Machine', title2: 'Learning' },
  { icon: Code2, title1: 'Software', title2: 'Development' },
  { icon: BarChart3, title1: 'Data Analysis', title2: '& Engineering' },
  { icon: Puzzle, title1: 'Problem', title2: 'Solving' },
  { icon: TrendingUp, title1: 'Programming' },
  { icon: Compass, title1: 'Exploring', title2: 'New Tech' },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#03050d] text-white pt-16 lg:pt-16 pb-8 lg:pb-12 px-6 sm:px-10 lg:px-14 xl:px-16 flex flex-col justify-center overflow-x-hidden select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-blue-600/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-6 right-10 w-[450px] h-[300px] bg-cyan-600/10 blur-[110px] pointer-events-none rounded-full" />

      <div className="max-w-[1650px] mx-auto w-full flex flex-col lg:flex-row gap-6 xl:gap-8 items-stretch relative z-10 my-auto">
        {/* =========================================================================
            LEFT COLUMN: Artwork of Gojo sitting at desk by rainy window (left most.jpeg)
           ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-[26%] xl:w-[25%] flex-shrink-0 relative rounded-2xl overflow-hidden min-h-[380px] lg:min-h-0 self-stretch max-h-[780px] border border-[#0066cc]/30 shadow-[0_0_30px_rgba(0,100,255,0.2)] bg-[#040817]"
        >
          <img
            src="/assets/freestyle/about/left most.jpeg"
            alt="Dinesh Coding at Desk"
            className="w-full h-full object-cover object-center"
          />

          {/* Right edge smooth atmospheric fade */}
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#03050d] via-[#03050d]/40 to-transparent pointer-events-none" />
          {/* Bottom edge fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#03050d] to-transparent pointer-events-none" />
        </motion.div>

        {/* =========================================================================
            RIGHT COLUMN: Main Content Area (Header, Bio, Metrics, Education, Interests)
           ========================================================================= */}
        <div className="w-full lg:w-[74%] xl:w-[75%] flex flex-col justify-between relative min-h-0">
          {/* Top-Right Background Gojo Six Eyes Banner (top rightt.png) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1 }}
            className="absolute top-0 right-0 w-full sm:w-[55%] lg:w-[50%] xl:w-[46%] h-28 sm:h-32 lg:h-36 overflow-hidden rounded-2xl pointer-events-none select-none -z-0 opacity-80 lg:opacity-95"
          >
            <img
              src="/assets/freestyle/about/top rightt.png"
              alt="Gojo Six Eyes - Curiosity Drives Progress"
              className="w-full h-full object-cover object-center"
            />
            {/* Edge fades to blend banner into the dark void background */}
            <div className="absolute inset-y-0 left-0 w-28 sm:w-36 bg-gradient-to-r from-[#03050d] via-[#03050d]/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#03050d] to-transparent" />
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#03050d]/60 to-transparent" />
          </motion.div>

          {/* Header Block: Title, Tagline, Bio Intro, Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-2xl"
          >
            {/* Main Section Heading: ABOUT ME */}
            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-[38px] font-bold tracking-tight text-white leading-none">
              ABOUT{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#00aaff] to-[#0077ff] drop-shadow-[0_0_20px_rgba(0,180,255,0.85)]">
                ME
              </span>
            </h2>

            {/* Tagline */}
            <p className="font-cinzel text-[10.5px] sm:text-[11px] font-semibold tracking-[0.3em] text-cyan-300/70 uppercase mt-1 mb-2">
              MORE THAN JUST CODE
            </p>

            {/* Bio Profile Name & Subtitle */}
            <div className="space-y-0.5">
              <span className="font-sans text-xs text-gray-300 font-normal">
                Hello, I'm
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-white tracking-wide">
                DINESH N.
              </h3>
              <p className="font-sans text-xs font-medium text-cyan-300/80 tracking-wide pt-0.5">
                Computer Science Engineering Undergraduate
              </p>
            </div>

            {/* Bio Narrative Paragraphs */}
            <div className="font-sans text-xs sm:text-[12px] xl:text-[12.5px] leading-normal text-gray-300/90 mt-1.5 space-y-1 max-w-xl">
              <p>
                I'm a passionate developer, problem solver, and a curious learner who loves
                turning ideas into real-world solutions. I enjoy working with technology,
                exploring AI and data, and constantly improving through challenges.
              </p>
              <p>
                I believe in consistency, creativity, and the power of continuous learning.
                My goal is to contribute to meaningful projects and grow into a well-rounded
                engineer who creates impact.
              </p>
            </div>
          </motion.div>

          {/* =========================================================================
              4 HIGHLIGHT METRIC CARDS (Horizontal Row)
             ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-2.5 xl:my-3 z-10 relative"
          >
            {METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.title}
                  className="bg-[#051126]/60 backdrop-blur-md border border-[#0088ff]/30 rounded-xl p-2 sm:p-2.5 flex flex-col items-center text-center justify-center min-h-[70px] sm:min-h-[74px] transition-all duration-300 hover:border-cyan-400/70 hover:shadow-[0_0_18px_rgba(0,180,255,0.3)] hover:-translate-y-0.5 group"
                >
                  <div className="p-1 rounded-md bg-cyan-950/40 text-cyan-300 mb-1 group-hover:scale-110 transition-transform">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 drop-shadow-[0_0_6px_#00f0ff]" />
                  </div>

                  {metric.isLargeVal ? (
                    <>
                      <div className="font-cinzel text-lg sm:text-xl font-bold text-white leading-none">
                        {metric.value}
                      </div>
                      <div className="text-[10.5px] font-semibold text-gray-200 mt-0.5 uppercase tracking-wider font-cinzel">
                        {metric.title}
                      </div>
                      {metric.subtitle && (
                        <div className="text-[9px] text-cyan-400/80 mt-0.5">
                          {metric.subtitle}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="font-sans text-xs sm:text-[12px] font-bold text-white leading-tight">
                        {metric.value}
                      </div>
                      <div className="text-[9.5px] text-gray-400 mt-0.5 tracking-wider">
                        {metric.title}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </motion.div>

          {/* =========================================================================
              LOWER SPLIT: Education Timeline (Left) & Interests / City Skyline (Right)
             ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 z-10 relative">
            {/* ---------------------------------------------------------------------
                LEFT SUB-COLUMN: Education Timeline & Einstein Quote Card
               --------------------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col justify-between"
            >
              {/* Education Header */}
              <div>
                <div className="flex items-center gap-2 font-cinzel text-xs sm:text-sm font-bold tracking-widest text-white uppercase mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-300 drop-shadow-[0_0_8px_#00f0ff]" />
                  <span>EDUCATION</span>
                </div>

                {/* Timeline */}
                <div className="relative pl-5 space-y-2.5 lg:space-y-2.5">
                  {/* Vertical Glowing Cyan Line */}
                  <div className="absolute left-[5px] top-1.5 bottom-1.5 w-[1.5px] bg-gradient-to-b from-[#00d0ff] via-[#0088ff] to-[#00d0ff]/30 shadow-[0_0_8px_#00f0ff]" />

                  {/* Milestone 1: College */}
                  <div className="relative">
                    {/* Glowing Bullet Node */}
                    <div className="absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full bg-[#00e5ff] border-2 border-[#03050d] shadow-[0_0_8px_#00f0ff]" />
                    <div className="font-cinzel text-[10.5px] font-semibold text-cyan-300 tracking-wider">
                      2023 – 2027
                    </div>
                    <div className="font-sans text-xs sm:text-[13px] font-bold text-white mt-0.5">
                      B.E. Computer Science Engineering
                    </div>
                    <div className="font-sans text-[10.5px] text-gray-300/90 mt-0.5">
                      Velammal Engineering College, Chennai
                    </div>
                    <div className="font-sans text-[10.5px] font-semibold text-[#66e0ff] mt-0.5">
                      CGPA: 8.28 (Till 5th Semester)
                    </div>
                  </div>

                  {/* Milestone 2: School */}
                  <div className="relative">
                    {/* Glowing Bullet Node */}
                    <div className="absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full bg-[#00e5ff] border-2 border-[#03050d] shadow-[0_0_8px_#00f0ff]" />
                    <div className="font-cinzel text-[10.5px] font-semibold text-cyan-300 tracking-wider">
                      2022 – 2023
                    </div>
                    <div className="font-sans text-xs sm:text-[13px] font-bold text-white mt-0.5">
                      Higher Secondary (12th Grade)
                    </div>
                    <div className="font-sans text-[10.5px] text-gray-300/90 mt-0.5">
                      St. Mary's Anglo-Indian Hr. Sec. School
                    </div>
                    <div className="font-sans text-[10.5px] font-semibold text-[#66e0ff] mt-0.5">
                      Percentage: 84.67%
                    </div>
                  </div>
                </div>
              </div>

              {/* Einstein Quote Box */}
              <div className="mt-2.5 p-2 sm:p-2.5 rounded-xl bg-[#051126]/50 border border-[#0088ff]/30 backdrop-blur-md relative overflow-hidden flex items-center justify-between shadow-[0_0_15px_rgba(0,100,255,0.1)] hover:border-cyan-400/50 transition-colors">
                <div className="flex-1 pr-2">
                  <p className="font-serif italic text-[10.5px] sm:text-[11px] text-gray-200/95 leading-snug">
                    “Education is not the learning of facts, but the training of the mind to think.”
                  </p>
                  <span className="font-cinzel text-[8.5px] tracking-[0.2em] text-cyan-300/80 uppercase mt-0.5 block font-medium">
                    — ALBERT EINSTEIN
                  </span>
                </div>

                {/* 4-Point Star Accent */}
                <div className="flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-300/80 drop-shadow-[0_0_8px_#00f0ff]" />
                </div>
              </div>
            </motion.div>

            {/* ---------------------------------------------------------------------
                RIGHT SUB-COLUMN: Interests 3x2 Grid & City Skyline Visual Card
               --------------------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col justify-between"
            >
              {/* Interests Header */}
              <div>
                <div className="flex items-center gap-2 font-cinzel text-xs sm:text-sm font-bold tracking-widest text-white uppercase mb-2">
                  <Flame className="w-3.5 h-3.5 text-cyan-300 drop-shadow-[0_0_8px_#00f0ff]" />
                  <span>INTERESTS</span>
                </div>

                {/* 6 Category Cards (3 columns x 2 rows) */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {INTERESTS.map((interest) => {
                    const Icon = interest.icon;
                    return (
                      <div
                        key={interest.title1}
                        className="bg-[#051126]/50 backdrop-blur-md border border-[#0088ff]/25 rounded-xl p-1.5 sm:p-2 flex flex-col items-center text-center justify-center min-h-[58px] sm:min-h-[62px] transition-all duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_15px_rgba(0,180,255,0.25)] hover:-translate-y-0.5 group cursor-default"
                      >
                        <Icon className="w-3.5 h-3.5 text-cyan-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_6px_#00f0ff] transition-all duration-200" />
                        <div className="text-[9.5px] sm:text-[10px] font-medium text-gray-200 mt-1 leading-tight">
                          <div>{interest.title1}</div>
                          <div>{interest.title2}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* City Skyline Visual Card (bottom right.png) */}
              <div className="mt-2.5 rounded-xl overflow-hidden border border-[#0088ff]/30 shadow-[0_0_20px_rgba(0,100,255,0.18)] relative h-20 sm:h-24 lg:h-[90px] xl:h-[105px] bg-[#040817] group">
                <img
                  src="/assets/freestyle/about/bottom right.png"
                  alt="Same Dreams Different Reality - Gojo Skyline"
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                />
                {/* Subtle vignette frame overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#03050d]/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
