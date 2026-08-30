import './Skills.css';
import React from 'react';
import { motion } from 'framer-motion';
import { useSkills } from '../../hooks/useSkills';
import SkillCategory from './SkillCategory';
import Loader from '../common/Loader';
import SectionTitle from '../common/SectionTitle';

const Skills = () => {
  const { skills: categories, loading } = useSkills();

  return (
    <section id="skills" className="folio-skills-section" aria-labelledby="skills-heading">
      <SectionTitle
        id="skills-heading"
        title="Technical Skills"
      />

      <p className="folio-skills-subtitle">
        Comprehensive overview of technologies, frameworks, and tools across development domains.
      </p>

      {loading && (
        <div className="skills-loader-container" aria-live="polite">
          <Loader text="Loading tech stack..." />
        </div>
      )}

      {!loading && (
        <div className="skills-scroll-container">
          <div className="ref2-categories-grid">
            {(categories || []).map((category, index) => (
              <SkillCategory
                key={category.id || category.title || index}
                title={category.title || category.name}
                iconKey={category.iconKey}
                skills={category.skills || []}
                index={index}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default React.memo(Skills);
