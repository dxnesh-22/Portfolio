import React from 'react';
import { X, Download, FileText, CheckCircle2, Award, Code, BookOpen } from 'lucide-react';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Dinesh_N_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-window resume-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <FileText size={20} className="modal-icon" />
            <h3>Resume Profile — Dinesh N.</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <div className="resume-section-header">
            <h4>DINESH N.</h4>
            <span className="resume-role">Computer Science Engineering Undergraduate</span>
            <div className="resume-meta-badge">CGPA: 8.28 (Till 5th Semester)</div>
          </div>

          <div className="resume-cards-grid">
            <div className="resume-mini-card">
              <Award size={18} className="card-icon" />
              <div>
                <h5>Academic Track</h5>
                <p>8.28 CGPA through 5th semester in Computer Science & Engineering.</p>
              </div>
            </div>

            <div className="resume-mini-card">
              <Code size={18} className="card-icon" />
              <div>
                <h5>Competitive Coding</h5>
                <p>600+ SkillRack solutions & 80+ LeetCode algorithmic challenges conquered.</p>
              </div>
            </div>

            <div className="resume-mini-card">
              <BookOpen size={18} className="card-icon" />
              <div>
                <h5>Project Experience</h5>
                <p>2+ End-to-end full stack web applications with modern architecture.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <button type="button" className="modal-secondary-btn" onClick={onClose}>
            Close
          </button>
          <button type="button" className="modal-primary-btn" onClick={handleDownload}>
            <Download size={15} />
            <span>Download Resume (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
