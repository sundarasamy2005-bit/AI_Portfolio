import React, { useMemo, useState, useRef, useCallback } from 'react';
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
  FaCode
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
      return <FaHtml5 />;
    case 'css':
    case 'css3':
      return <FaCss3Alt />;
    case 'javascript':
    case 'js':
      return <SiJavascript />;
    case 'typescript':
    case 'ts':
      return <SiTypescript />;
    case 'react':
    case 'reactjs':
      return <FaReact />;
    case 'next':
    case 'nextjs':
      return <SiNextdotjs />;
    case 'tailwind':
    case 'tailwindcss':
      return <SiTailwindcss />;
    case 'bootstrap':
      return <FaBootstrap />;
    case 'node':
    case 'nodejs':
      return <FaNodeJs />;
    case 'express':
      return <SiExpress />;
    case 'python':
      return <FaPython />;
    case 'java':
      return <FaJava />;
    case 'cplusplus':
    case 'cpp':
      return <SiCplusplus />;
    case 'mongodb':
    case 'mongo':
      return <SiMongodb />;
    case 'firebase':
    case 'firestore':
      return <SiFirebase />;
    case 'git':
      return <FaGitAlt />;
    case 'github':
      return <FaGithub />;
    case 'figma':
      return <FaFigma />;
    case 'postman':
      return <SiPostman />;
    case 'vscode':
    case 'vs':
      return <VscCode />;
    default:
      return <FaCode />;
  }
};

const CircularProgressRing = ({ skill, index = 0 }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const iconComponent = useMemo(() => resolveSkillIcon(skill.icon || skill.name), [skill.icon, skill.name]);

  const level = skill.level || 75;
  const brandColor = skill.color || '#ff3b30';

  // SVG Ring Math
  const radius = 54;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = 2 * Math.PI * normalizedRadius; // ~307.88
  const strokeDashoffset = circumference - (level / 100) * circumference;

  return (
    <motion.div
      ref={cardRef}
      className="radial-skill-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Light Tracking Overlay */}
      <div
        className="radial-card-spotlight"
        style={{
          background: isHovered
            ? `radial-gradient(160px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 59, 48, 0.22) 0%, transparent 80%)`
            : undefined,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Circular Progress Meter (Reference Image 2) */}
      <div className="radial-ring-wrapper">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="radial-ring-svg"
        >
          {/* Background Track Circle */}
          <circle
            stroke="#262626"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Animated Gradient Active Circle */}
          <motion.circle
            stroke={brandColor}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.05 + 0.2, ease: [0.16, 1, 0.3, 1] }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            style={{
              transformOrigin: '50% 50%',
              transform: 'rotate(-90deg)',
              filter: isHovered ? `drop-shadow(0 0 12px ${brandColor})` : 'none',
            }}
          />
        </svg>

        {/* Center Tech Icon */}
        <div
          className="radial-center-icon"
          style={{
            color: isHovered ? brandColor : '#ffffff',
            filter: isHovered ? `drop-shadow(0 0 14px ${brandColor})` : 'none',
          }}
        >
          {iconComponent}
        </div>
      </div>

      {/* Label Underneath (Reference Image 2) */}
      <span className="radial-skill-name">{skill.name}</span>
      <span className="radial-skill-percent" style={{ color: brandColor }}>
        {level}%
      </span>
    </motion.div>
  );
};

export default React.memo(CircularProgressRing);
