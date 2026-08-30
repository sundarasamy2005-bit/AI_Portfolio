import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExternalLinkAlt, FaCalendarAlt, FaMapMarkerAlt, FaBriefcase, FaCertificate } from 'react-icons/fa';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 26, stiffness: 320 }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.2 }
  }
};

const InternshipModal = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const roleName = item.role || item.title || 'Internship';
  const companyName = item.company || 'Tech Company';
  const duration = item.duration || '2026';
  const location = item.location || 'Remote';
  const techList = item.technologies || (item.tech ? item.tech.split(',').map((s) => s.trim()) : []);
  const certImg = item.certImg || item.image || 'https://picsum.photos/id/119/800/500';
  const certLink = item.certificateUrl || item.driveLink;

  const modalContent = (
    <AnimatePresence>
      {item && (
        <motion.div
          className="intern-modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            className="intern-modal-container"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Circular Close Button at top-right (Reference Image 2) */}
            <button
              className="intern-modal-close-btn"
              onClick={onClose}
              aria-label="Close certificate modal"
            >
              <FaTimes />
            </button>

            {/* Specific Certificate / Internship Image Display (Reference Image 2) */}
            <div className="intern-modal-image-wrapper">
              <img
                src={certImg}
                alt={`${roleName} certificate preview`}
                className="intern-modal-img"
              />
            </div>

            {/* Modal Details Section (Reference Image 3) */}
            <div className="intern-modal-body">
              <div className="intern-modal-header-row">
                <div className="intern-modal-title-group">
                  <div className="intern-modal-role-row">
                    <div className="intern-modal-briefcase-icon">
                      <FaBriefcase />
                    </div>
                    <h2 className="intern-modal-role">{roleName}</h2>
                  </div>
                  <span className="intern-modal-company">{companyName}</span>
                </div>

                {certLink && (
                  <a
                    href={certLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="intern-modal-external-btn"
                    aria-label="Open full certificate in new tab"
                  >
                    <FaCertificate /> Open Full Certificate <FaExternalLinkAlt className="intern-modal-ext-icon" />
                  </a>
                )}
              </div>

              {/* Meta Row: Duration & Location */}
              <div className="intern-modal-meta-row">
                {duration && (
                  <span className="intern-modal-meta-item">
                    <FaCalendarAlt className="intern-modal-meta-icon" /> {duration}
                  </span>
                )}
                {location && (
                  <span className="intern-modal-meta-item">
                    <FaMapMarkerAlt className="intern-modal-meta-icon" /> {location}
                  </span>
                )}
              </div>

              {/* Tech Stack Pills */}
              {techList.length > 0 && (
                <div className="intern-modal-tech-row" aria-label="Technologies used">
                  {techList.map((t, idx) => (
                    <span key={idx} className="intern-modal-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default React.memo(InternshipModal);
