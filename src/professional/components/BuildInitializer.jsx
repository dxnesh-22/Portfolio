import React, { useEffect, useState } from 'react';
import './BuildInitializer.css';

export default function BuildInitializer({ onComplete }) {
  const [stage, setStage] = useState('sweeping'); // 'sweeping' -> 'expanding' -> 'done'

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setStage('done');
      if (onComplete) onComplete();
      return;
    }

    // Step 1: 450ms precision sweep across top
    const timer1 = setTimeout(() => {
      setStage('expanding');
    }, 450);

    // Step 2: Line expands subtly and fades away by 650ms
    const timer2 = setTimeout(() => {
      setStage('done');
      if (onComplete) onComplete();
    }, 650);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  if (stage === 'done') return null;

  return (
    <div className={`build-init-overlay ${stage}`} aria-hidden="true">
      <div className="build-sweep-line" />
    </div>
  );
}
