import './Skills.css';
import React from 'react';
import { motion } from 'framer-motion';
import SkillOrbitCarousel from './SkillOrbitCarousel';
import SectionTitle from '../common/SectionTitle';

const Skills = () => {
  return (
    <section id="skills" className="folio-skills-section" aria-labelledby="skills-heading">
      <SectionTitle
        id="skills-heading"
        title="Technical Skills"
      />

      <p className="folio-skills-subtitle">
        Comprehensive overview of technologies, frameworks, and tools across development domains.
      </p>

      {/* 3D Orbit Carousel only */}
      <motion.div
        className="orbit-carousel-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SkillOrbitCarousel />
      </motion.div>
    </section>
  );
};

export default React.memo(Skills);
