import React from 'react';
import { motion } from 'framer-motion';
import GlowCard from '../ui/spotlight-card';
import ContactForm from './ContactForm';
import SectionTitle from '../common/SectionTitle';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <SectionTitle
        id="contact-heading"
        title="Get In Touch"
        subtitle="If you have any questions regarding my services, internships, or opportunities, feel free to reach out."
      />

      <div className="contact-split-grid">
        {/* Left Column: Contact Information & Socials */}
        <motion.div
          className="contact-info-column"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-intro-block">
            <h3 className="contact-intro-title">Let's build something together!</h3>
            <p className="contact-intro-desc">
              I'm available for internships, freelance projects, and full-time software engineering opportunities. Feel free to contact me.
            </p>
          </div>

          <div className="contact-cards-stack">
            {/* Email Card */}
            <GlowCard glowColor="cyan">
              <div className="contact-quick-card">
                <div className="contact-icon-box cyan-box">
                  <FaEnvelope />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">Email</span>
                  <a href="mailto:sundarasamy2005@gmail.com" className="contact-card-val">
                    sundarasamy2005@gmail.com
                  </a>
                </div>
              </div>
            </GlowCard>

            {/* Phone Card */}
            <GlowCard glowColor="blue">
              <div className="contact-quick-card">
                <div className="contact-icon-box blue-box">
                  <FaPhoneAlt />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">Phone</span>
                  <a href="tel:+919876543210" className="contact-card-val">
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </GlowCard>

            {/* Location Card */}
            <GlowCard glowColor="purple">
              <div className="contact-quick-card">
                <div className="contact-icon-box purple-box">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">Location</span>
                  <span className="contact-card-val">
                    Pollachi, Coimbatore, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </GlowCard>
          </div>

          {/* Social Profiles Bar */}
          <div className="contact-socials-wrapper">
            <span className="socials-label">Connect with me:</span>
            <div className="contact-social-icons">
              <a
                href="https://github.com/sundarasamy2005-bit"
                target="_blank"
                rel="noreferrer"
                className="contact-social-btn"
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noreferrer"
                className="contact-social-btn"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:sundarasamy2005@gmail.com"
                className="contact-social-btn"
                aria-label="Send Email"
              >
                <FaEnvelope />
              </a>
              <a
                href="https://leetcode.com/u/yourusername"
                target="_blank"
                rel="noreferrer"
                className="contact-social-btn"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode />
              </a>
              <a
                href="https://hackerrank.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="contact-social-btn"
                aria-label="HackerRank Profile"
              >
                <SiHackerrank />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          className="contact-form-column"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Contact);
