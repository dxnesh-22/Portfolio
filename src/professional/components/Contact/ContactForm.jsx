import React, { useRef, useState, useEffect } from 'react';
import { Send, Loader2, Check, AlertCircle } from 'lucide-react';
import { validateContactForm, submitContactForm } from './contactService';
import './ContactForm.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [successMessage, setSuccessMessage] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [inView, setInView] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });

  const cardRef = useRef(null);

  // Viewport entrance observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Desktop subtle 3D micro-parallax (max 1 deg tilt, 2px trans)
  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -1.0;
    const rotateY = ((x - centerX) / centerX) * 1.0;
    const transX = ((x - centerX) / centerX) * 2;
    const transY = ((y - centerY) / centerY) * 2;

    setTilt({ rotateX, rotateY, transX, transY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, transX: 0, transY: 0 });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for field if user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleBlur = (field) => {
    setFocusedField(null);
    setTouched((prev) => ({ ...prev, [field]: true }));

    const { errors: validationErrors } = validateContactForm(formData);
    if (validationErrors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validationErrors[field] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors: validationErrors } = validateContactForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      setTouched({
        name: true,
        email: true,
        subject: true,
        message: true
      });
      return;
    }

    setStatus('loading');

    try {
      const result = await submitContactForm(formData);
      setStatus('success');
      setSuccessMessage(result.message || 'Message Sent ✓');

      // Clear form after 3.5s
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setErrors({});
        setTouched({});
        setStatus('idle');
        setSuccessMessage('');
      }, 3500);
    } catch (err) {
      console.error('Submission failed:', err);
      setStatus('idle');
    }
  };

  return (
    <div
      ref={cardRef}
      className={`contact-form-card ${inView ? 'card-entered' : ''}`}
      style={{
        transform: inView
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.transX}px, ${tilt.transY}px, 0)`
          : undefined
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Form Header */}
      <div className="form-header-group">
        <div className="form-header-icon-box" aria-hidden="true">
          <Send size={22} />
        </div>
        <div className="form-header-text">
          <h2 className="form-title">Send a Message</h2>
          <p className="form-subtitle">I'll get back to you as soon as possible.</p>
        </div>
      </div>

      {/* Form Fields */}
      <form className="contact-form-body" onSubmit={handleSubmit} noValidate>
        {/* NAME */}
        <div
          className={`form-field ${focusedField === 'name' ? 'is-focused' : ''} ${
            errors.name && touched.name ? 'has-error' : ''
          }`}
        >
          <div className="form-label-row">
            <label htmlFor="contact-name" className="form-label">
              NAME
            </label>
          </div>
          <input
            id="contact-name"
            name="name"
            type="text"
            className="form-input"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            onFocus={() => setFocusedField('name')}
            onBlur={() => handleBlur('name')}
            disabled={status === 'loading'}
            autoComplete="name"
          />
          {errors.name && touched.name && (
            <span className="field-error-message" role="alert">
              <AlertCircle size={13} />
              {errors.name}
            </span>
          )}
        </div>

        {/* EMAIL */}
        <div
          className={`form-field ${focusedField === 'email' ? 'is-focused' : ''} ${
            errors.email && touched.email ? 'has-error' : ''
          }`}
        >
          <div className="form-label-row">
            <label htmlFor="contact-email" className="form-label">
              EMAIL
            </label>
          </div>
          <input
            id="contact-email"
            name="email"
            type="email"
            className="form-input"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => handleBlur('email')}
            disabled={status === 'loading'}
            autoComplete="email"
          />
          {errors.email && touched.email && (
            <span className="field-error-message" role="alert">
              <AlertCircle size={13} />
              {errors.email}
            </span>
          )}
        </div>

        {/* SUBJECT */}
        <div
          className={`form-field ${focusedField === 'subject' ? 'is-focused' : ''} ${
            errors.subject && touched.subject ? 'has-error' : ''
          }`}
        >
          <div className="form-label-row">
            <label htmlFor="contact-subject" className="form-label">
              SUBJECT
            </label>
          </div>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            className="form-input"
            placeholder="Project, Internship, Collaboration..."
            value={formData.subject}
            onChange={handleChange}
            onFocus={() => setFocusedField('subject')}
            onBlur={() => handleBlur('subject')}
            disabled={status === 'loading'}
          />
          {errors.subject && touched.subject && (
            <span className="field-error-message" role="alert">
              <AlertCircle size={13} />
              {errors.subject}
            </span>
          )}
        </div>

        {/* MESSAGE */}
        <div
          className={`form-field ${focusedField === 'message' ? 'is-focused' : ''} ${
            errors.message && touched.message ? 'has-error' : ''
          }`}
        >
          <div className="form-label-row">
            <label htmlFor="contact-message" className="form-label">
              MESSAGE
            </label>
          </div>
          <textarea
            id="contact-message"
            name="message"
            className="form-textarea"
            placeholder="Tell me about your idea, project, or opportunity..."
            value={formData.message}
            onChange={handleChange}
            onFocus={() => setFocusedField('message')}
            onBlur={() => handleBlur('message')}
            disabled={status === 'loading'}
          />
          {errors.message && touched.message && (
            <span className="field-error-message" role="alert">
              <AlertCircle size={13} />
              {errors.message}
            </span>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className={`form-submit-btn ${status === 'success' ? 'state-success' : ''}`}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={18} className="submit-spinner" />
              <span>Sending...</span>
            </>
          ) : status === 'success' ? (
            <>
              <Check size={18} />
              <span>{successMessage || 'Message Sent ✓'}</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={16} className="submit-send-icon" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
