import React, { useState } from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

export default function PortfolioCard({
  id,
  label,
  title,
  subtitle,
  description,
  features = [],
  buttonText,
  previewUrl,
  previewImage,
  onSelect,
  isTransitioning = false,
  isSelected = false,
  isOtherSelected = false,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isPro = id === 'professional';

  // Handle keyboard activation (Enter or Space)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onSelect) onSelect(id);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Select ${title} Experience`}
      onClick={() => onSelect && onSelect(id)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative w-full rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-4 xl:p-5 flex flex-col justify-between text-left cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 ${
        isPro ? 'focus-visible:ring-[#008CFF]' : 'focus-visible:ring-cyan-400'
      } focus-visible:ring-offset-4 focus-visible:ring-offset-[#020611] ${
        isOtherSelected ? 'opacity-0 scale-95 pointer-events-none' : ''
      } ${
        isSelected ? 'scale-[1.02] z-30 shadow-2xl' : ''
      } ${
        isPro
          ? `border ${
              isHovered
                ? 'border-[#008CFF]/60 bg-gradient-to-b from-[#081838]/90 via-[#051126]/90 to-[#020917]/95 shadow-[0_15px_40px_rgba(0,140,255,0.22)] -translate-y-1'
                : 'border-[#008CFF]/20 bg-[#040e21]/70 shadow-[0_8px_25px_rgba(0,0,0,0.5)]'
            }`
          : `border ${
              isHovered
                ? 'border-cyan-400/60 bg-gradient-to-b from-[#081f3d]/90 via-[#04122b]/90 to-[#020b1e]/95 shadow-[0_15px_40px_rgba(0,240,255,0.2)] -translate-y-1'
                : 'border-cyan-500/20 bg-[#040c1e]/70 shadow-[0_8px_25px_rgba(0,0,0,0.5)]'
            }`
      }`}
      style={{
        transition: shouldReduceMotion ? 'none' : undefined,
      }}
    >
      {/* Ambient background glow inside the card on hover */}
      <div
        className={`absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl -z-10 ${
          isPro
            ? 'bg-gradient-to-br from-[#008CFF]/25 via-transparent to-[#0051ff]/20'
            : 'bg-gradient-to-br from-cyan-400/25 via-transparent to-[#9333ea]/15'
        }`}
        aria-hidden="true"
      />

      {/* CARD TOP: Badge, Title & Description */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-[10px] font-mono font-semibold tracking-wider uppercase border ${
              isPro
                ? 'border-[#008CFF]/40 bg-[#008CFF]/10 text-[#38bdf8]'
                : 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
            }`}
          >
            {label}
          </span>

          <span className="text-[10.5px] font-medium tracking-wider text-gray-400">
            {subtitle}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-1">
          {title}
        </h2>

        <p className="text-xs text-gray-300/90 leading-snug mb-2 sm:mb-3 line-clamp-2">
          {description}
        </p>

        {/* BROWSER-FRAMED PREVIEW CONTAINER */}
        <div className="my-2 sm:my-3 rounded-xl overflow-hidden border border-white/10 bg-[#020714] shadow-inner">
          {/* Framed Browser Chrome Bar */}
          <div className="px-3 py-1.5 bg-[#030a1c] border-b border-white/10 flex items-center justify-between gap-2">
            {/* Traffic Light Dots */}
            <div className="flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#ef4444]/80" />
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]/80" />
              <span className="w-2 h-2 rounded-full bg-[#10b981]/80" />
            </div>

            {/* Address bar */}
            <div className="flex-1 max-w-[190px] sm:max-w-[220px] px-2 py-0.5 rounded bg-[#020611] border border-white/10 flex items-center justify-center gap-1 text-[9.5px] text-gray-400 font-mono tracking-wider truncate select-none">
              <Lock size={9} className="text-gray-500 flex-shrink-0" />
              <span className="truncate">{previewUrl}</span>
            </div>

            <div className="w-6 flex-shrink-0" aria-hidden="true" />
          </div>

          {/* Browser Content Area */}
          <div className="relative h-[115px] sm:h-[135px] lg:h-[130px] xl:h-[150px] w-full overflow-hidden bg-[#020817] flex items-center justify-center">
            {isPro ? (
              <img
                src={previewImage || '/assets/professional/home/home-final.png'}
                alt="Professional Portfolio Preview"
                loading="lazy"
                className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out ${
                  isHovered && !shouldReduceMotion ? 'scale-[1.02] -translate-y-1' : 'scale-100'
                }`}
              />
            ) : (
              /* Free Style Creative Aesthetic Preview (No anime/Japanese on selector page) */
              <div 
                className={`relative w-full h-full flex flex-col items-center justify-center p-4 bg-[#03050d] transition-transform duration-500 ease-out overflow-hidden ${
                  isHovered && !shouldReduceMotion ? 'scale-[1.02] -translate-y-1' : 'scale-100'
                }`}
              >
                {/* Background glow and HUD corner lines */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0051ff]/20 via-[#00a6ff]/10 to-transparent pointer-events-none" />
                <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-cyan-400/50 pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-cyan-400/50 pointer-events-none" />

                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Creative Portfolio Preview"
                    loading="lazy"
                    className="w-full h-full object-cover object-center opacity-75"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="font-cinzel text-lg sm:text-xl font-bold tracking-[0.22em] text-white drop-shadow-[0_0_15px_#00c8ff]">
                      DINESH.N
                    </span>
                    <span className="text-[9px] tracking-[0.26em] text-cyan-300/80 font-semibold uppercase mt-0.5">
                      Creative • Experimental UI
                    </span>
                    <div className="mt-2 px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-[8.5px] text-cyan-200 font-mono tracking-wider uppercase">
                      Cinematic HUD & Animations
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Subtle gloss overlay */}
            <div 
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06] pointer-events-none" 
              aria-hidden="true" 
            />
          </div>
        </div>

        {/* FEATURES CHECKLIST */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 py-0.5">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-1.5 text-[11px] text-gray-300 font-medium">
              <div
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isPro
                    ? 'bg-[#008CFF]/15 text-[#38bdf8] border border-[#008CFF]/30'
                    : 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
                }`}
              >
                <Check size={9} strokeWidth={2.5} />
              </div>
              <span className="truncate">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CARD BOTTOM: Primary Action Button */}
      <div className="pt-2.5 mt-2 border-t border-white/10">
        <div
          className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-between font-sans text-xs font-semibold tracking-wider text-white transition-all duration-300 ${
            isPro
              ? isHovered
                ? 'bg-gradient-to-r from-[#0066ff] to-[#00a6ff] shadow-[0_0_20px_rgba(0,140,255,0.6)] text-white'
                : 'bg-[#061530] border border-[#008CFF]/30 text-gray-200'
              : isHovered
              ? 'bg-gradient-to-r from-[#0088cc] via-[#00c8ff] to-[#0051ff] shadow-[0_0_20px_rgba(0,240,255,0.6)] text-white'
              : 'bg-[#06142a] border border-cyan-500/30 text-gray-200'
          }`}
        >
          <span>{buttonText}</span>
          <ArrowRight
            size={14}
            className={`transition-transform duration-300 ${
              isHovered && !shouldReduceMotion ? 'translate-x-1' : 'translate-x-0'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
