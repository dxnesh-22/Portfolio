import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowLeft } from 'lucide-react';

export default function FreeStyleFooter({ onScrollToTop }) {
  return (
    <footer className="relative z-20 w-full border-t border-cyan-500/20 bg-[#020714]/95 backdrop-blur-md px-6 sm:px-12 py-10">
      <div className="max-w-[1700px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
        {/* Brand & Inscription */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="font-cinzel text-2xl font-bold tracking-[0.2em] text-white">
            DINESH.N
          </span>
          <div className="hidden sm:flex flex-col pl-4 border-l border-white/20 select-none">
            <span className="font-kanji text-xs text-cyan-300 font-bold tracking-widest leading-none">無限の可能性</span>
            <span className="font-cinzel text-[8px] text-gray-400 tracking-[0.2em] uppercase mt-1">INFINITE POSSIBILITIES</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-500/50 bg-cyan-950/30 backdrop-blur-md font-cinzel text-xs font-semibold tracking-[0.16em] text-cyan-200 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 active:scale-95"
            title="Return to Portfolio Selector"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-cyan-400 group-hover:-translate-x-0.5 transition-transform" />
            <span>SWITCH PORTFOLIO</span>
          </Link>

          <button
            type="button"
            onClick={onScrollToTop}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 font-cinzel text-xs font-semibold tracking-wider text-gray-300 hover:text-white hover:border-white/30 transition-all duration-300 active:scale-95"
            title="Scroll to top"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-300 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      <div className="max-w-[1700px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 font-cinzel tracking-widest gap-2">
        <span>SAME DREAMS • DIFFERENT REALITY</span>
        <span>© {new Date().getFullYear()} DINESH N. • ALL RIGHTS RESERVED</span>
      </div>
    </footer>
  );
}
