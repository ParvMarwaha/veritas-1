import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroField } from './HeroField';

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const wordsToRotate = ["growth", "scale", "legacy", "impact"];

  useEffect(() => {
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setCurrentWordIndex(prev => (prev + 1) % wordsToRotate.length);
      }, 3500);
      return () => clearInterval(interval);
    }, 2000);
    return () => clearTimeout(timeout);
  }, []);



  const headlineContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08, // Very fast snappy stagger
        delayChildren: 0.1
      }
    }
  };

  const maskRevealWordVariants = {
    hidden: { y: "120%", opacity: 0 },
    visible: { 
      y: "0%", 
      opacity: 1, 
      transition: { 
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] // Signature QClay ultra-snappy ease
      } 
    }
  };

  const contentContainerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.1, 
        delayChildren: 0.8 
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.76, 0, 0.24, 1] 
      } 
    }
  };

  const headlineWords = [
    { text: "Ownership ", italic: false },
    { text: "structures ", italic: false },
    { text: "designed ", italic: false },
    { text: "for ", italic: false }
  ];

  return (
    <section className="hero" id="hero">
      
      {/* Playful Cursor-Reactive Background */}
      <HeroField />

      <div className="hero__content">
        
        {/* Breathing Wrapper for the Headline */}
        <motion.div 
          animate={{ opacity: [1, 0.98, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <motion.h1 
            className="hero__title display" 
            variants={headlineContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {headlineWords.map((word, index) => (
              <span key={index} style={{ clipPath: "inset(-20% 0 -20% 0)", display: "inline-block" }}>
                <motion.span 
                  variants={maskRevealWordVariants}
                  className={word.italic ? "serif-italic" : ""}
                  style={{ display: "inline-block", whiteSpace: "pre-wrap" }}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
            {/* The Rotating Word (Slot Machine Mask Reveal) */}
            <span style={{ display: "inline-grid", gridTemplateColumns: "1fr", clipPath: "inset(-20% -50% -20% -10%)", textAlign: "left" }}>
              
              {/* Invisible ghost elements for ALL words to definitively lock the maximum grid width */}
              {wordsToRotate.map((w) => (
                <span key={`ghost-${w}`} className="serif-italic" style={{ visibility: "hidden", gridArea: "1 / 1", pointerEvents: "none" }}>
                  {w}
                </span>
              ))}

              <AnimatePresence>
                {currentWordIndex === 0 ? (
                  <motion.span
                    key="initial-word"
                    className="serif-italic"
                    variants={maskRevealWordVariants}
                    exit={{ y: "-120%", opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    style={{ gridArea: "1 / 1", transformOrigin: "0% 50%" }}
                  >
                    {wordsToRotate[0]}
                  </motion.span>
                ) : (
                  <motion.span
                    key={currentWordIndex}
                    className="serif-italic"
                    initial={{ y: "120%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-120%", opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    style={{ gridArea: "1 / 1", transformOrigin: "0% 50%" }}
                  >
                    {wordsToRotate[currentWordIndex]}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </motion.h1>
        </motion.div>

        {/* The rest of the content fades in AFTER the headline */}
        <motion.div 
          variants={contentContainerVariants}
          initial="hidden"
          animate="visible"
        >

          <motion.p className="hero__subtitle" variants={itemVariants}>
            We help organizations design, implement, and manage employee ownership and compensation programs that align business goals with long-term value creation.
          </motion.p>

          <motion.div className="hero__actions" variants={itemVariants}>
            <a href="#contact" className="btn btn--primary">
              <span>Schedule Consultation</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn__icon"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#solutions" className="btn btn--outline">
              <span>Explore Solutions</span>
            </a>
          </motion.div>

          <motion.div className="hero__trust" variants={itemVariants}>
            <span className="hero__trust-label">Trusted by 500+ organizations</span>
            <div className="hero__trust-logos">
              <span>FinServe</span>
              <span>NexGen</span>
              <span>Pinnacle</span>
              <span>Meridian</span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
