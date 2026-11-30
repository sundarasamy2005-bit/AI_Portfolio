import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const NAV_LINKS = [
  { label: 'HOME', id: 'hero' },
  { label: 'ABOUT', id: 'about' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'EDUCATION', id: 'education' },
  { label: 'SKILLS', id: 'skills' },
  { label: 'CONTACT', id: 'contact' },
];

const SOCIAL_LINKS = [
  { label: 'GITHUB', href: 'https://github.com/sundarasamy2005-bit' },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/sundarasamy-r-8169202a4/' },
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/x_sundhar_/?hl=en' },
  { label: 'HACKERRANK', href: 'https://www.hackerrank.com/profile/sundarasamy18' },
];

const Footer = () => {
  const scrollTo = (id) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="site-footer" aria-label="Site footer">
        <motion.div
          className="footer-inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* 4-Column Monospace Grid */}
          <div className="footer-grid">
            {/* Col 1: Identity */}
            <div className="footer-col footer-col--brand">
              <span className="footer-brand-name">SUNDARASAMY R</span>
              <p className="footer-brand-role">
                FULL-STACK &amp; AI DEVELOPER &bull; TAMIL NADU, INDIA
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div className="footer-col">
              <span className="footer-col-heading">NAVIGATION</span>
              <ul className="footer-col-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="footer-mono-link"
                      onClick={() => scrollTo(item.id)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Connect */}
            <div className="footer-col">
              <span className="footer-col-heading">CONNECT</span>
              <ul className="footer-col-list">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="footer-mono-link"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div className="footer-col">
              <span className="footer-col-heading">CONTACT</span>
              <ul className="footer-col-list">
                <li>
                  <a
                    href="mailto:sundarasamy2005@gmail.com"
                    className="footer-mono-link"
                  >
                    SUNDARASAMY2005@GMAIL.COM
                  </a>
                </li>
                <li>
                  <a href="tel:+916380754818" className="footer-mono-link">
                    +91 6380754818
                  </a>
                </li>
                <li className="footer-status-item">
                  <span className="footer-status-dot" aria-hidden="true" />
                  <span>AVAILABLE FOR WORK</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Meta Bar */}
          <div className="footer-meta-bar">
            <span className="footer-meta-copy">&copy; 2026 SUNDARASAMY R</span>
            <button
              type="button"
              className="footer-meta-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              BACK TO TOP &uarr;
            </button>
          </div>
        </motion.div>

        {/* Giant Animated Dot-Matrix Wordmark */}
        <motion.div
          className="footer-wordmark-wrap"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="footer-dot-wordmark" data-text="SUNDARASAMY R">
            SUNDARASAMY R
          </div>
        </motion.div>
      </footer>

      <div
        className="back-to-top"
        id="backToTopBtn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        role="button"
        tabIndex={0}
        aria-label="Back to top"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      >
        &uarr;
      </div>
    </>
  );
};

export default Footer;
