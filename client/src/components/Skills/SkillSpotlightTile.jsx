import React, { useState, useRef, useMemo, useCallback } from 'react';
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
  FaMicrophone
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

const resolveSkillIcon = (iconName) => {
  if (!iconName) return <FaCode />;
  const normalized = iconName.toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (normalized) {
    case 'html':
    case 'html5':
      return <FaHtml5 className="purple-card-icon-svg" />;
    case 'css':
    case 'css3':
      return <FaCss3Alt className="purple-card-icon-svg" />;
    case 'javascript':
    case 'js':
      return <SiJavascript className="purple-card-icon-svg" />;
    case 'typescript':
    case 'ts':
      return <SiTypescript className="purple-card-icon-svg" />;
    case 'react':
    case 'reactjs':
      return <FaReact className="purple-card-icon-svg" />;
    case 'next':
    case 'nextjs':
      return <SiNextdotjs className="purple-card-icon-svg" />;
    case 'tailwind':
    case 'tailwindcss':
      return <SiTailwindcss className="purple-card-icon-svg" />;
    case 'bootstrap':
      return <FaBootstrap className="purple-card-icon-svg" />;
    case 'node':
    case 'nodejs':
      return <FaNodeJs className="purple-card-icon-svg" />;
    case 'express':
      return <SiExpress className="purple-card-icon-svg" />;
    case 'python':
      return <FaPython className="purple-card-icon-svg" />;
    case 'java':
      return <FaJava className="purple-card-icon-svg" />;
    case 'cplusplus':
    case 'cpp':
      return <SiCplusplus className="purple-card-icon-svg" />;
    case 'mongodb':
    case 'mongo':
      return <SiMongodb className="purple-card-icon-svg" />;
    case 'firebase':
    case 'firestore':
      return <SiFirebase className="purple-card-icon-svg" />;
    case 'git':
      return <FaGitAlt className="purple-card-icon-svg" />;
    case 'github':
      return <FaGithub className="purple-card-icon-svg" />;
    case 'figma':
      return <FaFigma className="purple-card-icon-svg" />;
    case 'postman':
      return <SiPostman className="purple-card-icon-svg" />;
    case 'vscode':
    case 'vs':
      return <VscCode className="purple-card-icon-svg" />;
    default:
      return <FaCode className="purple-card-icon-svg" />;
  }
};

// Skill descriptive captions for reference image aesthetic
const getSkillTagline = (name) => {
  const n = (name || '').toLowerCase();
  if (n.includes('react')) return 'Building reactive interfaces with modern hooks & state.';
  if (n.includes('html')) return 'Semantic structuring & modern HTML5 standards.';
  if (n.includes('css')) return 'Fluid layouts, keyframes & responsive design.';
  if (n.includes('js') || n.includes('javascript')) return 'ES6+, async architecture & DOM manipulation.';
  if (n.includes('node')) return 'Event-driven backend microservices & APIs.';
  if (n.includes('express')) return 'Fast, unopinionated REST API routing & middleware.';
  if (n.includes('python')) return 'AI modeling, data pipelines & script automation.';
  if (n.includes('mongo')) return 'NoSQL document databases, indexing & aggregation.';
  if (n.includes('firebase')) return 'Real-time database sync, Auth & Cloud Functions.';
  if (n.includes('tailwind')) return 'Utility-first styling & rapid design systems.';
  if (n.includes('figma')) return 'Wireframing, interactive prototyping & UI specs.';
  if (n.includes('postman')) return 'API testing, documentation & endpoint debugging.';
  if (n.includes('git')) return 'Distributed version control & collaborative workflow.';
  if (n.includes('java')) return 'OOP design patterns, algorithms & enterprise backend.';
  if (n.includes('c++') || n.includes('cpp')) return 'High-performance memory management & DSA.';
  return 'Modern software engineering & technical implementation.';
};

const SkillSpotlightTile = ({ skill, index = 0, dragConstraints }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const iconComponent = useMemo(() => resolveSkillIcon(skill.icon || skill.name), [skill.icon, skill.name]);
  const tagline = useMemo(() => getSkillTagline(skill.name), [skill.name]);

  const brandColor = skill.color || '#C084FC';
  const isLightActive = isHovered || isDragging;

  return (
    <motion.div
      ref={cardRef}
      className={`purple-glass-card ${isLightActive ? 'purple-card-active' : ''} ${isDragging ? 'purple-card-dragging' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      drag
      dragConstraints={dragConstraints}
      dragElastic={0.2}
      dragTransition={{
        bounceStiffness: 400,
        bounceDamping: 25,
        power: 0.3,
      }}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      whileDrag={{
        scale: 1.06,
        cursor: 'grabbing',
        zIndex: 50,
      }}
      whileTap={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      animate={
        isDragging
          ? {}
          : {
              y: [0, index % 2 === 0 ? -6 : -10, 0],
            }
      }
      transition={{
        y: {
          duration: 4 + (index % 3) * 0.8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: (index * 0.3) % 2,
        },
        opacity: { duration: 0.5, delay: index * 0.03 },
        scale: { duration: 0.5, delay: index * 0.03 },
      }}
      tabIndex={0}
      role="button"
      aria-label={`${skill.name} - ${skill.level || 80}%`}
    >
      {/* Light Tracking Overlay */}
      <div
        className="purple-card-spotlight"
        style={{
          background: isLightActive
            ? `radial-gradient(220px circle at ${mousePos.x || 100}px ${mousePos.y || 100}px, rgba(192, 132, 252, 0.25) 0%, rgba(147, 51, 234, 0.1) 60%, transparent 85%)`
            : undefined,
          opacity: isLightActive ? 1 : 0,
        }}
      />

      {/* Radiant Glowing Border */}
      <div
        className="purple-card-glow-border"
        style={{
          opacity: isLightActive ? 1 : 0,
          borderColor: isLightActive ? 'rgba(216, 180, 254, 0.6)' : undefined,
          boxShadow: isLightActive ? '0 0 30px rgba(192, 132, 252, 0.4), inset 0 0 15px rgba(192, 132, 252, 0.2)' : undefined,
        }}
      />

      {/* Top Header: 3D Gradient Glowing Sphere / Orb (Matching Reference Image) */}
      <div className="purple-card-header">
        <div className="purple-orb-wrapper">
          <div className="purple-3d-orb">
            <div className="purple-orb-glow" style={{ background: brandColor }} />
            <div className="purple-orb-icon" style={{ color: '#FFFFFF' }}>
              {iconComponent}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Body: Question/Text Content matching reference typography */}
      <div className="purple-card-body">
        <h3 className="purple-card-title">{skill.name}</h3>
        <p className="purple-card-desc">{tagline}</p>
      </div>

      {/* Bottom Footer Action Bar: Translucent Mic & Input Bar (Matching Reference Image) */}
      <div className="purple-card-footer">
        <span className="purple-card-input-placeholder">
          Proficiency • {skill.level || 80}%
        </span>
        <div className="purple-card-mic-btn" style={{ background: `linear-gradient(135deg, ${brandColor}dd, ${brandColor}88)` }}>
          <FaMicrophone className="purple-mic-icon" />
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(SkillSpotlightTile);
