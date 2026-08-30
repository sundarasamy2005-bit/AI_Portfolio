import './Navbar.css';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const Navbar = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav id="mainNav" className="folio-navbar">
      {/* Brand Logo */}
      <div className="folio-nav-logo" onClick={() => scrollTo('home')}>
        Portfolio 
      </div>

      {/* Center / Right Links */}
      <div className="folio-nav-right">
        <div className="folio-nav-links">
          <button className="folio-nav-item" onClick={() => scrollTo('home')}>Home</button>
          <button className="folio-nav-item" onClick={() => scrollTo('about')}>About</button>
          <button className="folio-nav-item" onClick={() => scrollTo('skills')}>Skills</button>
          <button className="folio-nav-item" onClick={() => scrollTo('projects')}>Projects</button>
          <button className="folio-nav-item" onClick={() => scrollTo('internships')}>Internships</button>
          <button className="folio-nav-item" onClick={() => scrollTo('achievements')}>Achievements</button>
        </div>

        {/* CTA Orange Pill Button */}
        <button className="folio-nav-cta" onClick={() => scrollTo('contact')}>
          Get in touch <FaArrowRight className="folio-nav-cta-icon" />
        </button>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);
