import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaGithub,
  FaArrowRight
} from 'react-icons/fa';
import { ALL_PROJECTS_CATALOG } from '../hooks/useProjects';
import ProjectModal from '../components/Projects/ProjectModal';
import './AllProjects.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 24,
      stiffness: 260
    }
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.2 }
  }
};

const floatingBadgeVariants = {
  animate1: {
    y: [-6, 8, -6],
    rotate: [-2, 3, -2],
    transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
  },
  animate2: {
    y: [8, -7, 8],
    rotate: [3, -3, 3],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }
  },
  animate3: {
    y: [-5, 7, -5],
    rotate: [-3, 2, -3],
    transition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }
  }
};

// Theme color map based on index for vibrant, individualized project presentation
const THEME_CLASSES = [
  'theme-gold',     // 01
  'theme-cyan',     // 02
  'theme-purple',   // 03
  'theme-emerald',  // 04
  'theme-rose',     // 05
  'theme-indigo',   // 06
  'theme-amber',    // 07
  'theme-magenta',  // 08
  'theme-teal'      // 09
];

const AllProjects = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(ALL_PROJECTS_CATALOG.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return ALL_PROJECTS_CATALOG;
    return ALL_PROJECTS_CATALOG.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="all-projects-page">
      {/* Dynamic Ambient Background Glows */}
      <div className="all-projects-glow-top" />
      <div className="all-projects-glow-bottom" />
      <div className="all-projects-glow-center" />

      <div className="all-projects-container">
        {/* Top Navigation Bar */}
        <header className="all-projects-header">
          <motion.button
            className="all-projects-back-btn"
            onClick={() => navigate('/portfolio')}
            aria-label="Back to home portfolio"
            whileHover={{ x: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaArrowLeft /> Back to Portfolio
          </motion.button>
        </header>

        {/* Hero Showcase Banner with 3D Robot Developer & Floating Effects */}
        <motion.div
          className="all-projects-hero-banner"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-banner-mesh-glow" />

          <div className="all-projects-hero-left">
            <div className="all-projects-hero-badge">
              <span className="live-pulse-dot" />
              <span>Full Portfolio Archive ({ALL_PROJECTS_CATALOG.length} Projects)</span>
            </div>

            <h1 className="all-projects-main-title">
              ALL <span className="highlight-text">PROJECTS</span> COLLECTION
            </h1>

            <p className="all-projects-main-subtitle">
              An interactive catalogue of production web apps, full-stack architectures, 3D WebGL scenes, and AI generative tools engineered with modern frameworks.
            </p>
          </div>

          {/* Right Column: 3D Robot Showcase with Floating Tech Chips */}
          <div className="all-projects-hero-right">
            <div className="all-projects-robot-stage">
              <motion.div
                className="floating-chip chip-react"
                variants={floatingBadgeVariants}
                animate="animate1"
              >
                ⚛️ React.js
              </motion.div>

              <motion.div
                className="floating-chip chip-ai"
                variants={floatingBadgeVariants}
                animate="animate2"
              >
                🤖 AI & Three.js
              </motion.div>

              <motion.div
                className="floating-chip chip-design"
                variants={floatingBadgeVariants}
                animate="animate3"
              >
                🎨 Figma & UI/UX
              </motion.div>

              <div className="all-projects-robot-wrapper">
                <img
                  src="/image/all-projects-robot.png"
                  alt="3D Developer Robot"
                  className="all-projects-robot-img"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Bar */}
        <div className="all-projects-filter-bar" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`all-projects-filter-pill${activeCategory === cat ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Numbered Projects List */}
        <motion.div
          className="all-projects-horizontal-list"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const numTag = String(index + 1).padStart(2, '0');
              const projectTitle = project.name || project.title;
              const projectImg = project.img || project.image;
              const projectTagline = project.description || project.details || 'Interactive Web Application';
              const projectTechs = project.technologies || [];
              const themeClass = THEME_CLASSES[index % THEME_CLASSES.length];

              return (
                <motion.div
                  key={project.id || index}
                  className={`all-projects-banner-card ${themeClass}`}
                  variants={cardVariants}
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                >
                  {/* Left Column: Huge Outlined Number with Glowing Color (Reference Image 2) */}
                  <div className="banner-card-number-col">
                    <span className="banner-outlined-number">{numTag}</span>
                  </div>

                  {/* Middle Left: Thumbnail Image Preview with Aura Glow (Reference Image 2) */}
                  <div className="banner-card-img-col">
                    <div className="banner-img-glow-halo" />
                    <img src={projectImg} alt={projectTitle} loading="lazy" />
                  </div>

                  {/* Middle Right: Title, Subtitle, Tech Pills & Actions (Reference Image 2) */}
                  <div className="banner-card-info-col">
                    <div className="banner-card-text-block">
                      <div className="banner-project-header-row">
                        <h3 className="banner-project-title">{projectTitle}</h3>
                        {project.category && (
                          <span className="banner-category-pill">{project.category}</span>
                        )}
                      </div>
                      <p className="banner-project-tagline">{projectTagline}</p>
                    </div>

                    {/* Tech Stack Pills */}
                    {projectTechs.length > 0 && (
                      <div className="banner-tech-pills-row">
                        {projectTechs.slice(0, 4).map((tech, idx) => (
                          <span
                            key={idx}
                            className="banner-tech-tag banner-tech-tag--animated"
                            style={{ '--pill-i': idx }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons Row (GitHub, Live Link, MORE DETAILS - Reference Image 2) */}
                    <div className="banner-card-actions-row">
                      {project.github && project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="banner-icon-action-btn"
                          aria-label={`View ${projectTitle} on GitHub`}
                          title="View Source Code on GitHub"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaGithub />
                        </a>
                      )}

                      {project.liveDemo && project.liveDemo !== '#' && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="banner-icon-action-btn"
                          aria-label={`Open ${projectTitle} live demo`}
                          title="Open Live Application"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaExternalLinkAlt />
                        </a>
                      )}

                      <button
                        className="banner-more-details-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        aria-label={`View full details for ${projectTitle}`}
                      >
                        <span>MORE DETAILS</span>
                        <FaArrowRight className="more-details-arrow" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default AllProjects;
