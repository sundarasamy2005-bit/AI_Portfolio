import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ContactForm from './ContactForm';
import SectionTitle from '../common/SectionTitle';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPaperPlane,
} from 'react-icons/fa';
import { SiHackerrank } from 'react-icons/si';
import './Contact.css';

const INNER_CONTACTS = [
  {
    id: 'email',
    label: 'Email',
    value: 'sundarasamy2005@gmail.com',
    href: 'mailto:sundarasamy2005@gmail.com',
    icon: FaEnvelope,
    accent: 'cyan',
    angle: 0,
  },
  {
    id: 'contact',
    label: 'Contact',
    value: '+91 6380754818',
    href: 'tel:+916380754818',
    icon: FaPhoneAlt,
    accent: 'blue',
    angle: 120,
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Ganapathipalayam,Anamalai,Pollachi',
    href: 'https://maps.app.goo.gl/NTixrFHBQ5J9j8bv8?g_st=aw',
    external: true,
    icon: FaMapMarkerAlt,
    accent: 'purple',
    angle: 240,
  },
];

const OUTER_SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/sundarasamy2005-bit',
    href: 'https://github.com/sundarasamy2005-bit',
    icon: FaGithub,
    accent: 'cyan',
    angle: 0,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: 'Instagram Profile',
    href: 'https://www.instagram.com/x_sundhar_/?hl=en',
    icon: FaInstagram,
    accent: 'pink',
    angle: 90,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/sundarasamy-r-8169202a4/',
    icon: FaLinkedin,
    accent: 'blue',
    angle: 180,
  },
  {
    id: 'hackerrank',
    label: 'HackerRank',
    value: 'HackerRank Profile',
    href: 'https://www.hackerrank.com/profile/sundarasamy18',
    icon: SiHackerrank,
    accent: 'emerald',
    angle: 270,
  },
];

const Contact = () => {
  const [activeItem, setActiveItem] = useState(INNER_CONTACTS[0]);
  const [pauseInner, setPauseInner] = useState(false);
  const [pauseOuter, setPauseOuter] = useState(false);

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <SectionTitle
        id="contact-heading"
        title="GET IN TOUCH"
        subtitle="If you have any questions regarding my services, internships, or opportunities, feel free to reach out."
      />

      <div className="contact-split-grid">
        {/* Left Column: Orbital Contact Hub */}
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

          {/* Dual-Orbit Rotating Contact Hub */}
          <div className="contact-orbit-wrapper">
            <div className="contact-orbit-stage" role="region" aria-label="Interactive orbital contact links">
              {/* Central Hub Circle */}
              <div className="orbit-center-hub" aria-hidden="true">
                <span className="orbit-center-pulse" />
                <FaPaperPlane className="orbit-center-icon" />
              </div>

              {/* First Round (Inner Orbit — Clockwise): Email, Contact, Location */}
              <div
                className={`orbit-ring orbit-ring--inner${pauseInner ? ' is-paused' : ''}`}
                aria-label="Direct contact channels"
              >
                {INNER_CONTACTS.map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeItem?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      className="orbit-arm"
                      style={{ '--angle': `${item.angle}deg` }}
                    >
                      <span className="orbit-spoke" aria-hidden="true" />
                      <div className="orbit-node-anchor orbit-node-anchor--inner">
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noreferrer' : undefined}
                          className={`orbit-node orbit-node--square orbit-accent--${item.accent}${isSelected ? ' is-active' : ''}`}
                          aria-label={`${item.label}: ${item.value}`}
                          title={`${item.label}: ${item.value}`}
                          onMouseEnter={() => {
                            setPauseInner(true);
                            setActiveItem(item);
                          }}
                          onMouseLeave={() => setPauseInner(false)}
                          onFocus={() => {
                            setPauseInner(true);
                            setActiveItem(item);
                          }}
                          onBlur={() => setPauseInner(false)}
                        >
                          <Icon />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Second Round (Outer Orbit — Counter-Clockwise): GitHub, Instagram, LinkedIn, HackerRank */}
              <div
                className={`orbit-ring orbit-ring--outer${pauseOuter ? ' is-paused' : ''}`}
                aria-label="Social profiles"
              >
                {OUTER_SOCIALS.map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeItem?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      className="orbit-arm"
                      style={{ '--angle': `${item.angle}deg` }}
                    >
                      <div className="orbit-node-anchor orbit-node-anchor--outer">
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className={`orbit-node orbit-node--circle orbit-accent--${item.accent}${isSelected ? ' is-active' : ''}`}
                          aria-label={`${item.label} Profile`}
                          title={item.label}
                          onMouseEnter={() => {
                            setPauseOuter(true);
                            setActiveItem(item);
                          }}
                          onMouseLeave={() => setPauseOuter(false)}
                          onFocus={() => {
                            setPauseOuter(true);
                            setActiveItem(item);
                          }}
                          onBlur={() => setPauseOuter(false)}
                        >
                          <Icon />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Contact Readout Bar */}
            {activeItem && (
              <a
                href={activeItem.href}
                target={activeItem.external || !activeItem.href.startsWith('mailto:') && !activeItem.href.startsWith('tel:') ? '_blank' : undefined}
                rel={activeItem.external || !activeItem.href.startsWith('mailto:') && !activeItem.href.startsWith('tel:') ? 'noreferrer' : undefined}
                className="orbit-readout-card"
              >
                <span className={`orbit-readout-badge orbit-accent--${activeItem.accent}`}>
                  <activeItem.icon />
                </span>
                <div className="orbit-readout-text">
                  <span className="orbit-readout-label">{activeItem.label}</span>
                  <span className="orbit-readout-val">{activeItem.value}</span>
                </div>
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Column: Contact Form with Liquid Glass Animation */}
        <motion.div
          className="contact-form-column liquid-glass-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="liquid-blob liquid-blob--one" aria-hidden="true" />
          <div className="liquid-blob liquid-blob--two" aria-hidden="true" />
          <div className="liquid-sheen" aria-hidden="true" />
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Contact);
