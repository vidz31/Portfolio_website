import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);

    const handleMouseOver = (e) => {
      const target = e.target;
      
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.classList.contains('clickable') ||
        target.getAttribute('data-hover-text') !== null;

      if (isClickable) {
        setHovered(true);
        const customText = target.getAttribute('data-hover-text') || 
                           target.closest('[data-hover-text]')?.getAttribute('data-hover-text') || '';
        setCursorText(customText);
      } else {
        setHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', () => setIsVisible(true));

    document.body.classList.add('custom-cursor-active');

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-indigo-500/50 pointer-events-none z-[9999] hidden lg:block -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: hovered ? 1.7 : 1,
          backgroundColor: hovered ? 'rgba(99, 102, 241, 0.08)' : 'rgba(99, 102, 241, 0)',
        }}
      />
      {/* Inner Custom Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-indigo-500 pointer-events-none z-[9999] flex items-center justify-center hidden lg:flex -translate-x-1/2 -translate-y-1/2 text-[7px] font-mono font-black text-white uppercase tracking-wider overflow-hidden"
        style={{
          x: cursorX,
          y: cursorY,
          width: hovered && cursorText ? '42px' : '6px',
          height: hovered && cursorText ? '42px' : '6px',
          backgroundColor: hovered ? '#a855f7' : '#6366f1',
        }}
      >
        {hovered && cursorText && (
          <span className="text-[6px] text-center font-extrabold select-none pointer-events-none text-white leading-none">
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
};

export default CustomCursor;
