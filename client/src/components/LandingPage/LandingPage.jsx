import './LandingPage.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaArrowRight, FaEnvelope } from 'react-icons/fa';

const LandingPage = () => {
  const navigate = useNavigate();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 25 });

  const portraitRotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const portraitRotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const portraitX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const portraitY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  const spotlightX = useTransform(springX, [-0.5, 0.5], ['28%', '42%']);
  const spotlightY = useTransform(springY, [-0.5, 0.5], ['38%', '52%']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const openPortfolio = () => {
    navigate('/portfolio');
  };

  const openContact = () => {
    navigate('/portfolio', { state: { scrollTo: 'contact' } });
  };

  return (
    <div
      id="landing"
      className="hawra-hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction Landing Page"
    >
      {/* Minimal Landing Top Bar */}
      <header className="hawra-topbar">
        <div className="hawra-brand">
          <span className="hawra-brand-mark">R.S</span>
          <span className="hawra-brand-sep">&bull;</span>
          <span className="hawra-brand-sub">PORTFOLIO</span>
        </div>

        <button
          type="button"
          className="hawra-top-cta"
          onClick={openContact}
        >
          Let's Talk
        </button>
      </header>

      {/* Warm Cinematic Amber/Orange Spotlight Behind the Portrait */}
      <motion.div
        className="hawra-amber-spotlight"
        style={{
          left: spotlightX,
          top: spotlightY,
        }}
        aria-hidden="true"
      />

      <div className="hawra-ambient-warmth" aria-hidden="true" />

      <div className="hawra-hero-container">
        {/* Left Column: Portrait Seated on Chair / Throne */}
        <motion.div
          className="hawra-portrait-col"
          initial={{ opacity: 0, x: -60, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          style={{
            rotateX: portraitRotateX,
            rotateY: portraitRotateY,
            x: portraitX,
            y: portraitY,
            transformPerspective: 1200,
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="hawra-portrait-floor-shadow" aria-hidden="true" />
          <div className="hawra-portrait-rim-glow" aria-hidden="true" />

          <motion.img
            src="/image/hero-throne.png"
            alt="Sundarasamy R - Full Stack Developer"
            className="hawra-portrait-img"
            loading="eager"
            initial={{ filter: 'brightness(0.92) contrast(1.05)' }}
            whileHover={{ filter: 'brightness(1.06) contrast(1.08)' }}
            transition={{ duration: 0.35 }}
          />
        </motion.div>

        {/* Right Column: Editorial Typography & CTAs */}
        <motion.div
          className="hawra-content-col"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="hawra-status-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="hawra-status-dot" aria-hidden="true" />
            <span className="hawra-status-text">AVAILABLE FOR PROJECTS</span>
          </motion.div>

          <h1 className="hawra-main-title">
            Hi, I'm <span className="hawra-highlight-name">Sundarasamy.R</span>
          </h1>

          <p className="hawra-sub-role">
            FULL STACK DEVELOPER &bull; MERN &bull; AI ARCHITECTURE  &bull;PYTHON DEVELOPER
          </p>

          <p className="hawra-description">
            I craft responsive, Full-Stack Web Applications and intelligent AI platforms &mdash;
            engineered for clean architecture, fluid interaction, and unforgettable digital experiences.
          </p>

          <div className="hawra-actions-row">
            <button
              type="button"
              className="hawra-btn-primary"
              onClick={openPortfolio}
              aria-label="Open main portfolio page"
            >
              <span>VIEW PORTFOLIO</span>
              <FaArrowRight className="hawra-btn-icon" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="hawra-btn-ghost"
              onClick={openContact}
              aria-label="Open portfolio contact section"
            >
              <FaEnvelope className="hawra-btn-icon" aria-hidden="true" />
              <span>CONTACT ME</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default React.memo(LandingPage);
