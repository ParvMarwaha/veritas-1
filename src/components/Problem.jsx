import React from 'react';
import { motion } from 'framer-motion';

export default function Problem() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
  };

  const points = [
    { num: 'i', title: 'Reactive, not strategic', desc: 'Most organizations treat ESOPs and employee benefits as compliance checkboxes rather than strategic levers.' },
    { num: 'ii', title: 'Fragmented expertise', desc: 'Companies juggle multiple advisors for design, valuation, and compliance — leading to misaligned strategies.' },
    { num: 'iii', title: 'Complexity without clarity', desc: 'Evolving regulations across Ind AS, IAS, and US GAAP demand deep actuarial expertise most firms don\'t offer.' }
  ];

  return (
    <section className="problem section--lg" id="problem">
      <div className="problem__glow"></div>
      <div className="container">
        <div className="problem__layout">
          <motion.div 
            className="problem__headline"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.span className="eyebrow" variants={itemVariants}>The Challenge</motion.span>
            <motion.h2 className="h1" variants={itemVariants}>
              Equity and benefits are your most <span className="serif-italic">powerful tools</span>. Most companies underuse them.
            </motion.h2>
          </motion.div>

          <motion.div 
            className="problem__points"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {points.map((p, i) => (
              <motion.div className="problem__point" key={i} variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
                <span className="problem__point-num">{p.num}</span>
                <div>
                  <h3 className="problem__point-title">{p.title}</h3>
                  <p className="problem__point-desc">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
