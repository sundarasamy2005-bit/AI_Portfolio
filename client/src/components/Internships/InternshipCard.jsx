import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaBriefcase } from 'react-icons/fa';

const InternshipCard = ({ item, onSelect, index = 0 }) => {
  const roleName = item.role || item.title || 'Internship';
  const companyName = item.company || 'Tech Company';
  const cardImage = item.certImg || item.image || `https://picsum.photos/id/${(index + 1) * 20 + 100}/600/400`;

  const handleClick = (e) => {
    e.preventDefault();
    if (onSelect) onSelect(item);
  };

  return (
    <motion.div
      className="intern-flip-card"
      onClick={handleClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
      aria-label={`${roleName} at ${companyName} - Click to view certificate`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e);
        }
      }}
    >
      {/* Arrow Link Icon — top right corner (Reference Image 1) */}
      <div className="intern-card-arrow-btn" onClick={handleClick}>
        <FaExternalLinkAlt />
      </div>

      {/* Background Image Layer */}
      <div className="intern-card-bg-image">
        <img src={cardImage} alt={`${roleName} at ${companyName}`} loading="lazy" />
      </div>

      {/* Bottom-Left Purple Briefcase Badge (Reference Image 1) */}
      <div className="intern-card-bottom-badge">
        <div className="intern-overlay-icon">
          <FaBriefcase />
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(InternshipCard);
