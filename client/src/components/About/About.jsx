import './About.css';
import React, { useEffect, useState, useRef } from 'react';
import { aboutData } from './AboutData';

/* Animated counter stat card */
const StatCard = ({ label, value, suffix }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 1500;
          const step = Math.ceil(value / (duration / 30));
          const timer = setInterval(() => {
            start += step;
            if (start >= value) {
              start = value;
              clearInterval(timer);
            }
            setCount(start);
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="about-stat-card" ref={cardRef}>
      <span className="about-stat-value">{count}{suffix}</span>
      <span className="about-stat-label">{label}</span>
    </div>
  );
};

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = aboutData.resumePath;
    link.download = 'R_Sundarasamy_Resume.pdf';
    link.click();
  };

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      {/* Section Header */}
      <div className={`about-header ${isVisible ? 'about-animate' : ''}`}>
        <h2 className="section-title">ABOUT ME</h2>
      </div>

      <div className={`about-container ${isVisible ? 'about-animate' : ''}`}>
        {/* Left: Profile Image */}
        <div className="about-image-col">
          <div className="about-image-wrapper">
            <div className="about-image-border"></div>
            <img
              className="about-profile-img"
              src={aboutData.profileImage}
              alt={aboutData.name}
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="about-content-col">
          {/* Biography */}
          <div className="about-block">
            <h4 className="about-block-heading">
              <i className="fas fa-book-open"></i> BIOGRAPHY
            </h4>
            {aboutData.bio.map((para, i) => (
              <p key={i} className="about-text">{para}</p>
            ))}
          </div>

          {/* Career Objective */}
          <div className="about-block">
            <h4 className="about-block-heading">
              <i className="fas fa-bullseye"></i> CAREER OBJECTIVE
            </h4>
            <p className="about-text">{aboutData.careerObjective}</p>
          </div>

          {/* Resume Button */}
          <button className="about-resume-btn" onClick={downloadResume} aria-label="Download Resume PDF">
            <i className="fas fa-file-download"></i> DOWNLOAD RESUME
          </button>
        </div>
      </div>

      {/* Stats Row — animated counters */}
      <div
        className={`about-stats-row ${isVisible ? 'about-animate' : ''}`}
        role="list"
        aria-label="Key statistics"
      >
        {aboutData.stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            suffix={stat.suffix}
          />
        ))}
      </div>
    </section>
  );
};

export default About;
