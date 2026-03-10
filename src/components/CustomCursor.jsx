import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const el = e.target;
      if (
        el.tagName.toLowerCase() === 'button' ||
        el.tagName.toLowerCase() === 'a' ||
        el.closest('button') ||
        el.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp   = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup',   handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup',   handleMouseUp);
    };
  }, []);

  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => { document.body.style.cursor = 'auto'; };
  }, []);

  return (
    <>
      {/* ── Outer ring — spring-lagged ── */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 40,
          y: mousePosition.y - 40,
          scale: isClicking ? 0.85 : isHovering ? 1.5 : 1,
          opacity: isHovering ? 1 : 0.65,
          borderColor: isHovering ? '#D4A757' : 'rgba(192,192,192,0.85)',
        }}
        transition={{
          x: { type: 'spring', stiffness: 180, damping: 22, mass: 0.5 },
          y: { type: 'spring', stiffness: 180, damping: 22, mass: 0.5 },
          scale: { type: 'spring', stiffness: 260, damping: 18 },
          opacity: { duration: 0.25 },
          borderColor: { duration: 0.25 },
        }}
        style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          border: '2px solid rgba(192,192,192,0.85)',
          background: 'transparent',
        }}
      />

      {/* ── Inner dot — instant tracking, gold fill ── */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isClicking ? 0.5 : isHovering ? 2.2 : 1,
          backgroundColor: isHovering ? '#D4A757' : '#C0C0C0',
        }}
        transition={{
          x: { type: 'tween', duration: 0 },
          y: { type: 'tween', duration: 0 },
          scale: { type: 'spring', stiffness: 400, damping: 22 },
          backgroundColor: { duration: 0.2 },
        }}
        style={{
          width: 16,
          height: 16,
          borderRadius: '50%',
          backgroundColor: '#C0C0C0',
        }}
      />

      {/* ── Hover ghost ring ── */}
      {isHovering && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[9997]"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{
            x: mousePosition.x - 60,
            y: mousePosition.y - 60,
            scale: 1,
            opacity: 0.2,
          }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{
            x: { type: 'spring', stiffness: 140, damping: 20, mass: 0.6 },
            y: { type: 'spring', stiffness: 140, damping: 20, mass: 0.6 },
            scale: { type: 'spring', stiffness: 260, damping: 20 },
          }}
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            border: '1.5px solid #D4A757',
            background: 'transparent',
          }}
        />
      )}
    </>
  );
}
