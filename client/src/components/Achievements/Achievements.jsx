import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  FaThLarge,
  FaCircleNotch,
  FaPlay,
  FaPause,
  FaWaveSquare,
  FaExternalLinkAlt,
  FaGoogleDrive
} from 'react-icons/fa';
import { achievements, CERTIFICATES_GOOGLE_DRIVE_URL } from '../../data/achievements';
import SectionTitle from '../common/SectionTitle';
import './Achievements.css';

/* ── Unique "SHOW ALL CERTIFICATIONS" Meet Point Button (Moves to Google Drive) ── */
const ShowAllCertificationsBtn = ({
  onClick,
  href = CERTIFICATES_GOOGLE_DRIVE_URL,
  label = 'SHOW ALL CERTIFICATIONS'
}) => {
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    } else {
      if (e) e.preventDefault();
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="achieve-meetpoint-btn-wrapper">
      {/* Outer Breathing Pulsing Halo Ring */}
      <div className="meetpoint-pulse-halo" />

      {/* Rotating Ambient Border Glow */}
      <div className="meetpoint-border-glow" />

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="achieve-meetpoint-btn"
        onClick={handleClick}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label={`${label} - Open in Google Drive`}
      >
        {/* Live Indicator Pill - Unique Google Drive indicator */}
        <span className="meetpoint-live-indicator">
          <span className="live-indicator-dot" />
          <span className="live-indicator-text">GOOGLE DRIVE ● 15 VERIFIED</span>
        </span>

        {/* Golden Google Drive / Award Icon */}
        <span className="meetpoint-icon-box">
          <FaGoogleDrive className="meetpoint-award-icon" />
        </span>

        {/* Main Text */}
        <span className="meetpoint-btn-text">{label}</span>

        {/* Sliding Arrow Pill with External Link Indicator */}
        <span className="meetpoint-arrow-circle">
          <FaExternalLinkAlt className="meetpoint-arrow-icon" />
        </span>

        {/* Diagonal Specular Shimmer Sweep on Hover */}
        <div className="meetpoint-shimmer-sweep" />
      </motion.a>
    </div>
  );
};

/* ── Interactive 3D Tilt Card Component for Grid View (Pure Visual - No Text Popup) ── */
const GridTiltCard = ({ item, index, floatEnabled, isCenterMeetingPoint }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      layoutId={`achieve-card-${item.id}`}
      ref={cardRef}
      className={`achieve-grid-card ${isHovered ? 'hovered' : ''} ${isCenterMeetingPoint ? 'center-meetpoint-card' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: floatEnabled && !isHovered ? [0, -7, 0] : 0
      }}
      transition={{
        opacity: { duration: 0.4, delay: index * 0.03 },
        scale: { duration: 0.4, delay: index * 0.03 },
        y: floatEnabled && !isHovered
          ? {
              duration: 3.8 + (index % 4) * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: (index % 5) * 0.28
            }
          : { duration: 0.25 }
      }}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="grid-card-inner" style={{ '--card-color': item.color || '#38bdf8' }}>
        <img src={item.certImg} alt="" loading="lazy" />

        {/* Ambient Top Glow Line */}
        <div className="grid-card-sheen" />

        {/* Luminous Shimmer on Hover */}
        <div className="grid-card-shimmer-beam" />

        {/* If exact center of the 3x5 grid (Card 8 - meet point), show subtle meetpoint badge */}
        {isCenterMeetingPoint && (
          <div
            className="grid-center-meetpoint-badge"
            onClick={(e) => {
              e.stopPropagation();
              window.open(CERTIFICATES_GOOGLE_DRIVE_URL, '_blank', 'noopener,noreferrer');
            }}
            title="Open All Certifications on Google Drive"
          >
            <span className="meetpoint-pulse-dot" />
            <span>GOOGLE DRIVE</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  // View mode: 'orbit' (Reference Image 1) or 'grid' (Reference Image 2)
  const [viewMode, setViewMode] = useState('orbit');
  const [isRotating, setIsRotating] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [floatMotion, setFloatMotion] = useState(true);

  const requestRef = useRef(null);

  // Responsive detector for both web and mobile/android views
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Continuous smooth orbital rotation animation
  useEffect(() => {
    if (!isRotating || isHovered || viewMode !== 'orbit') {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const speed = isMobile ? 0.28 : 0.2; // smooth continuous orbital motion speed

    const animate = () => {
      setRotationAngle((prev) => (prev + speed) % 360);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isRotating, isHovered, viewMode, isMobile]);

  // All 15 cards arranged evenly along the circular orbit ring
  const orbitalPositions = useMemo(() => {
    const total = achievements.length;
    // Radius tuned for Desktop and Mobile (Android)
    const rx = isMobile ? 148 : 345;
    const ry = isMobile ? 160 : 255;

    return achievements.map((item, idx) => {
      const baseAngle = (idx * 360) / total;
      const currentAngle = (baseAngle + rotationAngle) % 360;
      const rad = (currentAngle * Math.PI) / 180;

      const x = rx * Math.cos(rad);
      const y = ry * Math.sin(rad);

      // Depth scaling for 3D perspective
      const depth = Math.sin(rad);
      const scale = isMobile
        ? 0.84 + depth * 0.12
        : 0.92 + depth * 0.15;
      const zIndex = Math.round(20 + depth * 10);

      return {
        item,
        originalIndex: idx,
        x,
        y,
        scale,
        zIndex,
        angle: currentAngle
      };
    });
  }, [rotationAngle, isMobile]);

  const handleMeetPointClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    window.open(CERTIFICATES_GOOGLE_DRIVE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="achievements" className="folio-achievements-motion-section" aria-labelledby="achievements-heading">
      {/* Background ambient lighting */}
      <div className="achieve-ambient-glow" />
      <div className="achieve-ambient-glow-secondary" />

      {/* Header with Title and Mode Switcher */}
      <div className="achieve-header-container">
        <SectionTitle
          id="achievements-heading"
          title="Achievements & Certifications"
          subtitle="Dynamic interactive showcase with smooth radial orbit and floating grid animations across desktop and Android devices."
        />

        {/* View Mode Toggle: Orbit View (Image 1) & Grid View (Image 2) */}
        <div className="achieve-controls-bar">
          <div className="achieve-toggle-group">
            <button
              className={`achieve-mode-btn ${viewMode === 'orbit' ? 'active' : ''}`}
              onClick={() => setViewMode('orbit')}
              aria-label="Orbit View"
            >
              <FaCircleNotch className="btn-icon" />
              <span>Radial Orbit</span>
            </button>
            <button
              className={`achieve-mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid View"
            >
              <FaThLarge className="btn-icon" />
              <span>Gallery Grid</span>
            </button>
          </div>

          {/* Action Tools: Play/Pause in Orbit or Float Toggle in Grid */}
          {viewMode === 'orbit' ? (
            <div className="achieve-orbit-nav-actions">
              <button
                className={`achieve-icon-action-btn ${isRotating ? 'rotating' : ''}`}
                onClick={() => setIsRotating((prev) => !prev)}
                title={isRotating ? 'Pause Orbit' : 'Resume Orbit'}
                aria-label={isRotating ? 'Pause Orbit' : 'Resume Orbit'}
              >
                {isRotating ? <FaPause /> : <FaPlay />}
              </button>
            </div>
          ) : (
            <div className="achieve-orbit-nav-actions">
              <button
                className={`achieve-icon-action-btn ${floatMotion ? 'rotating' : ''}`}
                onClick={() => setFloatMotion((prev) => !prev)}
                title={floatMotion ? 'Disable Floating Motion' : 'Enable Floating Motion'}
                aria-label="Toggle Floating Motion"
              >
                <FaWaveSquare />
              </button>
              <span className="achieve-motion-tag-text">
                {floatMotion ? 'Wave Motion: ON' : 'Wave Motion: OFF'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── VIEW 1: RADIAL CIRCULAR ORBIT (Matching Reference Image 1) ── */}
      {viewMode === 'orbit' && (
        <div
          className="achieve-radial-stage"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Circular Orbit Track Guide */}
          <div className="achieve-orbit-track-ring" />

          {/* 1. MEET POINT: Centered "SHOW ALL CERTIFICATIONS" button with unique indicator & hover effect */}
          <div className="achieve-meetpoint-center">
            <ShowAllCertificationsBtn onClick={handleMeetPointClick} />
          </div>

          {/* 2. SURROUNDING ORBITAL CARDS (NO HOVER WORDS - ENHANCED VISUAL CURSOR ANIMATION) */}
          {orbitalPositions.map(({ item, x, y, scale, zIndex }) => (
            <motion.div
              layout
              layoutId={`achieve-card-${item.id}`}
              key={item.id}
              className="achieve-orbit-card-node"
              style={{
                x,
                y,
                scale,
                zIndex
              }}
              whileHover={{
                scale: scale * 1.25,
                zIndex: 80,
                transition: { type: 'spring', stiffness: 350, damping: 22 }
              }}
            >
              <div className="orbit-node-inner" style={{ '--node-color': item.color || '#38bdf8' }}>
                <img src={item.certImg} alt="" loading="lazy" />

                {/* Ambient Colored Radial Glow */}
                <div
                  className="orbit-node-glow"
                  style={{
                    background: `radial-gradient(circle, ${item.color || '#38bdf8'}55 0%, transparent 70%)`
                  }}
                />

                {/* Dynamic Specular Shimmer Beam on Cursor Hover */}
                <div className="orbit-node-shimmer" />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ── VIEW 2: 3x5 GALLERY GRID WITH FLOATING WAVE MOTION (NO HOVER WORDS - PURE VISUAL TILT) ── */}
      {viewMode === 'grid' && (
        <div className="achieve-grid-wrapper">
          <motion.div
            layout
            className="achieve-grid-stage"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {achievements.map((item, index) => (
              <GridTiltCard
                key={item.id}
                item={item}
                index={index}
                floatEnabled={floatMotion}
                isCenterMeetingPoint={index === 7} // exact center of the 3x5 grid (Row 2, Column 3)
              />
            ))}
          </motion.div>

          {/* Centered Meet Point Button below Gallery Grid - Moves to Google Drive */}
          <div className="achieve-grid-bottom-action">
            <ShowAllCertificationsBtn onClick={handleMeetPointClick} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
