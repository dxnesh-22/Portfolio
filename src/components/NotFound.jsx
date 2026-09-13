import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between px-6 py-12 bg-[#020611] text-white overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#0051ff]/15 via-[#00a6ff]/10 to-transparent blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Top Brand Bar */}
      <header className="relative z-10 w-full max-w-5xl flex items-center justify-center">
        <Link 
          to="/" 
          className="group flex flex-col items-center gap-1 text-center cursor-pointer"
          title="Return to Dinesh.N Portfolio"
        >
          <span className="font-sans text-xl sm:text-2xl font-bold tracking-[0.25em] text-white group-hover:text-[#00a6ff] transition-colors">
            DINESH<span className="text-[#00a6ff]">.N</span>
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] text-gray-400 uppercase font-medium">
            Computer Science Engineering Undergraduate
          </span>
        </Link>
      </header>

      {/* Main 404 Content */}
      <main className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto my-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00a6ff]/30 bg-[#00a6ff]/10 text-[#00a6ff] text-xs font-mono tracking-widest uppercase mb-6">
          <Compass size={14} className="animate-spin-slow" />
          <span>Error 404</span>
        </div>

        <h1 className="text-7xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight font-sans text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 mb-2">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold font-sans tracking-wide text-white mb-4">
          Page Not Found
        </h2>

        <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8 max-w-md">
          The coordinates you followed lead into uncharted space. Return to the portfolio selector to explore my professional and creative work.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-3 px-7 py-3 rounded-full font-sans text-sm font-semibold tracking-wider text-white bg-gradient-to-r from-[#0066ff] to-[#00a6ff] hover:from-[#0052cc] hover:to-[#0088cc] shadow-[0_0_25px_rgba(0,166,255,0.4)] hover:shadow-[0_0_35px_rgba(0,166,255,0.6)] transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#00a6ff] focus:ring-offset-2 focus:ring-offset-[#020611]"
        >
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </Link>
      </main>

      {/* Footer subtle imprint */}
      <footer className="relative z-10 text-xs text-gray-500 tracking-widest uppercase">
        <span>© {new Date().getFullYear()} Dinesh N. • All Rights Reserved</span>
      </footer>
    </div>
  );
}
