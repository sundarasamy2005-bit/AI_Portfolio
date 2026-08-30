import React, { useRef } from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import Internships from '../components/Internships/Internships';
import Achievements from '../components/Achievements/Achievements';
import Contact from '../components/Contact/Contact';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/common/ScrollToTop';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Home = () => {
  const canvasRef = useRef(null);
  useScrollAnimation(canvasRef);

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
        <Internships />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home;
