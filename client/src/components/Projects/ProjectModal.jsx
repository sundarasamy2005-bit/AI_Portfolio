import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt, FaRocket, FaCode } from 'react-icons/fa';

const modalVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 35 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 26, stiffness: 320 }
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 25,
    transition: { duration: 0.2 }
  }
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const {
    title,
    name,
    category = 'Web Application',
    description,
    details,
    image,
    img,
    github,
    liveDemo,
    live,
    technologies = [],
    languages
  } = project;

  const projectTitle = name || title || 'Project';
  const projectImg = img || image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80';
  const projectDesc = details || description;
  const projectTechs = technologies.length > 0
    ? technologies
    : (languages ? languages.split(',').map((s) => s.trim()) : ['React', 'JavaScript', 'Tailwind', 'Node.js']);
  const liveUrl = liveDemo || live;

  const modalContent = (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-overlay active ref3-portal-backdrop"
          onClick={onClose}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="ref3-modal-container"
            onClick={(e) => e.stopPropagation()}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            tabIndex={-1}
          >
            {/* Top Close Button */}
            <button
              className="ref3-modal-close-btn"
              onClick={onClose}
              aria-label="Close project details"
            >
              <FaTimes />
            </button>

            {/* Main Picture Banner with Gradient Frame */}
            <div className="ref3-modal-hero-media">
              <img src={projectImg} alt={projectTitle} className="ref3-modal-main-img" />
              <div className="ref3-hero-gradient-overlay" />
            </div>

            {/* Modal Body Content */}
            <div className="ref3-modal-body">
              {/* Category & Status Bar */}
              <div className="ref3-modal-header-meta">
                <div className="ref3-category-badge">
                  <span className="ref3-live-dot" />
                  <span>{category.toUpperCase()}</span>
                </div>
              </div>

              {/* Project Title */}
              <h2 id="modal-project-title" className="ref3-modal-title">
                {projectTitle}
              </h2>

              {/* Technologies Pills */}
              <div className="ref3-tech-pills-row" aria-label="Technologies used">
                {projectTechs.map((tech, idx) => (
                  <span key={idx} className="ref3-tech-pill">
                    {tech.toUpperCase()}
                  </span>
                ))}
              </div>

              {/* Detailed Description */}
              <p className="ref3-modal-desc">{projectDesc}</p>

              {/* Action Buttons */}
              <div className="ref3-modal-actions-row">
                {liveUrl && liveUrl !== '#' && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ref3-btn-visit-live"
                  >
                    <FaRocket className="ref3-btn-icon" /> Visit Live
                  </a>
                )}

                {github && github !== '#' && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ref3-btn-view-source"
                  >
                    <FaCode className="ref3-btn-icon" /> View Source
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default React.memo(ProjectModal);
