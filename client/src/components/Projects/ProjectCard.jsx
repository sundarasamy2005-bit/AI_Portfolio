import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ project, onOpenModal, onOpenAllCollection, index = 0 }) => {
  const {
    title,
    name,
    category = 'Web Application',
    tagline,
    description,
    image,
    img,
    technologies = [],
    languages,
    featured,
    isShowAllCard
  } = project;

  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  // 3D Tilt Physics using Framer Motion Springs
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-6deg', '6deg']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);

    setSpotlightPos({ x: mouseX, y: mouseY });
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const projectTitle = name || title || 'Project';
  const isShowAll = isShowAllCard || index === 5 || projectTitle.toUpperCase().includes('SHOW ALL');
  const projectImg = isShowAll ? '/image/show-all-card-bg.png' : (img || image);
  const projectTagline = tagline || description;

  const projectTechs = technologies.length > 0
    ? technologies
    : (languages ? languages.split(',').map((s) => s.trim()) : ['React', 'Web']);

  const indexTag = String(index + 1).padStart(2, '0');
  const stickyTopOffset = 100 + index * 32;

  const handleCardClick = () => {
    if (isShowAll) {
      if (onOpenAllCollection) onOpenAllCollection();
      else window.location.href = '/projects';
    } else {
      if (onOpenModal) onOpenModal(project);
    }
  };

  return (
    <div
      className="ref1-sticky-card-wrapper"
      style={{
        '--card-index': index,
        top: `${stickyTopOffset}px`,
        zIndex: 10 + index,
      }}
    >
      <motion.div
        ref={cardRef}
        className={`ref1-horizontal-card ref1-fullbg-card ${featured ? 'featured-card' : ''} ${isShowAll ? 'show-all-collection-card' : ''}`}
        style={{
          backgroundImage: `url(${projectImg})`,
          rotateX: isShowAll ? 0 : rotateX,
          rotateY: isShowAll ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        whileHover={{ scale: 1.012 }}
        aria-label={`${projectTitle} project card`}
      >
        {/* Dynamic Cursor Spotlight Tracking */}
        {isHovered && (
          <div
            className="card-spotlight-layer"
            style={{
              background: isShowAll
                ? `radial-gradient(550px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(234, 179, 8, 0.22), transparent 70%)`
                : `radial-gradient(550px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(56, 189, 248, 0.22), transparent 70%)`
            }}
          />
        )}

        {/* Ambient Specular Glass Light Sheen */}
        <div className="card-ambient-glass-sheen" />

        {/* Full BG gradient overlay */}
        <div className="ref1-fullbg-overlay" />

        {/* Top Bar: Category on left & Index Badge on right */}
        <div className="ref1-card-top-bar">
          {!isShowAll ? (
            <div className="ref1-card-category-pill">
              <span className="category-live-dot" />
              <span>{category.toUpperCase()}</span>
            </div>
          ) : (
            <div className="ref1-card-category-pill gold-pill">
              <span className="category-live-dot gold-dot" />
              <span>FULL ARCHIVE</span>
            </div>
          )}

          <div className="ref1-card-top-right-group">
            {!isShowAll && (
              <motion.div
                className="ref1-card-hover-hint"
                whileHover={{ scale: 1.05 }}
              >
                <span>Explore Details</span>
                <FaExternalLinkAlt className="hint-icon" />
              </motion.div>
            )}
            <div className="ref1-card-index-tag">{indexTag}</div>
          </div>
        </div>

        {/* Special Show All Collection Center Button (Reference Image 1) */}
        {isShowAll ? (
          <div className="ref1-show-all-center-container">
            {/* Animated Pulse Halo Ring */}
            <div className="show-all-pulse-ring" />

            <motion.button
              className="ref1-show-all-btn-pill"
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
              aria-label="Show All Projects Collection"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>SHOW ALL COLLECTION</span>
              <FaArrowRight className="show-all-arrow-icon" />
            </motion.button>
          </div>
        ) : (
          /* Content overlay at the bottom */
          <div className="ref1-card-left-content">
            {/* Project Title & Tagline */}
            <div className="ref1-card-title-group">
              <h3 className="ref1-card-title">{projectTitle}</h3>
              {projectTagline && (
                <p className="ref1-card-tagline">{projectTagline}</p>
              )}
            </div>

            {/* Technology Badges */}
            <div className="ref2-project-tech-row" aria-label="Technologies used">
              {projectTechs.slice(0, 4).map((tech, idx) => (
                <span key={idx} className="ref2-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default React.memo(ProjectCard);
