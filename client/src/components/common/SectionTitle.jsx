/**
 * SectionTitle — Premium animated section header.
 * Accepts id prop for accessibility (aria-labelledby on sections).
 * Uses Framer Motion when available for reveal animation.
 */
import React from 'react';
import { motion } from 'framer-motion';
import './SectionTitle.css';

const SectionTitle = ({ title, subtitle, id, align = 'left' }) => {
  return (
    <motion.div
      className={`section-header section-header--${align}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 className="section-title" id={id}>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
};

export default React.memo(SectionTitle);
