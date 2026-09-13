import React, { useEffect, useState } from 'react';
import './ScrollProgressBar.css';

export default function ScrollProgressBar() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll <= 0) {
        setScrollPercent(0);
        return;
      }
      const currentScroll = (scrollTop / totalScroll) * 100;
      setScrollPercent(Math.min(100, Math.max(0, currentScroll)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div 
        className="scroll-progress-fill" 
        style={{ width: `${scrollPercent}%` }}
      />
    </div>
  );
}
