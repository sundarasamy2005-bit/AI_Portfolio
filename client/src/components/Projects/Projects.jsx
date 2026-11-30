import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FaExternalLinkAlt, FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useProjects } from '../../hooks/useProjects';
import ProjectModal from './ProjectModal';
import Loader from '../common/Loader';
import './Projects.css';

/* Multiplayer Cursor Agents for Blueprint Build Effect */
const BP_CURSORS = [
  { id: 'c1', color: '#38bdf8', label: 'UI', cls: 'bp-cursor--1' },
  { id: 'c2', color: '#f97316', label: '3D', cls: 'bp-cursor--2' },
  { id: 'c3', color: '#34d399', label: 'API', cls: 'bp-cursor--3' },
  { id: 'c4', color: '#c084fc', label: 'AI', cls: 'bp-cursor--4' },
  { id: 'c5', color: '#fbbf24', label: 'UX', cls: 'bp-cursor--5' },
];

/* ─────────────────── Interactive 3D Slide Card ─────────────────── */
const ProjectSlideCard = ({ project, index, isActive, onOpen }) => {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 0, y: 0 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(sx, [-0.5, 0.5], ['-5deg', '5deg']);
  const rotateX = useTransform(sy, [-0.5, 0.5], ['5deg', '-5deg']);

  const isShowAll = !!project.isShowAllCard;
  const title   = project.title || project.name || 'Project';
  const img     = project.img || project.image;
  const tagline = project.tagline || '';
  const desc    = project.description || tagline;
  const techs   = project.technologies || [];
  const cat     = project.category || 'Web App';

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mx.set(px / rect.width - 0.5);
    my.set(py / rect.height - 0.5);
    setSpot({ x: px, y: py });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className={`projects-slide${isShowAll ? ' projects-slide--showall' : ''}`}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      aria-label={`${title} — click to view`}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') onOpen(project);
      }}
    >
      <motion.div
        ref={cardRef}
        className={`projects-slide-inner${isShowAll ? ' is-gold' : ''}${isActive ? ' is-active-card' : ''}`}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isActive ? 1 : 0.91,
          opacity: isActive ? 1 : 0.42,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: isActive ? 1.015 : 0.94 }}
      >
        {/* Figma-style Blueprint Selection Frame & Corner Handles */}
        {isActive && (
          <div className="bp-selection-frame" aria-hidden="true">
            <span className="bp-frame-tag">
              &#9670; {isShowAll ? 'ArchiveGrid' : `ProjectCard_${String(index + 1).padStart(2, '0')}`}
            </span>
            <span className="bp-handle bp-handle--tl" />
            <span className="bp-handle bp-handle--tr" />
            <span className="bp-handle bp-handle--bl" />
            <span className="bp-handle bp-handle--br" />
          </div>
        )}

        {/* Dynamic Cursor Spotlight */}
        {hovered && (
          <div
            className="projects-slide-spotlight"
            style={{
              background: isShowAll
                ? `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(251, 191, 36, 0.22), transparent 68%)`
                : `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(56, 189, 248, 0.22), transparent 68%)`,
            }}
            aria-hidden="true"
          />
        )}

        {/* ── Left: image ── */}
        <div className="projects-slide-media" aria-hidden="true">
          <div
            className="projects-slide-media-bg"
            style={{ backgroundImage: img ? `url(${img})` : undefined }}
          />
          <div className="projects-slide-media-overlay" />
          <div className="projects-slide-media-glow" />
          <div className="projects-slide-num" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </div>
        </div>

        {/* ── Right: info ── */}
        <div className="projects-slide-info">
          <div className="projects-slide-meta-row">
            <span className={`projects-slide-cat${isShowAll ? ' gold' : ''}`}>
              <span className={`slide-cat-dot${isShowAll ? ' gold' : ''}`} />
              {cat.toUpperCase()}
            </span>
            {project.year && (
              <span className="projects-slide-year">{project.year}</span>
            )}
          </div>

          <h3 className="projects-slide-title">{title}</h3>
          {tagline && <p className="projects-slide-tagline">{tagline}</p>}

          <p className="projects-slide-desc">{desc}</p>

          <div className="projects-slide-tech-row">
            {techs.slice(0, 6).map((tech, ti) => (
              <span
                key={ti}
                className="shuffle-tech-pill shuffle-tech-pill--animated"
                style={{ '--pill-i': ti }}
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            className={`projects-slide-btn${isShowAll ? ' gold' : ' cyan'}`}
            onClick={e => { e.stopPropagation(); onOpen(project); }}
            aria-label={isShowAll ? 'Show all projects' : `See ${title} project`}
          >
            <span className="slide-btn-sweep" aria-hidden="true" />
            {isShowAll
              ? <><FaArrowRight className="slide-btn-icon" aria-hidden="true" /> SHOW ALL COLLECTION</>
              : <><FaExternalLinkAlt className="slide-btn-icon" aria-hidden="true" /> SEE PROJECT</>}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

/* ─────────────────────────── Projects ─────────────────────────── */
const Projects = () => {
  const navigate = useNavigate();
  const { projects: fetchedProjects, loading } = useProjects();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCard, setActiveCard] = useState(0);

  const sectionRef = useRef(null);
  const activeRef = useRef(0);
  const wheelLockRef = useRef(false);
  const touchStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    activeRef.current = activeCard;
  }, [activeCard]);

  const displayProjects = useMemo(() => {
    const list = fetchedProjects?.length ? [...fetchedProjects] : [];
    const featured = list
      .filter(p => !p.isShowAllCard &&
        !['SHOW ALL COLLECTION', 'EXPLORE ALL'].includes(
          (p.title || p.name || '').toUpperCase()
        ))
      .slice(0, 5);

    return [
      ...featured,
      {
        id: 'show-all-collection',
        name: 'Explore All Projects',
        category: 'Full Archive',
        description: 'Complete portfolio — full-stack apps, 3D graphics, AI platforms and more.',
        tagline: 'Complete Portfolio Archive',
        image: '/image/all-projects-robot.png',
        img:   '/image/all-projects-robot.png',
        technologies: ['React', 'Node.js', 'Python', 'Three.js'],
        isShowAllCard: true,
      },
    ];
  }, [fetchedProjects]);

  const total = displayProjects.length; // 6

  const goToCard = useCallback((idx) => {
    const clamped = Math.min(Math.max(idx, 0), total - 1);
    setActiveCard(clamped);
  }, [total]);

  /* Non-passive wheel listener: moves one card right-to-left per scroll notch,
     then releases vertical scroll to the next/previous section at the ends */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (selectedProject) return;
      const rect = el.getBoundingClientRect();
      // Intercept when the projects section is the primary view in the viewport
      const inStage =
        rect.top <= window.innerHeight * 0.35 &&
        rect.bottom >= window.innerHeight * 0.65;
      if (!inStage) return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 4) return;

      const cur = activeRef.current;

      if (delta > 0 && cur < total - 1) {
        e.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        if (Math.abs(rect.top) > 6) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setActiveCard(cur + 1);
        setTimeout(() => { wheelLockRef.current = false; }, 520);
      } else if (delta < 0 && cur > 0) {
        e.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        if (Math.abs(rect.top) > 6) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setActiveCard(cur - 1);
        setTimeout(() => { wheelLockRef.current = false; }, 520);
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [loading, total, selectedProject]);

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const t = e.changedTouches[0];
    const dx = touchStartRef.current.x - t.clientX;
    const dy = touchStartRef.current.y - t.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) goToCard(activeCard + 1);
      else goToCard(activeCard - 1);
    }
  };

  const handleOpen = (project) => {
    if (project.isShowAllCard) navigate('/projects');
    else setSelectedProject(project);
  };

  if (loading) {
    return (
      <section id="projects" aria-label="Projects loading" style={{ padding: '5rem 5%' }}>
        <div className="projects-loader-container" aria-live="polite">
          <Loader text="Loading project portfolio..." />
        </div>
      </section>
    );
  }

  const progressPct = `${((activeCard + 1) / total) * 100}%`;

  return (
    <>
      <div
        ref={sectionRef}
        id="projects"
        className="projects-scroll-root"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Featured projects — scroll to explore"
      >
        <div className="projects-scroll-sticky">
          {/* Blueprint Alignment Guides & Flying Multiplayer Cursors */}
          <div className="bp-stage-overlay" aria-hidden="true">
            <div className="bp-guide-v bp-guide-v--left" />
            <div className="bp-guide-v bp-guide-v--right" />
            <div key={activeCard} className="bp-guide-h-sweep" />
            {BP_CURSORS.map((c) => (
              <div
                key={c.id}
                className={`bp-cursor ${c.cls}`}
                style={{ '--bp-color': c.color }}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 1.5L13.5 7.2L8.2 9.1L6.1 14.2L2 1.5Z"
                    fill={c.color}
                    stroke="#05070e"
                    strokeWidth="1.2"
                  />
                </svg>
                <span className="bp-cursor-tag">{c.label}</span>
              </div>
            ))}
          </div>

          <div
            className="projects-progress-bar"
            style={{ width: progressPct }}
            aria-hidden="true"
          />

          <header className="projects-scroll-header">
            <div>
              <span className="projects-scroll-eyebrow">FEATURED WORK </span>
              <h2 id="projects-heading" className="projects-scroll-title">
                FEATURED PROJECTS
              </h2>
            </div>
            <div className="projects-scroll-controls">
              <button
                type="button"
                className="projects-nav-arrow"
                onClick={() => goToCard(activeCard - 1)}
                disabled={activeCard === 0}
                aria-label="Previous project card"
              >
                <FaChevronLeft />
              </button>
              <div className="projects-scroll-counter" aria-live="polite" aria-atomic="true">
                <span className="scroll-cnt-cur">{String(activeCard + 1).padStart(2, '0')}</span>
                <span className="scroll-cnt-sep"> / </span>
                <span className="scroll-cnt-tot">{String(total).padStart(2, '0')}</span>
              </div>
              <button
                type="button"
                className="projects-nav-arrow"
                onClick={() => goToCard(activeCard + 1)}
                disabled={activeCard === total - 1}
                aria-label="Next project card"
              >
                <FaChevronRight />
              </button>
            </div>
          </header>

          <div className="projects-track-vp">
            <motion.div
              className="projects-h-track"
              style={{ width: `${total * 100}vw` }}
              animate={{ x: `-${activeCard * 100}vw` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {displayProjects.map((project, i) => (
                <ProjectSlideCard
                  key={project.id || i}
                  project={project}
                  index={i}
                  isActive={i === activeCard}
                  onOpen={handleOpen}
                />
              ))}
            </motion.div>
          </div>

          <div className="projects-scroll-footer">
            <div className="projects-scroll-dots" role="tablist" aria-label="Project indicator">
              {displayProjects.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goToCard(i)}
                  className={`projects-scroll-dot${i === activeCard ? ' active' : ''}`}
                  role="tab"
                  aria-selected={i === activeCard}
                  aria-label={`Jump to project ${i + 1}`}
                />
              ))}
            </div>
            <span className="projects-scroll-hint" aria-hidden="true">
              &darr; scroll one by one or use arrows &rarr;
            </span>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default React.memo(Projects);
