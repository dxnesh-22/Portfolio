import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

/* =========================================================================
   CONTACT DETAILS (Exact credentials from portfolio - NO LeetCode)
   ========================================================================= */

const CONTACT_INFO = [
  {
    name: 'EMAIL',
    value: 'dineshn060629@gmail.com',
    href: 'mailto:dineshn060629@gmail.com',
    icon: Mail,
    isExternal: false
  },
  {
    name: 'GITHUB',
    value: 'github.com/dxnesh-22',
    href: 'https://github.com/dxnesh-22',
    icon: Github,
    isExternal: true
  },
  {
    name: 'LINKEDIN',
    value: 'linkedin.com/in/dinesh-n',
    href: 'https://www.linkedin.com/in/dinesh-n-53036a306/',
    icon: Linkedin,
    isExternal: true
  }
];

// =========================================================================
// EMAIL TRANSMISSION API KEY (Loaded securely from .env via Vite)
// Define VITE_WEB3FORMS_ACCESS_KEY in your .env file
// =========================================================================
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'NAME IS REQUIRED';
    if (!formData.email.trim()) {
      newErrors.email = 'EMAIL IS REQUIRED';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'INVALID EMAIL ADDRESS';
    }
    if (!formData.subject.trim()) newErrors.subject = 'SUBJECT IS REQUIRED';
    if (!formData.message.trim()) newErrors.message = 'MESSAGE IS REQUIRED';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    // If access key is not set or still default placeholder, simulate transmission
    if (!ACCESS_KEY || ACCESS_KEY === "YOUR_ACCESS_KEY_HERE" || ACCESS_KEY === "your_access_key_here") {
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 900);
      return;
    }

    // Send real email via Web3Forms API to your inbox
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: `${formData.name} via Portfolio Transmission`
        })
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitError(data.message || 'Transmission failed. Please try again.');
      }
    } catch (err) {
      setSubmitError('Network transmission error. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen lg:h-screen bg-[#020617] text-white pt-[64px] lg:pt-[70px] pb-2 sm:pb-3 px-3 sm:px-6 lg:px-8 xl:px-12 overflow-hidden select-none font-sans scroll-mt-[70px] flex flex-col justify-between"
    >
      {/* ===================================================================
          1. CINEMATIC FULL-PAGE BACKGROUND (Strictly Below Navbar)
          =================================================================== */}
      <div className="absolute inset-0 top-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <motion.div
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: [1, 1.012, 1] }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="w-full h-full"
          style={{
            backgroundImage: "url('/assets/freestyle/contact/background.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            backgroundRepeat: 'no-repeat'
          }}
        />

        {/* Subtle dark gradient overlay balancing readability and character vibrance */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(2, 7, 20, 0.20) 0%, rgba(2, 7, 20, 0.40) 50%, rgba(2, 7, 20, 0.15) 100%)'
          }}
        />

        {/* Subtle bottom gradient blending naturally into footer */}
        <div className="absolute inset-x-0 bottom-0 h-28 xl:h-36 bg-gradient-to-t from-[#020617] via-[#020617]/60 to-transparent pointer-events-none" />
      </div>

      {/* ===================================================================
          2. MAIN CONTENT CONTAINER (Hero, Panels, Connector)
          =================================================================== */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-2 sm:px-4 lg:px-6 flex-1 flex flex-col justify-between min-h-0">
        {/* --- Hero Title Area (Centered, Compact, Editorial) --- */}
        <div className="text-center pt-1 sm:pt-1.5 pb-1 flex-shrink-0">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="font-cinzel text-[9px] sm:text-[9.5px] xl:text-[10.5px] font-semibold tracking-[0.32em] text-cyan-300 uppercase mb-0.5 drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]"
          >
            R E A D Y &nbsp; T O &nbsp; C O N N E C T
          </motion.div>

          {/* Main Title: CONTACT */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-cinzel text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-extrabold tracking-[0.1em] text-white leading-tight drop-shadow-[0_0_25px_rgba(0,140,255,0.7)]"
          >
            CONTACT
          </motion.h1>

          {/* Glowing Transmission Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.9 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center justify-center gap-3 my-1 sm:my-1.5"
          >
            <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-cyan-400/80" />
            <span className="font-cinzel text-[9px] sm:text-[10px] xl:text-[11px] font-semibold tracking-[0.28em] text-cyan-300 uppercase drop-shadow-[0_0_6px_#00c8ff]">
              T R A N S M I S S I O N
            </span>
            <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-cyan-400/80" />
          </motion.div>

          {/* 2-Line Description */}
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="max-w-md sm:max-w-lg mx-auto text-[10px] sm:text-[10.5px] xl:text-[11.5px] text-gray-300/90 leading-snug font-sans px-2"
          >
            Have an idea, opportunity, or project in mind?
            <br className="hidden sm:inline" /> Let's connect and turn it into something meaningful.
          </motion.p>
        </div>

        {/* --- Center Interactive Section: Left Panel + Connector + Right Form --- */}
        <div className="w-full my-auto py-1 sm:py-2 flex-1 flex items-center justify-center min-h-0">
          <div className="w-full max-w-[1060px] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            {/* -------------------------------------------------------------
                LEFT PANEL: LET'S CONNECT & 3 CONTACT METHODS (NO LEETCODE)
                ------------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 bg-[#030a1b]/80 backdrop-blur-[12px] border border-[#0096ff]/45 rounded-xl xl:rounded-2xl p-3.5 sm:p-4 xl:p-5 shadow-[0_0_25px_rgba(0,100,255,0.12)] flex flex-col justify-between"
            >
              <div>
                {/* Panel Header */}
                <h2 className="font-cinzel text-base sm:text-lg xl:text-xl font-bold text-white tracking-wider">
                  LET'S CONNECT
                </h2>
                <p className="text-[10px] sm:text-[10.5px] xl:text-[11px] text-gray-300/85 font-sans leading-relaxed mt-1">
                  I'm always open to discussing new projects, creative ideas, collaboration opportunities,
                  internships, and software development.
                </p>

                {/* 3 Contact Method Cards */}
                <div className="space-y-2 mt-3 sm:mt-3.5">
                  {CONTACT_INFO.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target={item.isExternal ? '_blank' : undefined}
                        rel={item.isExternal ? 'noopener noreferrer' : undefined}
                        className="group relative bg-[#040e21]/80 hover:bg-[#071a3d]/90 border border-cyan-500/25 hover:border-cyan-400/70 rounded-lg xl:rounded-xl p-2.5 flex items-center justify-between transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,180,255,0.25)] hover:translate-x-1"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-1.5 rounded-md bg-cyan-950/70 border border-cyan-400/30 text-cyan-300 group-hover:scale-105 transition-transform flex-shrink-0">
                            <Icon className="w-3.5 h-3.5 text-cyan-300" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-cinzel text-[8.5px] sm:text-[9.5px] font-bold text-cyan-300 tracking-wider">
                              {item.name}
                            </div>
                            <div className="text-[10px] sm:text-[10.5px] text-gray-200 truncate font-sans">
                              {item.value}
                            </div>
                          </div>
                        </div>

                        <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400/60 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Futuristic System Status Indicator */}
              <div className="mt-3 sm:mt-4 pt-2.5 border-t border-white/5">
                <div className="bg-[#030d1f]/75 border border-cyan-500/20 rounded-lg p-2 flex items-center justify-between">
                  <span className="font-cinzel text-[8.5px] sm:text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase">
                    SYSTEM STATUS
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
                    </span>
                    <span className="font-cinzel text-[9px] sm:text-[9.5px] font-bold tracking-wider text-cyan-300 uppercase">
                      OPEN TO OPPORTUNITIES
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* -------------------------------------------------------------
                CENTER CONNECTION INDICATOR (Futuristic Vertical Line & HUD)
                ------------------------------------------------------------- */}
            <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center select-none pointer-events-none py-2">
              {/* Upper Glowing Line */}
              <div className="w-[1px] h-14 bg-gradient-to-b from-transparent via-cyan-400/60 to-cyan-400/90" />

              {/* Glowing Orbital Node */}
              <div className="relative my-2">
                <div className="w-4 h-4 rounded-full border border-cyan-400/60 flex items-center justify-center shadow-[0_0_10px_#00c8ff]">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#00f0ff]" />
                </div>
              </div>

              {/* Lower Glowing Line */}
              <div className="w-[1px] h-14 bg-gradient-to-t from-transparent via-cyan-400/60 to-cyan-400/90" />

              {/* Vertical Atmospheric HUD Text */}
              <div className="flex flex-col items-center font-cinzel text-[7.5px] tracking-[0.25em] text-cyan-300/75 uppercase text-center mt-2 space-y-0.5">
                <span>CONNECTION</span>
                <span>ESTABLISHED</span>
                <span className="text-[7px] text-gray-400">CHANNEL SECURE</span>
                <span className="text-[7px] text-cyan-400/90 font-bold">READY TO BUILD</span>
                <span className="text-cyan-400/50">—</span>
              </div>
            </div>

            {/* -------------------------------------------------------------
                RIGHT PANEL: SEND A TRANSMISSION FORM
                ------------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:col-span-6 bg-[#030a1b]/80 backdrop-blur-[12px] border border-[#0096ff]/45 rounded-xl xl:rounded-2xl p-3.5 sm:p-4 xl:p-5 shadow-[0_0_25px_rgba(0,100,255,0.12)] flex flex-col justify-between"
            >
              <div>
                {/* Form Header */}
                <h2 className="font-cinzel text-base sm:text-lg xl:text-xl font-bold text-white tracking-wider">
                  SEND A TRANSMISSION
                </h2>
                <p className="text-[10px] sm:text-[10.5px] text-gray-400 font-sans mt-0.5">
                  I'll get back to you as soon as possible.
                </p>

                {/* Main Form Fields */}
                <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-2.5 mt-2.5 sm:mt-3">
                  {/* Name Input */}
                  <div>
                    <div className="flex justify-between items-center mb-0.5">
                      <label className="font-cinzel text-[8.5px] sm:text-[9px] font-semibold tracking-wider text-gray-300 uppercase">
                        NAME
                      </label>
                      {errors.name && (
                        <span className="text-[8px] text-red-400 flex items-center gap-1 font-semibold">
                          <AlertCircle className="w-2.5 h-2.5" /> {errors.name}
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`w-full bg-[#040e21]/75 border rounded-lg px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs text-white placeholder-gray-500/80 outline-none transition-all duration-200 ${
                        errors.name
                          ? 'border-red-500/60 focus:border-red-400'
                          : 'border-cyan-500/30 focus:border-cyan-400 focus:shadow-[0_0_12px_rgba(0,200,255,0.25)]'
                      }`}
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <div className="flex justify-between items-center mb-0.5">
                      <label className="font-cinzel text-[8.5px] sm:text-[9px] font-semibold tracking-wider text-gray-300 uppercase">
                        EMAIL
                      </label>
                      {errors.email && (
                        <span className="text-[8px] text-red-400 flex items-center gap-1 font-semibold">
                          <AlertCircle className="w-2.5 h-2.5" /> {errors.email}
                        </span>
                      )}
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className={`w-full bg-[#040e21]/75 border rounded-lg px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs text-white placeholder-gray-500/80 outline-none transition-all duration-200 ${
                        errors.email
                          ? 'border-red-500/60 focus:border-red-400'
                          : 'border-cyan-500/30 focus:border-cyan-400 focus:shadow-[0_0_12px_rgba(0,200,255,0.25)]'
                      }`}
                    />
                  </div>

                  {/* Subject Input */}
                  <div>
                    <div className="flex justify-between items-center mb-0.5">
                      <label className="font-cinzel text-[8.5px] sm:text-[9px] font-semibold tracking-wider text-gray-300 uppercase">
                        SUBJECT
                      </label>
                      {errors.subject && (
                        <span className="text-[8px] text-red-400 flex items-center gap-1 font-semibold">
                          <AlertCircle className="w-2.5 h-2.5" /> {errors.subject}
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project, Opportunity, Collaboration..."
                      className={`w-full bg-[#040e21]/75 border rounded-lg px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs text-white placeholder-gray-500/80 outline-none transition-all duration-200 ${
                        errors.subject
                          ? 'border-red-500/60 focus:border-red-400'
                          : 'border-cyan-500/30 focus:border-cyan-400 focus:shadow-[0_0_12px_rgba(0,200,255,0.25)]'
                      }`}
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <div className="flex justify-between items-center mb-0.5">
                      <label className="font-cinzel text-[8.5px] sm:text-[9px] font-semibold tracking-wider text-gray-300 uppercase">
                        MESSAGE
                      </label>
                      {errors.message && (
                        <span className="text-[8px] text-red-400 flex items-center gap-1 font-semibold">
                          <AlertCircle className="w-2.5 h-2.5" /> {errors.message}
                        </span>
                      )}
                    </div>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your idea, project, or opportunity..."
                      className={`w-full bg-[#040e21]/75 border rounded-lg px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs text-white placeholder-gray-500/80 outline-none transition-all duration-200 resize-none ${
                        errors.message
                          ? 'border-red-500/60 focus:border-red-400'
                          : 'border-cyan-500/30 focus:border-cyan-400 focus:shadow-[0_0_12px_rgba(0,200,255,0.25)]'
                      }`}
                    />
                  </div>

                  {/* Submit Button & Interactive Status Feedback */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group/btn relative w-full inline-flex items-center justify-center gap-2 py-2 px-5 rounded-xl font-cinzel text-xs font-bold tracking-wider text-white bg-gradient-to-r from-[#0051ff] via-[#008cff] to-[#00a6ff] hover:from-[#0066ff] hover:to-[#00c8ff] shadow-[0_0_15px_rgba(0,140,255,0.45)] transition-all duration-300 hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                    >
                      <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND TRANSMISSION'}</span>
                      <Send className="w-3.5 h-3.5 text-cyan-100 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform" />
                      <div className="absolute inset-0 rounded-xl bg-cyan-300/20 opacity-0 group-hover/btn:opacity-100 transition-opacity blur-sm pointer-events-none" />
                    </button>
                  </div>

                  {/* Submission Error Banner */}
                  {submitError && (
                    <div className="mt-1.5 p-2 rounded-lg bg-red-950/80 border border-red-500/50 flex items-center gap-2 text-left text-red-200 text-[10px]">
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}
                </form>

                {/* Clean Transmission Sent Notification Modal/Banner */}
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-2 p-2.5 rounded-lg bg-cyan-950/80 border border-cyan-400/50 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                        <div>
                          <div className="font-cinzel text-[9.5px] font-bold text-cyan-200 tracking-wider">
                            TRANSMISSION SENT
                          </div>
                          <div className="text-[9.5px] text-gray-300 font-sans">
                            Your message has been received. I'll get back to you soon.
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="text-[9px] font-cinzel text-cyan-400 hover:text-white underline ml-2"
                      >
                        CLOSE
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          3. BOTTOM POSTER FOOTER
          =================================================================== */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 pt-1 pb-0.5 select-none flex-shrink-0">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left border-t border-white/10 pt-1.5">
          {/* Left: CODE / CREATE / CONNECT */}
          <div className="font-cinzel text-[8.5px] sm:text-[9.5px] xl:text-[10px] font-semibold tracking-[0.24em] text-gray-400 uppercase">
            CODE &nbsp;/&nbsp; CREATE &nbsp;/&nbsp; CONNECT
          </div>

          {/* Center: A BETTER VERSION AHEAD */}
          <div className="font-cinzel text-[9px] sm:text-[10px] xl:text-[10.5px] font-semibold tracking-[0.22em] text-cyan-300/80 uppercase">
            — &ldquo;A BETTER VERSION AHEAD&rdquo; —
          </div>

          {/* Right: Infinity Symbol */}
          <div className="text-base sm:text-lg font-cinzel text-cyan-400 font-bold drop-shadow-[0_0_8px_#00c8ff]">
            ∞
          </div>
        </div>
      </div>
    </section>
  );
}
