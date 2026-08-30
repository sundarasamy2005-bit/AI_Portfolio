import React, { useState, useRef, useCallback } from 'react';

const GLOW_COLORS = {
  blue: {
    spotlight: 'rgba(59, 130, 246, 0.25)',
    border: 'rgba(59, 130, 246, 0.5)',
    shadow: 'rgba(59, 130, 246, 0.2)'
  },
  cyan: {
    spotlight: 'rgba(56, 189, 248, 0.25)',
    border: 'rgba(56, 189, 248, 0.5)',
    shadow: 'rgba(56, 189, 248, 0.2)'
  },
  purple: {
    spotlight: 'rgba(168, 85, 247, 0.25)',
    border: 'rgba(168, 85, 247, 0.5)',
    shadow: 'rgba(168, 85, 247, 0.2)'
  },
  green: {
    spotlight: 'rgba(34, 197, 94, 0.25)',
    border: 'rgba(34, 197, 94, 0.5)',
    shadow: 'rgba(34, 197, 94, 0.2)'
  },
  orange: {
    spotlight: 'rgba(249, 115, 22, 0.25)',
    border: 'rgba(249, 115, 22, 0.5)',
    shadow: 'rgba(249, 115, 22, 0.2)'
  },
  gold: {
    spotlight: 'rgba(234, 179, 8, 0.25)',
    border: 'rgba(234, 179, 8, 0.5)',
    shadow: 'rgba(234, 179, 8, 0.2)'
  }
};

export const GlowCard = ({
  children,
  className = '',
  glowColor = 'blue',
  onClick,
  tabIndex = 0,
  role,
  'aria-label': ariaLabel
}) => {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  const themeGlow = GLOW_COLORS[glowColor] || GLOW_COLORS.blue;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={onClick}
      tabIndex={tabIndex}
      role={role}
      aria-label={ariaLabel}
      className={`glow-card-container relative overflow-hidden rounded-2xl bg-[#0d1224]/60 backdrop-blur-md border border-white/10 p-1 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer ${className}`}
      style={{
        boxShadow: isFocused ? `0 12px 30px ${themeGlow.shadow}` : undefined,
      }}
    >
      {/* Mouse Tracking Spotlight Glow Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${themeGlow.spotlight}, transparent 80%)`,
          border: `1px solid ${themeGlow.border}`,
        }}
      />

      {/* Inner Card Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
