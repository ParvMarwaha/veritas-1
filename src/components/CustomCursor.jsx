import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring config for the trailing circle outline
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
      cursorX.set(e.clientX / zoom);
      cursorY.set(e.clientY / zoom);

      if (
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.closest('.clickable') ||
        e.target.closest('.persona-card') ||
        e.target.closest('.solution-card') ||
        e.target.closest('.why__item') ||
        e.target.closest('.insight-card') ||
        e.target.closest('.cases__carousel')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [cursorX, cursorY]);

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      <motion.div
        className="cursor-outline"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? "rgba(208, 39, 23, 0.05)" : "transparent",
          borderColor: isHovering ? "rgba(208, 39, 23, 0.5)" : "rgba(208, 39, 23, 1)",
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
