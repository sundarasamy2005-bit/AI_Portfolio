import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaBootstrap,
  FaCode,
  FaSearch,
  FaPencilRuler
} from 'react-icons/fa';
import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiTailwindcss,
  SiPostman,
  SiCplusplus,
  SiNextdotjs,
  SiTypescript
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

const resolveIcon = (iconName) => {
  if (!iconName) return <FaCode className="skill-row-svg" />;
  const normalized = iconName.toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (normalized) {
    case 'html':
    case 'html5':
      return <FaHtml5 className="skill-row-svg" />;
    case 'css':
    case 'css3':
      return <FaCss3Alt className="skill-row-svg" />;
    case 'javascript':
    case 'js':
      return <SiJavascript className="skill-row-svg" />;
    case 'typescript':
    case 'ts':
      return <SiTypescript className="skill-row-svg" />;
    case 'react':
    case 'reactjs':
      return <FaReact className="skill-row-svg" />;
    case 'next':
    case 'nextjs':
      return <SiNextdotjs className="skill-row-svg" />;
    case 'tailwind':
    case 'tailwindcss':
      return <SiTailwindcss className="skill-row-svg" />;
    case 'bootstrap':
      return <FaBootstrap className="skill-row-svg" />;
    case 'node':
    case 'nodejs':
      return <FaNodeJs className="skill-row-svg" />;
    case 'express':
      return <SiExpress className="skill-row-svg" />;
    case 'python':
      return <FaPython className="skill-row-svg" />;
    case 'java':
      return <FaJava className="skill-row-svg" />;
    case 'cplusplus':
    case 'cpp':
      return <SiCplusplus className="skill-row-svg" />;
    case 'mongodb':
    case 'mongo':
      return <SiMongodb className="skill-row-svg" />;
    case 'firebase':
    case 'firestore':
      return <SiFirebase className="skill-row-svg" />;
    case 'git':
      return <FaGitAlt className="skill-row-svg" />;
    case 'github':
      return <FaGithub className="skill-row-svg" />;
    case 'figma':
      return <FaFigma className="skill-row-svg" />;
    case 'adobexd':
    case 'xd':
      return <FaPencilRuler className="skill-row-svg" />;
    case 'research':
    case 'userresearch':
      return <FaSearch className="skill-row-svg" />;
    case 'wireframing':
      return <FaPencilRuler className="skill-row-svg" />;
    case 'postman':
      return <SiPostman className="skill-row-svg" />;
    case 'vscode':
    case 'vs':
      return <VscCode className="skill-row-svg" />;
    default:
      return <FaCode className="skill-row-svg" />;
  }
};

const SkillCard = ({ name, icon, level = 75, color = '#38bdf8' }) => {
  const IconComponent = useMemo(() => resolveIcon(icon || name), [icon, name]);

  return (
    <motion.div
      className="ref2-skill-row"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, x: 4 }}
      transition={{ duration: 0.3 }}
      aria-label={`${name} ${level}%`}
    >
      {/* Top Header Line: Icon + Name on left, Percent on right (Matching Reference Image 2) */}
      <div className="ref2-skill-row-top">
        <div className="ref2-skill-left">
          {/* Blue Glowing Icon Badge */}
          <div className="ref2-skill-badge" style={{ borderColor: `${color}66` }}>
            <span className="ref2-skill-icon" style={{ color: color }}>
              {IconComponent}
            </span>
          </div>
          <span className="ref2-skill-name">{name}</span>
        </div>
        <span className="ref2-skill-percent" style={{ color: color }}>
          {level}%
        </span>
      </div>

      {/* Bottom Progress Bar: Glowing Blue Fill (Matching Reference Image 2) */}
      <div className="ref2-skill-progress-track">
        <motion.div
          className="ref2-skill-progress-fill"
          style={{
            background: `linear-gradient(90deg, #1d4ed8 0%, ${color} 100%)`,
            boxShadow: `0 0 10px ${color}aa`,
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
};

export default React.memo(SkillCard);
