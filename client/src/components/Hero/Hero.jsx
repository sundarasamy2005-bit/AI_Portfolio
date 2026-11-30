import './Hero.css';
import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaArrowRight, FaFileDownload, FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';

const heroFeatures = [
  {
    number: '#01',
    title: 'Full Stack Development',
    subtitle: 'MERN Stack, React.js, Node.js & Express',
  },
  {
    number: '#02',
    title: 'Modern UI/UX Design',
    subtitle: 'CSS Modules, Framer Motion & Responsive Layouts',
  },
  {
    number: '#03',
    title: 'Cloud & Databases',
    subtitle: 'MongoDB Atlas, Firebase & RESTful APIs',
  },
  {
    number: '#04',
    title: 'AI & Problem Solving',
    subtitle: 'Python, Generative AI & Intelligent Web Features',
  },
];

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const leftRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const leftRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const rightRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rightRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'R_Sundarasamy_Resume.pdf';
    link.click();
  };

  return (
    <section
      id="home"
      className="folio-hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient 3D Glowing Orbs */}
      <div className="hero-3d-aura hero-3d-aura--cyan" aria-hidden="true" />
      <div className="hero-3d-aura hero-3d-aura--coral" aria-hidden="true" />

      <div className="folio-hero-wrapper">
        {/* Top Content Split (Left & Right) */}
        <div className="folio-hero-top">
          {/* Left Column: 3D Mouse-Tracked Headline */}
          <motion.div
            className="folio-hero-left"
            initial={{ opacity: 0, y: 30, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{
              rotateX: leftRotateX,
              rotateY: leftRotateY,
              transformPerspective: 1200,
              transformStyle: 'preserve-3d',
            }}
          >
            <span className="folio-hero-subtag">Hello, I'm</span>
            <h2 className="folio-hero-title">
              R.Sundarasamy
              <br />
              <span className="folio-hero-title-highlight">Full Stack Developer</span>
            </h2>
            <div className="folio-hero-pills">
              <span className="folio-badge" style={{ '--badge-i': 0 }}>MERN Stack</span>
              <span className="folio-badge" style={{ '--badge-i': 1 }}>React &amp; Node.js</span>
              <span className="folio-badge" style={{ '--badge-i': 2 }}>AI Enthusiast</span>
            </div>
          </motion.div>

          {/* Right Column: 3D Mouse-Tracked Statement & Actions */}
          <motion.div
            className="folio-hero-right"
            initial={{ opacity: 0, y: 30, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              rotateX: rightRotateX,
              rotateY: rightRotateY,
              transformPerspective: 1200,
              transformStyle: 'preserve-3d',
            }}
          >
            <h3 className="folio-hero-quote">
              Great Engineering Should Feel Effortless.
            </h3>
            <p className="folio-hero-desc">
              I craft responsive, Full-Stack Web Applications with MERN Stack, Firebase, Framer Motion, and AI integrations — focused on clean architecture and premium user experiences.
            </p>

            {/* Action Buttons */}
            <div className="folio-hero-actions">
              <button className="folio-btn-cta" onClick={scrollToProjects}>
                <span className="folio-btn-glow-sweep" aria-hidden="true" />
                VIEW PROJECTS<FaArrowRight className="folio-btn-icon" />
              </button>
              <button className="folio-btn-ghost" onClick={downloadResume}>
                <FaFileDownload style={{ marginRight: '6px' }} /> DOWNLOAD RESUME
              </button>
            </div>

            {/* Social Links */}
            <div className="folio-hero-socials">
              <a href="https://github.com/sundarasamy2005-bit" target="_blank" rel="noreferrer" className="folio-social-link" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/sundarasamy-r-8169202a4/" target="_blank" rel="noreferrer" className="folio-social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:sundarasamy2005@gmail.com" className="folio-social-link" aria-label="Email">
                <FaEnvelope />
              </a>
              <a href="https://www.instagram.com/x_sundhar_/?hl=en" target="_blank" rel="noreferrer" className="folio-social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: 3D Numbered Pillar Columns (#01 - #04) */}
        <motion.div
          className="folio-hero-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="folio-features-grid">
            {heroFeatures.map((item, index) => (
              <div key={index} className="folio-feature-item">
                <span className="folio-feature-num">{item.number}</span>
                <h4 className="folio-feature-title">{item.title}</h4>
                <p className="folio-feature-sub">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Hero);
