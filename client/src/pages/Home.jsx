import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import Achievements from '../components/Achievements/Achievements';
import Contact from '../components/Contact/Contact';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/common/ScrollToTop';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Home = () => {
  const canvasRef = useRef(null);
  const location = useLocation();
  useScrollAnimation(canvasRef);

  useEffect(() => {
    const targetId = location.state?.scrollTo || (location.hash ? location.hash.slice(1) : null);
    if (targetId) {
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.state, location.hash]);

  return (
    <div className="portfolio-app-root">
      {/* Scroll-driven frame animation as the primary website background */}
      <canvas ref={canvasRef} className="bg-scroll-canvas" />
      <div className="bg-scroll-vignette" />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home;
