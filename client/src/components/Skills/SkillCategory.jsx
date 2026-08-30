import React from 'react';
import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import { FaCode, FaPaintBrush, FaServer, FaTerminal } from 'react-icons/fa';

const resolveCategoryIcon = (title, iconKey) => {
  const t = (title || '').toLowerCase();
  if (iconKey === 'design' || t.includes('ui') || t.includes('ux') || t.includes('design')) {
    return <FaPaintBrush className="ref2-cat-header-icon" />;
  }
  if (iconKey === 'backend' || t.includes('backend') || t.includes('database')) {
    return <FaServer className="ref2-cat-header-icon" />;
  }
  if (iconKey === 'terminal' || t.includes('programming') || t.includes('language')) {
    return <FaTerminal className="ref2-cat-header-icon" />;
  }
  return <FaCode className="ref2-cat-header-icon" />;
};

const SkillCategory = ({ title, iconKey, skills = [], index = 0 }) => {
  if (!skills || skills.length === 0) return null;

  const categoryIcon = resolveCategoryIcon(title, iconKey);

  return (
    <motion.div
      className="ref2-category-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Category Header matching Reference Image 2 */}
      <div className="ref2-category-header">
        <span className="ref2-cat-icon-wrap">{categoryIcon}</span>
        <h3 className="ref2-category-title">{title}</h3>
      </div>

      {/* Vertical Stack of Skill Rows */}
      <div className="ref2-skill-stack">
        {skills.map((skill, idx) => (
          <SkillCard
            key={skill.name || idx}
            name={skill.name}
            icon={skill.icon}
            level={skill.level}
            color={skill.color}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default React.memo(SkillCategory);
