import React, { useRef, useEffect, useCallback } from 'react';

const LOOP_TAIL_SECONDS = 2.0; // Duration of the trailing loop (last 3 seconds)

export default function HeroLayers({ onAnimationComplete, replaySignal }) {
  const videoRef = useRef(null);

  // Handle replay signal (e.g. user clicks "ENTER DOMAIN →" to replay full sequence)
  useEffect(() => {
    if (replaySignal > 0 && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => { });
    }
  }, [replaySignal]);

  // Seamlessly loop the last 3 seconds once the full intro plays through
  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    const loopStartTime = Math.max(0, video.duration - LOOP_TAIL_SECONDS);

    // When the playhead reaches within 0.12s of the end, loop back to the 3-second mark
    if (video.currentTime >= video.duration - 0.12) {
      video.currentTime = loopStartTime;
      video.play().catch(() => { });
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }
  }, [onAnimationComplete]);

  // Fallback in case the ended event fires before timeupdate catches the boundary
  const handleEnded = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    const loopStartTime = Math.max(0, video.duration - LOOP_TAIL_SECONDS);
    video.currentTime = loopStartTime;
    video.play().catch(() => { });
    if (onAnimationComplete) {
      onAnimationComplete();
    }
  }, [onAnimationComplete]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
      {/* 1. Cinematic Background Video with Dynamic 3-Second Tail Loop */}
      <video
        ref={videoRef}
        src="/assets/freestyle/home/intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1]"
      />

      {/* 2. Atmospheric Gradients & Vignettes (Guarantees left-side text contrast & cinematic depth) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#03050d] via-[#03050d]/80 via-38% to-transparent pointer-events-none z-[6]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#03050d]/85 to-transparent pointer-events-none z-[6]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#03050d]/80 to-transparent pointer-events-none z-[6]" />
    </div>
  );
}
