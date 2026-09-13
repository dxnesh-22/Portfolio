import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowLeft } from 'lucide-react';
import './ProfessionalFooter.css';

export default function ProfessionalFooter({ onScrollToTop }) {
  return (
    <footer className="professional-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-name">DINESH<span className="footer-accent">.N</span></span>
          <span className="footer-subtitle">Computer Science Engineering Undergraduate</span>
        </div>

        <div className="footer-actions">
          <Link to="/" className="footer-switch-btn" title="Return to Portfolio Selection">
            <ArrowLeft size={13} />
            <span>Switch Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={onScrollToTop}
            className="footer-top-btn"
            title="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <span>Designed & Engineered by Dinesh N.</span>
        <span>© {new Date().getFullYear()} All Rights Reserved</span>
      </div>
    </footer>
  );
}
