/**
 * LiquidLogo — Animated liquid-metal portfolio branding.
 * Pure CSS/SVG approach (no WebGL) for maximum compatibility.
 * Respects prefers-reduced-motion.
 * MIT license approach inspired by paper-design/liquid-logo concept.
 */
import React from 'react';
import './LiquidLogo.css';

const LiquidLogo = ({ onClick, className = '' }) => {
  return (
    <div
      className={`liquid-logo ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label="R.S — Home"
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick?.(); }}
    >
      {/* SVG gradient definitions */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="logoGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#ff5722" />
          </linearGradient>
          <linearGradient id="logoGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff5722" />
            <stop offset="60%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <filter id="logoGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <span className="liquid-logo-text">
        <span className="liquid-logo-initials">R.S</span>
        <span className="liquid-logo-separator" aria-hidden="true"></span>
        <span className="liquid-logo-full">PORTFOLIO</span>
      </span>
    </div>
  );
};

export default LiquidLogo;
