import React, { useRef, useEffect, useState, useMemo } from 'react';
import {
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaPython,
  FaJava, FaGitAlt, FaGithub, FaFigma, FaBootstrap, FaCode
} from 'react-icons/fa';
import {
  SiJavascript, SiExpress, SiMongodb, SiFirebase,
  SiTailwindcss, SiPostman, SiCplusplus,
  SiNextdotjs, SiTypescript
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import './SkillOrbitCarousel.css';

/* ─── Icon resolver ────────────────────────────────────── */
const resolveIcon = (name = '') => {
  const k = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const m = {
    html5: <FaHtml5 />, html: <FaHtml5 />,
    css3: <FaCss3Alt />, css: <FaCss3Alt />,
    javascript: <SiJavascript />, js: <SiJavascript />,
    typescript: <SiTypescript />, ts: <SiTypescript />,
    react: <FaReact />, reactjs: <FaReact />,
    nextjs: <SiNextdotjs />, next: <SiNextdotjs />,
    tailwind: <SiTailwindcss />, tailwindcss: <SiTailwindcss />,
    bootstrap: <FaBootstrap />,
    nodejs: <FaNodeJs />, node: <FaNodeJs />,
    express: <SiExpress />,
    python: <FaPython />,
    java: <FaJava />,
    cplusplus: <SiCplusplus />, cpp: <SiCplusplus />,
    mongodb: <SiMongodb />, mongo: <SiMongodb />,
    firebase: <SiFirebase />,
    git: <FaGitAlt />,
    github: <FaGithub />,
    figma: <FaFigma />,
    postman: <SiPostman />,
    vscode: <VscCode />, vs: <VscCode />,
  };
  return m[k] || <FaCode />;
};

/* ─── Skill data ───────────────────────────────────────── */
// eslint-disable-next-line react/only-export-components
export const ALL_ORBIT_SKILLS = [
  { name: 'HTML5',      icon: 'html5',      color: '#E34F26' },
  { name: 'CSS3',       icon: 'css3',       color: '#1572B6' },
  { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
  { name: 'React',      icon: 'react',      color: '#61DAFB' },
  { name: 'Tailwind',   icon: 'tailwind',   color: '#06B6D4' },
  { name: 'Bootstrap',  icon: 'bootstrap',  color: '#7952B3' },
  { name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
  { name: 'Node.js',    icon: 'nodejs',     color: '#339933' },
  { name: 'Express',    icon: 'express',    color: '#38BDF8' },
  { name: 'MongoDB',    icon: 'mongodb',    color: '#47A248' },
  { name: 'Firebase',   icon: 'firebase',   color: '#FFCA28' },
  { name: 'Python',     icon: 'python',     color: '#3776AB' },
  { name: 'Java',       icon: 'java',       color: '#5382A1' },
  { name: 'C++',        icon: 'cplusplus',  color: '#00599C' },
  { name: 'Git',        icon: 'git',        color: '#F05032' },
  { name: 'GitHub',     icon: 'github',     color: '#c9d1d9' },
  { name: 'Figma',      icon: 'figma',      color: '#F24E1E' },
  { name: 'VS Code',    icon: 'vscode',     color: '#007ACC' },
  { name: 'Postman',    icon: 'postman',    color: '#FF6C37' },
  { name: 'Next.js',    icon: 'nextjs',     color: '#c9d1d9' },
];

/* ─── Main Component ───────────────────────────────────── */
const SkillOrbitCarousel = () => {
  const angleRef  = useRef(0);
  const rafRef    = useRef(null);
  const pausedRef = useRef(false);
  const [angle, setAngle]             = useState(0);
  const [active, setActive]           = useState(ALL_ORBIT_SKILLS[2]); // start on React

  /* Auto-rotate animation loop */
  useEffect(() => {
    const SPEED = 0.22; // degrees per frame
    const tick = () => {
      if (!pausedRef.current) {
        angleRef.current = (angleRef.current + SPEED) % 360;
        setAngle(angleRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* Compute 3D ellipse positions each frame */
  const cards = useMemo(() => {
    const total = ALL_ORBIT_SKILLS.length;
    const RX = 330; // horizontal radius
    const RY = 95;  // vertical radius — creates depth illusion
    return ALL_ORBIT_SKILLS.map((skill, i) => {
      const theta  = ((i / total) * 360 + angle) % 360;
      const rad    = (theta * Math.PI) / 180;
      const x      = RX * Math.sin(rad);
      const y      = RY * Math.cos(rad);
      const cosVal = Math.cos(rad);
      const scale  = 0.48 + 0.52 * ((cosVal + 1) / 2);   // 0.48 (back) → 1.0 (front)
      const z      = 400 * cosVal;
      const opacity = 0.28 + 0.72 * ((cosVal + 1) / 2);   // fade back cards
      const tiltDeg = -theta * 0.18;                       // subtle card tilt along orbit
      return { skill, x, y, z, scale, opacity, tiltDeg };
    });
  }, [angle]);

  /* Paint back-to-front */
  const sorted = useMemo(() => [...cards].sort((a, b) => a.z - b.z), [cards]);

  return (
    <div
      className="orbit-stage"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      aria-label="3D skill orbit carousel"
    >

      {/* ── 3-D rotating ring of cards ── */}
      <div className="orbit-ring-wrapper">

        {/* Decorative elliptical track line */}
        <div className="orbit-ellipse-track" />

        {sorted.map(({ skill, x, y, z, scale, opacity, tiltDeg }) => {
          const isActive = active?.name === skill.name;
          return (
            <div
              key={skill.name}
              className={`orbit-card${isActive ? ' orbit-card--active' : ''}`}
              style={{
                '--skill-color': skill.color,
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale}) rotateY(${tiltDeg}deg)`,
                zIndex: Math.round(z + 500),
                opacity,
              }}
              onClick={() => setActive(skill)}
              onMouseEnter={() => { pausedRef.current = true; setActive(skill); }}
              onMouseLeave={() => { pausedRef.current = false; }}
              title={skill.name}
              role="button"
              tabIndex={0}
              aria-label={skill.name}
            >
              <span className="orbit-card__icon" style={{ color: skill.color }}>
                {resolveIcon(skill.icon)}
              </span>
              <span className="orbit-card__label">{skill.name}</span>
              {/* Shimmer on active */}
              {isActive && <span className="orbit-card__ring" />}
            </div>
          );
        })}
      </div>

      {/* ── Centre info panel ── */}
      {active && (
        <div className="orbit-center-panel">
          <div
            className="orbit-center-icon-wrap"
            style={{
              color: active.color,
              filter: `drop-shadow(0 0 22px ${active.color}99)`,
            }}
          >
            {resolveIcon(active.icon)}
          </div>
          <h3 className="orbit-center-name" style={{ color: active.color }}>
            {active.name}
          </h3>
          <p className="orbit-center-hint">hover to pause · click to focus</p>
        </div>
      )}

      {/* ── Dot-label pill row beneath the orbit ── */}
      <div className="orbit-label-row" role="list" aria-label="All skills">
        {ALL_ORBIT_SKILLS.map(s => (
          <button
            key={s.name}
            className={`orbit-dot-label${active?.name === s.name ? ' active' : ''}`}
            style={{ '--c': s.color }}
            onClick={() => setActive(s)}
            aria-label={s.name}
            role="listitem"
          >
            <span className="odl-dot" />
            <span className="odl-text">{s.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SkillOrbitCarousel;
