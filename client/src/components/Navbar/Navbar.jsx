import './Navbar.css';
import React, { useState, useEffect, useCallback } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import LiquidLogo from '../ui/LiquidLogo';

const NAV_LINKS = [
  { id: 'home',         label: 'HOME' },
  { id: 'about',        label: 'ABOUT' },
  { id: 'skills',       label: 'SKILLS' },
  { id: 'projects',     label: 'PROJECTS' },
  { id: 'achievements', label: 'ACHIEVEMENTS' },
];

const Navbar = () => {
  const [isOpen, setIsOpen]           = useState(false);
  const [activeSection, setActive]    = useState('home');
  const [scrollProgress, setProgress] = useState(0);
  const [scrolled, setScrolled]       = useState(false);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNavClick = useCallback((id) => {
    setIsOpen(false);
    scrollTo(id);
  }, [scrollTo]);

  /* Scroll-spy + scroll progress */
  useEffect(() => {
    const handleScroll = () => {
      const doc   = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
      setScrolled(window.scrollY > 60);

      // Find which section is in view (top 40% of viewport)
      const threshold = window.innerHeight * 0.4;
      let current = 'home';
      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) current = id;
        }
      });
      setActive(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Keyboard close + body scroll lock */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false); };
    if (isOpen) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page scroll progress"
      />

      <nav
        id="mainNav"
        className={`folio-navbar${scrolled ? ' folio-navbar--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Brand Logo */}
        <LiquidLogo onClick={() => handleNavClick('home')} />

        <div className="folio-nav-right">
          {/* Desktop nav links */}
          <div className="folio-nav-links" role="menubar">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                className={`folio-nav-item${activeSection === link.id ? ' folio-nav-item--active' : ''}`}
                onClick={() => scrollTo(link.id)}
                aria-label={`Navigate to ${link.label} section`}
                aria-current={activeSection === link.id ? 'location' : undefined}
                role="menuitem"
              >
                <span className="nav-roll-box">
                  <span className="nav-roll-top">{link.label}</span>
                  <span className="nav-roll-bottom" aria-hidden="true">{link.label}</span>
                </span>
                {activeSection === link.id && (
                  <span className="nav-active-dot" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            className="folio-nav-cta folio-desktop-cta"
            onClick={() => scrollTo('contact')}
            aria-label="Navigate to contact section"
          >
            GET IN TOUCH <FaArrowRight className="folio-nav-cta-icon" />
          </button>

          {/* Hamburger (mobile only) */}
          <button
            className={`folio-hamburger${isOpen ? ' open' : ''}`}
            onClick={() => setIsOpen((p) => !p)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-nav-menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>

        {/* Mobile backdrop */}
        <div
          className={`folio-mobile-overlay${isOpen ? ' open' : ''}`}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />

        {/* Mobile slide-down menu */}
        <div
          id="mobile-nav-menu"
          className={`folio-mobile-menu${isOpen ? ' open' : ''}`}
          aria-hidden={!isOpen}
          role="menu"
        >
          <div className="folio-mobile-links">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                className={`folio-mobile-nav-item${activeSection === link.id ? ' active' : ''}`}
                onClick={() => handleNavClick(link.id)}
                aria-label={`Navigate to ${link.label} section`}
                role="menuitem"
              >
                {link.label}
              </button>
            ))}
          </div>
          <button
            className="folio-nav-cta folio-mobile-cta"
            onClick={() => handleNavClick('contact')}
            aria-label="Navigate to contact section"
          >
            GET IN TOUCH <FaArrowRight className="folio-nav-cta-icon" />
          </button>
        </div>
      </nav>
    </>
  );
};

export default React.memo(Navbar);
