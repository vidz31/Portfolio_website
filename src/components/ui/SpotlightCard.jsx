import React, { useRef, useState } from 'react';

export const SpotlightCard = ({ 
  children, 
  className = '',
  glowColor = 'rgba(99, 102, 241, 0.09)' // default soft indigo glow
}) => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-white/5 bg-[#03040c]/40 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/20 ${className}`}
    >
      {/* Spotlight glow layer */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition duration-300"
        style={{
          background: `radial-gradient(350px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 50%)`,
          opacity,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};

export default SpotlightCard;
