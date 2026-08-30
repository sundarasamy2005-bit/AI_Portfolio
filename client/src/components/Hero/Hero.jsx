import './Hero.css';
import React from 'react';
import { motion } from 'framer-motion';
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
    subtitle: 'Tailwind CSS, Framer Motion & Responsive Layouts',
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
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'R_Sundarasamy_Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="folio-hero-section">
      <div className="folio-hero-wrapper">
        {/* Top Content Split (Left & Right) */}
        <div className="folio-hero-top">
          {/* Left Column: Big Headline with Your Real Name and Title */}
          <motion.div
            className="folio-hero-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="folio-hero-subtag">Hello, I'm</span>
            <h1 className="folio-hero-title">
              R.Sundarasamy
              <br />
              <span className="folio-hero-title-highlight">Full Stack Developer</span>
            </h1>
            <div className="folio-hero-pills">
              <span className="folio-badge">MERN Stack</span>
              <span className="folio-badge">React & Node.js</span>
              <span className="folio-badge">AI Enthusiast</span>
            </div>
          </motion.div>

          {/* Right Column: Statement & Bio Text */}
          <motion.div
            className="folio-hero-right"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="folio-hero-quote">
              Great engineering should feel effortless.
            </h2>
            <p className="folio-hero-desc">
              I build responsive, scalable, and user-focused web applications using React, Node.js, Firebase, MongoDB, and modern AI technologies.
            </p>

            {/* Action Buttons */}
            <div className="folio-hero-actions">
              <button className="folio-btn-cta" onClick={scrollToProjects}>
                View Projects <FaArrowRight className="folio-btn-icon" />
              </button>
              <button className="folio-btn-ghost" onClick={downloadResume}>
                <FaFileDownload style={{ marginRight: '6px' }} /> Download Resume
              </button>
            </div>

            {/* Social Links */}
            <div className="folio-hero-socials">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="folio-social-link" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="folio-social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:your@email.com" className="folio-social-link" aria-label="Email">
                <FaEnvelope />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="folio-social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: Numbered Pillar Columns (#01 - #04) */}
        <motion.div
          className="folio-hero-bottom"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="folio-features-grid">
            {heroFeatures.map((item, index) => (
              <div key={index} className="folio-feature-item">
                <span className="folio-feature-num">{item.number}</span>
                <h3 className="folio-feature-title">{item.title}</h3>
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
