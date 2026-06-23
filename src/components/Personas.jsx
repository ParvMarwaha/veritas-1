import React from 'react';
import { motion } from 'framer-motion';

export default function Personas() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
  };

  const personas = [
    { num: '01', title: 'Founders & Promoters', desc: 'Design ownership structures that attract and retain top talent while preserving founder control.' },
    { num: '02', title: 'CFOs & Finance Leaders', desc: 'Navigate complex valuation, compliance, and reporting across Ind AS, IAS, and US GAAP.' },
    { num: '03', title: 'CHROs & People Leaders', desc: 'Build compensation programs that attract, motivate, and retain your most valuable asset — your people.' },
    { num: '04', title: 'Investors & Board Members', desc: 'Gain clarity on equity dilution, fair value assessments, and compensation structures.' }
  ];

  return (
    <section className="personas section" id="personas">
      <div className="container">
        <motion.div 
          className="personas__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.span className="eyebrow" variants={itemVariants}>Who We Serve</motion.span>
          <motion.h2 className="h1" variants={itemVariants}>
            Built for decision-makers who shape <span className="serif-italic">compensation strategy</span>
          </motion.h2>
        </motion.div>

        <motion.div 
          className="personas__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {personas.map((p, i) => (
            <motion.div className="persona-card" key={i} variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
              <div className="persona-card__number">{p.num}</div>
              <h3 className="persona-card__title">{p.title}</h3>
              <p className="persona-card__desc">{p.desc}</p>
              <span className="persona-card__link">Explore</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
