import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, Code2, Trophy, Target } from 'lucide-react';
import './Statistics.css';

// Smooth cubic easeOut: 1 - Math.pow(1 - t, 3)
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function useCountUp(endValue, duration = 1400, decimals = 0, suffix = '', delay = 1300) {
  const [displayValue, setDisplayValue] = useState(
    decimals > 0 ? (0).toFixed(decimals) : `0${suffix}`
  );

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(decimals > 0 ? endValue.toFixed(decimals) : `${endValue}${suffix}`);
      return;
    }

    let startTimestamp = null;
    let animationFrameId = null;

    const timeoutId = setTimeout(() => {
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
          // ensure exact final number
          setDisplayValue(decimals > 0 ? endValue.toFixed(decimals) : `${endValue}${suffix}`);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [endValue, duration, decimals, suffix, delay]);

  return displayValue;
}

function StatCard({ icon: Icon, number, label, sublabel, iconColor = 'var(--accent-electric)' }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Subtle 2-3 degrees tilt
    const rx = -(y / (rect.height / 2)) * 2.5;
    const ry = (x / (rect.width / 2)) * 2.5;

    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      className="stat-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
      }}
    >
      <div className="stat-icon-wrapper" style={{ color: iconColor }}>
        <Icon size={24} className="stat-icon" />
      </div>
      <div className="stat-text-group">
        <div className="stat-number-val">{number}</div>
        <div className="stat-label-text">{label}</div>
        {sublabel && <div className="stat-sublabel-text">{sublabel}</div>}
      </div>
    </div>
  );
}

export default function Statistics() {
  const cgpa = useCountUp(8.28, 1400, 2, '', 1300);
  const projects = useCountUp(2, 1200, 0, '+', 1300);
  const skillrack = useCountUp(600, 1500, 0, '+', 1300);
  const leetcode = useCountUp(80, 1300, 0, '+', 1300);

  return (
    <div className="stats-section-container">
      {/* 4 Statistics Cards */}
      <div className="stats-cards-wrapper">
        <StatCard
          icon={GraduationCap}
          number={cgpa}
          label="CGPA"
          sublabel="(Till 5th Semester)"
          iconColor="#38bdf8"
        />
        <StatCard
          icon={Code2}
          number={projects}
          label="Projects"
          iconColor="#00A3FF"
        />
        <StatCard
          icon={Trophy}
          number={skillrack}
          label="SkillRack Problems"
          iconColor="#fbbf24"
        />
        <StatCard
          icon={Target}
          number={leetcode}
          label="LeetCode Problems"
          iconColor="#0284c7"
        />
      </div>

      {/* Supporting Message */}
      <div className="stats-supporting-message">
        <div className="supporting-line" />
        <div className="supporting-content">
          <p className="supporting-copy">
            Turning ideas<br />
            into impactful solutions<br />
            through code.
          </p>
          <div className="supporting-bar" />
        </div>
      </div>
    </div>
  );
}
