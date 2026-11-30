import React, { useEffect, useState, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes, FaExternalLinkAlt, FaCode,
  FaCalendarAlt, FaLayerGroup, FaCheckCircle,
} from 'react-icons/fa';
import './ProjectModal.css';

/* ─────────────────────────── Animation Variants ─────────────────────────── */
const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28 } },
  exit:    { opacity: 0, transition: { duration: 0.22 } },
};

const panelVariants = {
  hidden:  { opacity: 0, y: 55, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', damping: 26, stiffness: 320, delay: 0.04 },
  },
  exit: { opacity: 0, y: 30, scale: 0.95, transition: { duration: 0.22 } },
};

/* ─────────────────────────── Skeleton Image ─────────────────────────── */
const SkeletonImage = ({ src, alt }) => {
  const [loaded,  setLoaded]  = useState(false);
  const [errored, setErrored] = useState(false);

  const onLoad  = useCallback(() => setLoaded(true), []);
  const onError = useCallback(() => { setLoaded(true); setErrored(true); }, []);

  return (
    <div className="pm-img-wrapper">
      {!loaded && <div className="pm-img-skeleton" aria-hidden="true" />}
      {!errored ? (
        <img
          src={src} alt={alt}
          className={`pm-hero-img${loaded ? ' pm-hero-img--loaded' : ''}`}
          onLoad={onLoad} onError={onError} loading="lazy"
        />
      ) : (
        <div className="pm-img-fallback" aria-label="Image unavailable">
          <FaLayerGroup />
        </div>
      )}
      <div className="pm-hero-gradient" aria-hidden="true" />
    </div>
  );
};

/* ─────────────────────────── Lerp helper ─────────────────────────── */
const lerp = (a, b, t) => a + (b - a) * t;

/* ─────────────────────────── Main Modal ─────────────────────────── */
const ProjectModal = ({ project, onClose }) => {
  /* ── 3-D cursor-tilt state ── */
  const panelRef  = useRef(null);
  const animRef   = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const [tilt,  setTilt]  = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });

  /* Smooth rAF lerp loop */
  const tick = useCallback(() => {
    setTilt(prev => {
      const nx = lerp(prev.x, targetRef.current.x, 0.09);
      const ny = lerp(prev.y, targetRef.current.y, 0.09);
      if (Math.abs(nx - prev.x) < 0.01 && Math.abs(ny - prev.y) < 0.01) return prev;
      return { x: nx, y: ny };
    });
    animRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [tick]);

  const handleMouseMove = useCallback((e) => {
    const el = panelRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    const max = 8;
    targetRef.current = {
      x: (dy / (r.height / 2)) * -max,
      y: (dx / (r.width  / 2)) *  max,
    };
    setGlare({
      x: ((e.clientX - r.left) / r.width)  * 100,
      y: ((e.clientY - r.top)  / r.height) * 100,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    setGlare({ x: 50, y: 50 });
  }, []);

  /* ── Keyboard / scroll lock ── */
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const {
    title, name, category = 'Web Application',
    description, details, image, img,
    github, liveDemo, live,
    technologies = [], languages,
    year, status = 'Completed',
  } = project;

  const projectTitle = title || name || 'Project';
  const projectImg   = img   || image  ||
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80';
  const projectDesc  = description || (typeof details === 'string' ? details : '');
  const liveUrl      = liveDemo || live;

  const projectTechs = technologies.length > 0
    ? technologies
    : (languages ? languages.split(',').map(s => s.trim()) : ['React', 'Node.js']);

  /* Feature highlights — use array details directly or fall back to comma-split string */
  const highlights = Array.isArray(details)
    ? details.filter(Boolean)
    : (typeof details === 'string' && details
        ? details.split(',').slice(0, 3).map(s => s.trim()).filter(Boolean)
        : (projectDesc ? projectDesc.split(',').slice(0, 3).map(s => s.trim()).filter(Boolean) : []));

  /* ── Portal content ── */
  const content = (
    <AnimatePresence>
      {project && (
        <motion.div
          className="pm-backdrop"
          variants={backdropVariants}
          initial="hidden" animate="visible" exit="exit"
          onClick={onClose}
          role="dialog" aria-modal="true" aria-labelledby="pm-title"
        >
          {/* 3-D Tilt Panel */}
          <motion.div
            ref={panelRef}
            className="pm-panel"
            variants={panelVariants}
            initial="hidden" animate="visible" exit="exit"
            onClick={e => e.stopPropagation()}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            tabIndex={-1}
            style={{
              transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              willChange: 'transform',
            }}
          >
            {/* Cursor-following glare overlay */}
            <div
              className="pm-glare"
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%,
                  rgba(56,189,248,0.13) 0%, rgba(255,87,34,0.06) 40%, transparent 65%)`,
              }}
            />

            {/* Close button */}
            <button className="pm-close" onClick={onClose} aria-label="Close project details">
              <FaTimes />
            </button>

            {/* Hero image with skeleton loader */}
            <SkeletonImage src={projectImg} alt={projectTitle} />

            {/* Body */}
            <div className="pm-body">

              {/* Meta: category + year + status */}
              <div className="pm-meta-row">
                <span className="pm-category-badge">
                  <span className="pm-live-dot" aria-hidden="true" />
                  {category.toUpperCase()}
                </span>
                {year && (
                  <span className="pm-meta-chip">
                    <FaCalendarAlt aria-hidden="true" /> {year}
                  </span>
                )}
                <span className="pm-meta-chip pm-status-chip">
                  <FaCheckCircle aria-hidden="true" /> {status}
                </span>
              </div>

              {/* Title */}
              <h2 id="pm-title" className="pm-title">{projectTitle}</h2>

              {/* ── Skills / Tech Stack — auto-rotating pills ── */}
              <div className="pm-skills-section">
                <span className="pm-skills-label">Tech Stack</span>
                <div className="pm-tech-row" aria-label="Technologies used">
                  {projectTechs.map((tech, i) => (
                    <span key={i} className="pm-tech-pill">
                      {tech.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="pm-desc">{projectDesc}</p>

              {/* Feature highlights */}
              {highlights.length > 0 && (
                <ul className="pm-highlights" aria-label="Key features">
                  {highlights.map((h, i) => (
                    <motion.li
                      key={i}
                      className="pm-highlight-item"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + i * 0.08 }}
                    >
                      <span className="pm-highlight-dot" aria-hidden="true" />
                      {h}
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* ── Pinned Footer Action Buttons (Always Visible) ── */}
            <div className="pm-actions">
              <motion.a
                href={liveUrl && liveUrl !== '#' ? liveUrl : (github && github !== '#' ? github : '#')}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn-live"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaExternalLinkAlt className="pm-btn-icon" aria-hidden="true" />
                <span>OPEN LIVE DEMO</span>
              </motion.a>
              <motion.a
                href={github && github !== '#' ? github : 'https://github.com/sundarasamy2005-bit'}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn-source"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaCode className="pm-btn-icon" aria-hidden="true" />
                <span>VIEW SOURCE</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
};

export default React.memo(ProjectModal);
