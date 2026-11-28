import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 9500;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="folio-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="preloader-ambient-glow" aria-hidden="true" />

          {/* Chasing Squares Loader */}
          <div className="preloader-chase-stage" aria-hidden="true">
            <span className="chase-square chase-square--1" />
            <span className="chase-square chase-square--2" />
            <span className="chase-square chase-square--3" />
          </div>

          <motion.div
            className="preloader-monogram"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            R<span className="preloader-dot">.</span>S
          </motion.div>

          {/* Progress Bar & Counter */}
          <div className="preloader-progress-wrap">
            <div className="preloader-bar-track">
              <div
                className="preloader-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="preloader-meta">
              <span className="preloader-label">LOADING EXPERIENCE</span>
              <span className="preloader-pct">{String(progress).padStart(3, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
