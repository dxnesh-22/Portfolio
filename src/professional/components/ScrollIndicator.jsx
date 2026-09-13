import React from 'react';
import { ChevronDown } from 'lucide-react';
import './ScrollIndicator.css';

export default function ScrollIndicator({ onClick }) {
  return (
    <div 
      className="scroll-indicator-container" 
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label="Scroll down"
    >
      <span className="scroll-text">SCROLL DOWN</span>
      <div className="scroll-mouse-icon">
        <div className="scroll-wheel" />
      </div>
      <ChevronDown size={14} className="scroll-chevron" />
    </div>
  );
}
