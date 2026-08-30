import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExternalLinkAlt, FaAward, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { createPortal } from 'react-dom';
import { achievements } from '../../data/achievements';
import './Achievements.css';

const Achievements = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // Compute arch positions for desktop curve
  const arcCards = useMemo(() => {
    const total = achievements.length;
    const radiusX = 540;
    const radiusY = 320;
    const startAngle = -66;
    const endAngle = 66;
    const angleStep = (endAngle - startAngle) / (total - 1);

    return achievements.map((item, index) => {
      const angleDeg = startAngle + index * angleStep;
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = radiusX * Math.sin(angleRad);
      const y = -radiusY * Math.cos(angleRad) + radiusY * 0.75;

      return {
        ...item,
        x,
        y,
        angle: angleDeg,
        index
      };
    });
  }, []);

  return (
    <section id="achievements" className="folio-certifications-section" aria-labelledby="achievements-heading">
      {/* Dynamic Background Mesh Light */}
      <div className="cert-ambient-mesh-glow" />

      <div className="cert-arch-container">
        {/* Semicircular Curved Arc of Cards (Matching Reference Image) */}
        <div className="cert-cards-arch-stage">
          {arcCards.map((card, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={card.id || idx}
                className={`cert-arch-card-wrapper ${isHovered ? 'is-hovered' : ''}`}
                style={{
                  '--card-x': `${card.x}px`,
                  '--card-y': `${card.y}px`,
                  '--card-angle': `${card.angle}deg`,
                  zIndex: isHovered ? 50 : 10 + idx
                }}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setSelectedCert(card)}
              >
                <motion.div
                  className="cert-arch-card-inner"
                  whileHover={{ scale: 1.15, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                >
                  <img src={card.certImg} alt={card.name} loading="lazy" />
                  
                  {/* Subtle Glow Halo */}
                  <div className="cert-card-glow-halo" />

                  {/* On Hover Info Badge */}
                  <div className="cert-card-hover-tag">
                    <span className="cert-tag-title">{card.badge || 'Verified'}</span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Center Hero Content (Matching Reference Image) */}
        <motion.div
          className="cert-center-content-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="cert-center-badge">
            <FaAward className="badge-gold-icon" />
            <span>VERIFIED CREDENTIALS & MASTERY</span>
          </div>

          <h2 id="achievements-heading" className="cert-center-main-title">
            Let’s Create Something <span className="highlight-gradient-text">Exceptional</span>
          </h2>

          <p className="cert-center-main-desc">
            Verified credentials across Full Stack Development, AI Systems, Cloud Engineering, and Problem Solving. Let's collaborate to build high-performance digital experiences!
          </p>

          <motion.button
            className="cert-center-cta-btn"
            onClick={() => setSelectedCert(achievements[0])}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Explore verified certificates"
          >
            <span>Show All Certificates</span>
            <div className="cta-icon-circle">
              <FaArrowRight />
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Responsive Mobile / Tablet Scrolling Carousel */}
      <div className="cert-mobile-horizontal-wrapper">
        <div className="cert-mobile-scroll-track">
          {achievements.map((item, idx) => (
            <motion.div
              key={`mob-${idx}`}
              className="cert-mobile-card-item"
              onClick={() => setSelectedCert(item)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img src={item.certImg} alt={item.name} loading="lazy" />
              <div className="cert-mobile-card-meta">
                <span className="cert-mob-badge">{item.badge}</span>
                <h4 className="cert-mob-title">{item.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert &&
        createPortal(
          <AnimatePresence>
            <motion.div
              className="cert-modal-backdrop"
              onClick={() => setSelectedCert(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="cert-modal-dialog"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              >
                <button
                  className="cert-modal-close"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate modal"
                >
                  <FaTimes />
                </button>

                <div className="cert-modal-img-wrap">
                  <img src={selectedCert.certImg} alt={selectedCert.name} />
                </div>

                <div className="cert-modal-body">
                  <div className="cert-modal-header-row">
                    <span className="cert-modal-badge">{selectedCert.badge}</span>
                    <span className="cert-modal-year">{selectedCert.year}</span>
                  </div>

                  <h3 className="cert-modal-title">{selectedCert.name}</h3>
                  <p className="cert-modal-issuer">Issued by: <strong>{selectedCert.issuer}</strong></p>
                  <p className="cert-modal-desc">{selectedCert.desc}</p>

                  {selectedCert.skills && (
                    <div className="cert-modal-skills-row">
                      {selectedCert.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="cert-skill-tag">
                          <FaCheckCircle className="skill-check" /> {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="cert-modal-footer">
                    <button
                      className="cert-modal-done-btn"
                      onClick={() => setSelectedCert(null)}
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Achievements;
