import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Personas from './components/Personas';
import Problem from './components/Problem';
import { Trust, Solutions, Why, Cases, Insights, Process, Testimonials, CTA, Footer } from './components/Rest';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <CustomCursor />
      <motion.div 
        className="scroll-progress" 
        style={{ scaleX }} 
      />
      
      {/* We wrap main content in an id="main-content" div for the sticky footer effect later */}
      <div id="main-content">
        <Navbar />
        <Hero />
        <Personas />
        <Problem />
        <Trust />
        <Solutions />
        <Why />
        <Process />
        <Cases />
        <Insights />
        <Testimonials />
        <CTA />
      </div>
      <Footer />
    </>
  );
}
