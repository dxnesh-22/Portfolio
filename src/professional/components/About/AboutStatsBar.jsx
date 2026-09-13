import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Code2, Trophy, Target } from 'lucide-react';
import './AboutStatsBar.css';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function useCountUpInView(endValue, duration = 1400, decimals = 0, suffix = '', shouldStart = false) {
  const [displayValue, setDisplayValue] = useState(
    decimals > 0 ? (0).toFixed(decimals) : `0${suffix}`
  );

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(decimals > 0 ? endValue.toFixed(decimals) : `${endValue}${suffix}`);
      return;
    }

    let startTimestamp = null;
    let animationFrameId = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      const currentVal = easedProgress * endValue;

      if (decimals > 0) {
        setDisplayValue(currentVal.toFixed(decimals));
      } else {
        setDisplayValue(`${Math.floor(currentVal)}${suffix}`);
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(decimals > 0 ? endValue.toFixed(decimals) : `${endValue}${suffix}`);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [endValue, duration, decimals, suffix, shouldStart]);

  return displayValue;
}

export default function AboutStatsBar() {
  const [isInView, setIsInView] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const cgpa = useCountUpInView(8.28, 1400, 2, '', isInView);
  const projects = useCountUpInView(2, 1200, 0, '+', isInView);
  const skillrack = useCountUpInView(600, 1500, 0, '+', isInView);
  const leetcode = useCountUpInView(80, 1300, 0, '+', isInView);

  return (
    <div ref={barRef} className="about-stats-bar about-glass-card">
      {/* Metric 1: CGPA */}
      <div className="about-stat-item">
        <div className="about-stat-icon-wrapper cyan-glow">
          <GraduationCap size={26} className="stat-svg" />
        </div>
        <div className="about-stat-text">
          <div className="about-stat-num">{cgpa}</div>
          <div className="about-stat-label">CGPA</div>
          <div className="about-stat-sub">(Till 5th Semester)</div>
        </div>
      </div>

      <div className="about-stat-divider" />

      {/* Metric 2: Projects */}
      <div className="about-stat-item">
        <div className="about-stat-icon-wrapper blue-glow">
          <Code2 size={26} className="stat-svg" />
        </div>
        <div className="about-stat-text">
          <div className="about-stat-num">{projects}</div>
          <div className="about-stat-label">Projects</div>
        </div>
      </div>

      <div className="about-stat-divider" />

      {/* Metric 3: SkillRack */}
      <div className="about-stat-item">
        <div className="about-stat-icon-wrapper gold-glow">
          <Trophy size={26} className="stat-svg" />
        </div>
        <div className="about-stat-text">
          <div className="about-stat-num">{skillrack}</div>
          <div className="about-stat-label">SkillRack Problems</div>
        </div>
      </div>

      <div className="about-stat-divider" />

      {/* Metric 4: LeetCode */}
      <div className="about-stat-item">
        <div className="about-stat-icon-wrapper cyan-glow">
          <Target size={26} className="stat-svg" />
        </div>
        <div className="about-stat-text">
          <div className="about-stat-num">{leetcode}</div>
          <div className="about-stat-label">LeetCode Problems</div>
        </div>
      </div>
    </div>
  );
}
