import React, { useRef, useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import { COLLABORATION_QUOTE } from './contactData';
import './BottomQuoteCard.css';

export default function BottomQuoteCard() {
  const [inView, setInView] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className={`bottom-quote-card ${inView ? 'quote-entered' : ''}`}>
      <div className="quote-icon-box" aria-hidden="true">
        <Quote size={20} />
      </div>
      <div className="quote-content-group">
        <p className="quote-text">
          “{COLLABORATION_QUOTE.quote}”
        </p>
        <span className="quote-author">
          — {COLLABORATION_QUOTE.author}
        </span>
      </div>
    </div>
  );
}
