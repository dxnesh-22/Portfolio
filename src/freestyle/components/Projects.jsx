import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Boxes,
  Bot,
  UserCheck,
  FileSearch,
  Filter,
  MessageSquare,
  TrendingUp,
  GitPullRequest,
  FolderGit2,
  Sparkles,
  Layers,
  CircleDot
} from 'lucide-react';

/* =========================================================================
   PROJECTS DATA (Exact data per specification)
   ========================================================================= */

const PROJECTS = [
  {
    id: 1,
    num: '#01',
    title: 'ClueBox',
    subtitle: 'Campus Lost & Found Portal',
    category: 'WEB DEVELOPMENT',
    filterCategories: ['ALL', 'WEB DEVELOPMENT'],
    screenshot: '/assets/freestyle/projects/cluebox-laptop.png',
    icon: Boxes,
    technologies: ['HTML', 'CSS', 'Flask', 'MySQL'],
    description:
      'A web portal for students to report and recover misplaced campus items. Enables user authentication, item categorization, search/filter functionalities, and direct communication between finders and owners.',
    features: [
      { text: 'User authentication (Register / Login)', icon: UserCheck },
      { text: 'Report lost and found items', icon: FileSearch },
      { text: 'Item categorization and search/filter', icon: Filter },
      { text: 'Direct communication between finders and owners', icon: MessageSquare },
      { text: 'Improved item recovery efficiency', icon: TrendingUp }
    ],
    liveUrl: 'https://github.com/dxnesh-22/Cluebox',
    githubUrl: 'https://github.com/dxnesh-22/Cluebox'
  },
  {
    id: 2,
    num: '#02',
    title: 'ReadMe Agent',
    subtitle: 'AI-Powered Documentation Generator',
    category: 'AI / WEB DEVELOPMENT',
    filterCategories: ['ALL', 'WEB DEVELOPMENT', 'AI / ML'],
    screenshot: '/assets/freestyle/projects/readme-laptop.png',
    icon: Bot,
    technologies: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Gemini API'],
    description:
      'An AI-powered platform that automatically generates README documentation by analyzing source code. Integrated GitHub OAuth, repository management, and an interactive chatbot for context-aware guidance.',
    features: [
      { text: 'AI-powered README generation from source code', icon: Sparkles },
      { text: 'GitHub OAuth integration', icon: GitPullRequest },
      { text: 'Repository management for automated updates', icon: FolderGit2 },
      { text: 'Interactive chatbot for explanations', icon: MessageSquare },
      { text: 'Clean and easy-to-use interface', icon: Layers }
    ],
    liveUrl: 'https://github.com/dxnesh-22/Readme-Agent',
    githubUrl: 'https://github.com/dxnesh-22/Readme-Agent'
  }
];

const FILTER_CATEGORIES = [
  'ALL',
  'WEB DEVELOPMENT',
  'AI / ML',
  'DATA',
  'OTHER'
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProjects = PROJECTS.filter((project) =>
    project.filterCategories.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      className="relative w-full min-h-screen lg:h-screen bg-[#020617] text-white pt-[64px] lg:pt-[68px] pb-1.5 sm:pb-2 px-3 sm:px-6 lg:px-8 xl:px-10 overflow-hidden select-none font-sans scroll-mt-[70px] flex flex-col justify-between"
    >
      {/* ===================================================================
          1. CINEMATIC FULL-PAGE BACKGROUND (Cover, Center Top, No Navbar Overlap)
          =================================================================== */}
      <div className="absolute inset-0 top-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <motion.div
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: [1, 1.012, 1] }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="w-full h-full"
          style={{
            backgroundImage: "url('/assets/freestyle/projects/project background.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            backgroundRepeat: 'no-repeat'
          }}
        />

        {/* Subtle dark gradient overlay balancing readability and character vibrance */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(2, 7, 20, 0.15) 0%, rgba(2, 7, 20, 0.35) 50%, rgba(2, 7, 20, 0.20) 100%)'
          }}
        />

        {/* Subtle bottom gradient blending naturally into footer */}
        <div className="absolute inset-x-0 bottom-0 h-28 xl:h-36 bg-gradient-to-t from-[#020617] via-[#020617]/70 to-transparent pointer-events-none" />
      </div>

      {/* ===================================================================
          2. FAR-LEFT DECORATIVE JAPANESE RAIL
          =================================================================== */}
      <div className="hidden 2xl:flex flex-col items-center absolute left-3 xl:left-5 top-20 z-10 select-none pointer-events-none opacity-65">
        {/* Gojo Satoru Kanji */}
        <div className="flex flex-col items-center space-y-1 font-kanji text-xs xl:text-sm text-cyan-200 tracking-widest font-medium drop-shadow-[0_0_8px_rgba(0,200,255,0.4)]">
          <span>五</span>
          <span>条</span>
          <span>悟</span>
        </div>

        {/* Subtle Divider Line */}
        <div className="w-[1px] h-6 xl:h-8 bg-gradient-to-b from-cyan-400/80 via-cyan-400/30 to-transparent my-1.5" />

        {/* Japanese Phrase: まだまだ、これからだ。 */}
        <div className="flex flex-col items-center space-y-0.5 font-kanji text-[10px] xl:text-[11px] text-gray-300 tracking-widest leading-none">
          <span>ま</span>
          <span>だ</span>
          <span>ま</span>
          <span>だ</span>
          <span>、</span>
          <span>こ</span>
          <span>れ</span>
          <span>か</span>
          <span>ら</span>
          <span>だ</span>
          <span>。</span>
        </div>

        {/* English Translation */}
        <div className="flex flex-col items-center font-cinzel text-[7.5px] xl:text-[8px] tracking-[0.2em] text-cyan-300/80 uppercase mt-2 space-y-0.5 text-center font-semibold">
          <span>STILL</span>
          <span>MUCH</span>
          <span>MORE</span>
          <span>TO COME.</span>
        </div>

        {/* Subtle Divider Line */}
        <div className="w-[1px] h-5 xl:h-6 bg-gradient-to-b from-cyan-400/50 to-transparent my-1.5" />

        {/* Infinity Symbol */}
        <span className="text-base xl:text-lg text-cyan-300 font-cinzel drop-shadow-[0_0_8px_#00c8ff]">
          ∞
        </span>
      </div>

      {/* ===================================================================
          3. TOP-RIGHT GOJO QUOTE BLOCK
          =================================================================== */}
      <div className="hidden xl:block absolute right-5 lg:right-8 top-18 xl:top-20 z-10 select-none pointer-events-none text-right max-w-[220px] xl:max-w-[260px]">
        <p className="font-cinzel text-[9.5px] xl:text-[11px] font-semibold tracking-[0.15em] text-cyan-100/90 leading-relaxed uppercase drop-shadow-[0_0_10px_rgba(0,180,255,0.5)]">
          “THROUGH CODE AND CURIOSITY, I SEE A BRIGHTER TOMORROW.”
        </p>
        <span className="inline-block mt-0.5 font-cinzel text-[8.5px] xl:text-[9.5px] tracking-[0.22em] text-cyan-400/90 font-bold uppercase">
          - GOJO SATORU
        </span>
      </div>

      {/* ===================================================================
          4. MAIN CONTENT CONTAINER (Hero, Filters, Cards)
          =================================================================== */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-2 sm:px-4 lg:px-6 flex-1 flex flex-col justify-between min-h-0">
        {/* --- Hero Title Area (Compact, Elegant, Perfectly Proportioned) --- */}
        <div className="text-center pt-0.5 sm:pt-1 pb-0.5 flex-shrink-0">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="font-cinzel text-[9px] sm:text-[9.5px] xl:text-[10.5px] font-semibold tracking-[0.28em] text-cyan-300 uppercase mb-0 drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]"
          >
            I D E A S &nbsp; I N T O &nbsp; I M P A C T
          </motion.div>

          {/* Main Title: Display Serif with Glow */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-cinzel text-2xl sm:text-3xl lg:text-4xl xl:text-[44px] font-extrabold tracking-[0.08em] text-white leading-tight drop-shadow-[0_0_20px_rgba(0,140,255,0.7)]"
          >
            PROJECTS
          </motion.h1>

          {/* Glowing Cyan Accent Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="w-14 sm:w-18 xl:w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent shadow-[0_0_8px_#00f0ff] mx-auto my-1 xl:my-1.5"
          />

          {/* 2-Line Description */}
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="max-w-md sm:max-w-lg mx-auto text-[10px] sm:text-[10.5px] xl:text-[11.5px] text-gray-300/90 leading-tight font-sans px-2"
          >
            A collection of projects that reflect my curiosity, problem-solving
            mindset, and passion for building real-world solutions.
          </motion.p>

          {/* --- Category Filter Buttons --- */}
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap mt-1.5 sm:mt-2"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-3 sm:px-3.5 xl:px-4 py-0.5 sm:py-1 rounded-full font-cinzel text-[8.5px] sm:text-[9.5px] font-semibold tracking-[0.12em] uppercase transition-all duration-300 ${isActive
                    ? 'bg-[#091e42]/90 text-[#4de0ff] border border-[#0099ff] shadow-[0_0_12px_rgba(0,150,255,0.5)] -translate-y-0.5'
                    : 'bg-[#030a1b]/65 text-gray-300 hover:text-white border border-[#0096ff]/25 hover:border-[#0096ff]/60 hover:bg-[#071633]/60 hover:shadow-[0_0_8px_rgba(0,150,255,0.25)] hover:-translate-y-0.5'
                    }`}
                >
                  <span>{category}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* --- Project Cards Grid (Comfortably Fitted Inside Viewport) --- */}
        <div className="w-full my-auto py-0.5 sm:py-1 flex-1 flex flex-col justify-center min-h-0">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 xl:grid-cols-2 gap-3.5 lg:gap-5 items-stretch"
              >
                {filteredProjects.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-6 text-center max-w-md mx-auto bg-[#030a1b]/80 border border-[#0096ff]/35 rounded-2xl p-5 backdrop-blur-md shadow-[0_0_20px_rgba(0,100,255,0.15)]"
              >
                <Boxes className="w-7 h-7 text-cyan-400/60 mx-auto mb-1.5" />
                <h3 className="font-cinzel text-sm font-bold text-white tracking-wider mb-1">
                  No Projects In This Category Yet
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                  Active developments in this domain are in progress. Switch to{' '}
                  <span className="text-cyan-300 font-semibold">ALL</span> or{' '}
                  <span className="text-cyan-300 font-semibold">WEB DEVELOPMENT</span> to view current projects.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ===================================================================
          5. BOTTOM POSTER TYPOGRAPHY & INFINITY SYMBOL (Always visible)
          =================================================================== */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 pt-1 pb-0.5 select-none flex-shrink-0">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left border-t border-white/10 pt-1.5">
          {/* Left: CODE / CREATE / EVOLVE */}
          <div className="font-cinzel text-[8.5px] sm:text-[9.5px] xl:text-[10px] font-semibold tracking-[0.24em] text-gray-400 uppercase">
            CODE &nbsp;/&nbsp; CREATE &nbsp;/&nbsp; EVOLVE
          </div>

          {/* Center: A BETTER VERSION AHEAD */}
          <div className="font-cinzel text-[9px] sm:text-[10px] xl:text-[10.5px] font-semibold tracking-[0.22em] text-cyan-300/80 uppercase">
            — &ldquo;A BETTER VERSION AHEAD&rdquo; —
          </div>

          {/* Right: Infinity Symbol */}
          <div className="text-base sm:text-lg font-cinzel text-cyan-400 font-bold drop-shadow-[0_0_8px_#00c8ff]">
            ∞
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PROJECT CARD COMPONENT (Matching project final.png reference)
   ========================================================================= */

function ProjectCard({ project, index }) {
  const IconComponent = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative bg-[#030a1b]/85 backdrop-blur-[12px] border border-[rgba(0,150,255,0.55)] rounded-xl p-3 sm:p-3.5 xl:p-4 shadow-[0_0_20px_rgba(0,100,255,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00c8ff] hover:shadow-[0_0_25px_rgba(0,150,255,0.25)] flex flex-col justify-between min-h-0"
    >
      {/* --- Top Card Header: Category Pill & Project Number --- */}
      <div className="flex items-center justify-between pb-1 sm:pb-1.5 border-b border-white/5 flex-shrink-0">
        {/* Small Category Pill */}
        <span className="font-cinzel text-[8.5px] sm:text-[9.5px] font-bold tracking-wider text-cyan-300 bg-cyan-950/40 border border-cyan-500/35 px-2.5 py-0.5 rounded-full uppercase">
          {project.category}
        </span>

        {/* Project Number */}
        <span className="font-cinzel text-[11px] sm:text-xs font-bold text-cyan-400/90 tracking-widest">
          {project.num}
        </span>
      </div>

      {/* --- Main Content Row: Laptop Mockup (Left) + Project Info (Right) --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3 xl:gap-4 py-1.5 sm:py-2 items-center flex-1 min-h-0">
        {/* Left Sub-Column: Sleek Framed Laptop Screenshot with constrained height */}
        <div className="md:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[160px] sm:max-w-[180px] xl:max-w-[195px] rounded-lg overflow-hidden border border-cyan-500/25 bg-black/40 shadow-[0_0_15px_rgba(0,140,255,0.18)] p-1 group/screen transition-transform duration-300 group-hover:scale-[1.02] flex items-center justify-center">
            <img
              src={project.screenshot}
              alt={`${project.title} Interface`}
              className="max-h-[135px] sm:max-h-[150px] xl:max-h-[165px] w-auto object-contain rounded-md"
              loading="lazy"
            />
            {/* Ambient inner rim glow */}
            <div className="absolute inset-0 rounded-lg pointer-events-none border border-cyan-400/20 group-hover/screen:border-cyan-400/40 transition-colors" />
          </div>
        </div>

        {/* Right Sub-Column: Project Details */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-0.5 sm:space-y-1 min-w-0">
          {/* Title with Icon */}
          <div className="flex items-center gap-1.5">
            <div className="p-1 rounded-md bg-cyan-950/70 border border-cyan-400/30 text-cyan-300 shadow-[0_0_8px_rgba(0,200,255,0.3)]">
              <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-300" />
            </div>
            <h2 className="font-cinzel text-sm sm:text-base xl:text-lg font-bold text-white tracking-wide leading-tight">
              {project.title}
            </h2>
          </div>

          {/* Subtitle */}
          <div className="text-[9.5px] sm:text-[10.5px] font-semibold text-[#38bdf8] tracking-wide leading-none">
            {project.subtitle}
          </div>

          {/* Description */}
          <p className="text-[9px] sm:text-[10px] xl:text-[10.5px] text-gray-300/90 font-sans leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {/* Technology Pills */}
          <div className="flex flex-wrap gap-1 pt-0.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-[#051433]/90 border border-[#0088ff]/35 text-cyan-200 text-[8.5px] sm:text-[9px] font-semibold px-2 py-0.5 rounded-full hover:border-cyan-400 hover:text-white transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Feature List with Icons */}
          <div className="space-y-0.5 pt-0.5">
            {project.features.map((feat, i) => (
              <div key={i} className="flex items-center gap-1.5 text-gray-300">
                <div className="w-2.5 h-2.5 flex items-center justify-center flex-shrink-0 text-cyan-400">
                  <CircleDot className="w-1.5 h-1.5 text-cyan-400" />
                </div>
                <span className="text-[9px] sm:text-[9.5px] xl:text-[10px] text-gray-300 font-sans leading-tight truncate">
                  {feat.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Bottom Buttons Row: View Project & GitHub --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 pt-1.5 sm:pt-2 mt-0.5 border-t border-white/5 flex-shrink-0">
        {/* Primary Action Button: View Project */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group/btn inline-flex items-center justify-center gap-1 px-3 py-1 sm:py-1.5 rounded-lg font-cinzel text-[10px] sm:text-[10.5px] font-bold tracking-wider text-white bg-gradient-to-r from-[#0051ff] via-[#008cff] to-[#00a6ff] hover:from-[#0066ff] hover:to-[#00c8ff] shadow-[0_0_12px_rgba(0,140,255,0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          <span>View Project</span>
          <ExternalLink className="w-2.5 h-2.5 text-cyan-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          {/* Inner ambient pulse */}
          <div className="absolute inset-0 rounded-lg bg-cyan-300/20 opacity-0 group-hover/btn:opacity-100 transition-opacity blur-sm pointer-events-none" />
        </a>

        {/* Secondary Action Button: GitHub */}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1 px-3 py-1 sm:py-1.5 rounded-lg font-cinzel text-[10px] sm:text-[10.5px] font-semibold tracking-wider text-gray-200 hover:text-white bg-black/40 hover:bg-[#081738]/60 border border-white/15 hover:border-cyan-400/60 shadow-[0_0_8px_rgba(0,0,0,0.4)] hover:shadow-[0_0_10px_rgba(0,180,255,0.2)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          <Github className="w-3 h-3 text-gray-300 group-hover:text-white" />
          <span>GitHub</span>
        </a>
      </div>
    </motion.div>
  );
}
