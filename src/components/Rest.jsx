import React from 'react';
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.12, delayChildren: 0.1 } 
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 10, scale: 0.96 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0, 
    scale: 1, 
    transition: { 
      type: 'spring', 
      stiffness: 70, 
      damping: 20, 
      mass: 1.2 
    } 
  }
};

function ParallaxImage({ src, alt }) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax: image moves slower than the container, creating a window effect
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
      <motion.img 
        src={src} 
        alt={alt} 
        style={{ 
          y, 
          width: '100%', 
          height: '120%', /* taller to allow for parallax movement */
          objectFit: 'cover',
          position: 'absolute',
          top: '-10%'
        }} 
      />
    </div>
  );
}

function Counter({ value, suffix = '' }) {
  const ref = React.useRef(null);
  const nodeRef = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  React.useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        delay: 0.4, // Wait for the stagger fade-in to become visible
        ease: "easeOut",
        onUpdate(v) {
          nodeRef.current.textContent = Math.round(v);
        }
      });
      return controls.stop;
    }
  }, [isInView, value]);

  return (
    <div className="trust__value" ref={ref}>
      <span ref={nodeRef}>0</span>
      {suffix && <span>{suffix}</span>}
    </div>
  );
}

export function Trust() {
  return (
    <section className="trust-impact" id="trust">
      <div className="container">
        <div className="trust-impact__grid">
          
          <motion.div 
            className="trust-impact__intro"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 className="h1" variants={itemVariants}>Precision at <br/><span className="serif-italic">scale.</span></motion.h2>
            <motion.p className="trust-impact__desc" variants={itemVariants}>
              A legacy built on uncompromising accuracy across complex valuations and multi-jurisdictional compliance frameworks.
            </motion.p>
          </motion.div>

          <motion.div 
            className="trust-impact__metrics"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div className="trust-impact__item" variants={itemVariants}>
              <Counter value={15} suffix="+" />
              <div className="trust-impact__label">Years of expertise</div>
            </motion.div>
            <motion.div className="trust-impact__item" variants={itemVariants}>
              <Counter value={500} suffix="+" />
              <div className="trust-impact__label">Clients served</div>
            </motion.div>
            <motion.div className="trust-impact__item" variants={itemVariants}>
              <Counter value={2000} suffix="+" />
              <div className="trust-impact__label">Valuations delivered</div>
            </motion.div>
            <motion.div className="trust-impact__item" variants={itemVariants}>
              <Counter value={3} />
              <div className="trust-impact__label">Global frameworks (Ind AS, IAS, US GAAP)</div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export function Solutions() {
  return (
    <section className="solutions section--lg" id="solutions">
      <div className="container">
        <motion.div 
          className="solutions__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="solutions__header-left">
            <motion.span className="eyebrow" variants={itemVariants}>What We Do</motion.span>
            <motion.h2 className="h1" variants={itemVariants}>Comprehensive advisory across <span className="serif-italic">ownership</span> and compensation</motion.h2>
          </div>
          <motion.a href="#" className="btn btn--ghost" variants={itemVariants}>View all solutions →</motion.a>
        </motion.div>

        <motion.div 
          className="solutions__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* We will just render them statically with motion.div for simplicity in JSX */}
          <motion.div className="solution-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <div className="solution-card__icon">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 5L5 13l15 8 15-8L20 5z"/><path d="M5 27l15 8 15-8"/><path d="M5 20l15 8 15-8"/></svg>
            </div>
            <h3 className="solution-card__title">ESOP Design & Implementation</h3>
            <p className="solution-card__desc">End-to-end ESOP structuring — from plan architecture and trust formation to participant communication.</p>
            <span className="solution-card__link">Learn more →</span>
          </motion.div>
          <motion.div className="solution-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <div className="solution-card__icon">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="8" width="30" height="24" rx="1"/><path d="M12 20l5 5 11-11"/></svg>
            </div>
            <h3 className="solution-card__title">ESOP Valuation & Reporting</h3>
            <p className="solution-card__desc">Fair-value assessments using Black-Scholes, Monte Carlo, and lattice models — compliant across frameworks.</p>
            <span className="solution-card__link">Learn more →</span>
          </motion.div>
          <motion.div className="solution-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <div className="solution-card__icon">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="15" cy="14" r="5"/><circle cx="27" cy="14" r="5"/><path d="M5 32c0-5.5 4.5-10 10-10 2 0 3.8.6 5.4 1.5"/><path d="M22.6 23.5A10 10 0 0135 32"/></svg>
            </div>
            <h3 className="solution-card__title">Share-Based Compensation</h3>
            <p className="solution-card__desc">Strategic advisory on RSUs, SARs, Phantom Stock — designed to maximize incentive alignment.</p>
            <span className="solution-card__link">Learn more →</span>
          </motion.div>
          <motion.div className="solution-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <div className="solution-card__icon">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 6v28"/><path d="M6 20h28"/><circle cx="20" cy="20" r="14"/></svg>
            </div>
            <h3 className="solution-card__title">Employee Benefit Valuations</h3>
            <p className="solution-card__desc">Actuarial valuations of gratuity, leave encashment, provident fund, pensions, and long-service awards.</p>
            <span className="solution-card__link">Learn more →</span>
          </motion.div>
          <motion.div className="solution-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <div className="solution-card__icon">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="5" width="30" height="30" rx="1"/><path d="M5 15h30"/><path d="M15 5v30"/></svg>
            </div>
            <h3 className="solution-card__title">Asset Liability Management</h3>
            <p className="solution-card__desc">Optimize the balance between assets and liabilities to manage risk and maximize long-term stability.</p>
            <span className="solution-card__link">Learn more →</span>
          </motion.div>
          <motion.div className="solution-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <div className="solution-card__icon">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 5l-15 8v14l15 8 15-8V13L20 5z"/><path d="M20 19v16"/><path d="M5 13l15 6 15-6"/></svg>
            </div>
            <h3 className="solution-card__title">Compliance & Reporting</h3>
            <p className="solution-card__desc">Full regulatory compliance and audit-ready reporting across Ind AS, IAS, and US GAAP.</p>
            <span className="solution-card__link">Learn more →</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function Why() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const items = [
    { title: "Actuarial precision meets strategic thinking", desc: "We translate complex actuarial models into strategic recommendations that drive business outcomes. Deep technical expertise combined with a sharp understanding of what leadership teams need." },
    { title: "End-to-end: design through compliance", desc: "From initial ownership design to ongoing valuation and regulatory reporting — one trusted partner across the entire lifecycle. No handoffs, no gaps." },
    { title: "Trusted by startups to listed enterprises", desc: "Whether you're a Series A startup designing your first ESOP or a listed enterprise managing multi-jurisdictional benefit programs, we scale to meet your needs." }
  ];

  return (
    <section className="why" id="why">
      <div className="why__container">
        <motion.div 
          className="why__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.span className="eyebrow" variants={itemVariants}>Why Veritas</motion.span>
          <motion.h2 className="h1" variants={itemVariants}>The <span className="serif-italic">strategic</span> difference</motion.h2>
        </motion.div>
        <motion.div className="why__accordion" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {items.map((item, i) => (
            <motion.div 
              key={i} 
              className={`why__item ${activeIndex === i ? 'active' : ''}`}
              variants={itemVariants}
              onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              style={{ cursor: 'pointer' }}
            >
              <div className="why__item-header">
                <div className="why__item-title-wrapper">
                  <span className="why__item-num">0{i+1}</span>
                  <h3 className="why__item-title">{item.title}</h3>
                </div>
                <div className="why__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
                </div>
              </div>
              <motion.div 
                className="why__item-content"
                initial={false}
                animate={{ height: activeIndex === i ? 'auto' : 0 }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <div className="why__item-content-inner">
                  <p className="why__item-desc">{item.desc}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Cases() {
  const carouselRef = React.useRef(null);

  const cases = [
    {
      tag: "ESOP Design",
      title: "Structuring a ₹200Cr ESOP Pool for a Growth-Stage SaaS Company",
      excerpt: "Designed a multi-tranche ESOP structure with performance vesting tied to revenue milestones.",
      statValue: "40%",
      statLabel: "reduction in attrition",
      img: "/images/case-study-1.png"
    },
    {
      tag: "Valuation",
      title: "Pre-IPO ESOP Valuation for a Financial Services Leader",
      excerpt: "Delivered complex fair-value assessments across 12 grant tranches using Monte Carlo simulations.",
      statValue: "₹850Cr",
      statLabel: "compensation valued",
      img: "/images/case-study-2.png"
    },
    {
      tag: "Employee Benefits",
      title: "Pan-India Benefit Harmonization for a Manufacturing Conglomerate",
      excerpt: "Unified disparate gratuity and leave encashment policies across acquired subsidiaries.",
      statValue: "18",
      statLabel: "entities consolidated",
      img: "/images/case-study-3.png"
    },
    {
      tag: "Asset Liability Management",
      title: "Risk Optimization for an IT Services Giant's Pension Trust",
      excerpt: "Rebalanced a legacy defined-benefit pension fund to eliminate severe funding deficits.",
      statValue: "100%",
      statLabel: "funding ratio achieved",
      img: "/images/case-study-1.png"
    }
  ];

  return (
    <section className="cases section--lg" id="cases">
      <div className="container" style={{ position: 'relative' }}>
        <motion.div 
          className="cases__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.span className="eyebrow" variants={itemVariants}>Case Studies</motion.span>
          <motion.h2 className="h1" variants={itemVariants}>Impact <span className="serif-italic">in action</span></motion.h2>
          <motion.p className="cases__sub" variants={itemVariants}>Drag to explore</motion.p>
        </motion.div>
      </div>

      <div className="cases__carousel-wrapper">
        <div className="cases__carousel-bounds" ref={carouselRef}>
          <motion.div 
            className="cases__carousel"
            drag="x"
            dragConstraints={carouselRef}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {cases.map((c, i) => (
              <motion.div className="case-card-new" key={i} variants={itemVariants}>
                <div className="case-card-new__img" style={{ padding: 0 }}>
                  <ParallaxImage src={c.img} alt={c.title} />
                </div>
                <div className="case-card-new__content">
                  <span className="case-card-new__tag">{c.tag}</span>
                  <h3 className="case-card-new__title">{c.title}</h3>
                  <p className="case-card-new__excerpt">{c.excerpt}</p>
                  <div className="case-card-new__stat">
                    <span className="case-card-new__stat-value">{c.statValue}</span>
                    <span className="case-card-new__stat-label">{c.statLabel}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section className="insights section" id="insights">
      <div className="container">
        <motion.div 
          className="insights__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="insights__header-left">
            <motion.span className="eyebrow" variants={itemVariants}>Insights</motion.span>
            <motion.h2 className="h1" variants={itemVariants}>Perspectives on <span className="serif-italic">ownership</span> and compensation</motion.h2>
          </div>
          <motion.a href="#" className="btn btn--ghost" variants={itemVariants}>View all →</motion.a>
        </motion.div>
        <motion.div 
          className="insights__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div className="insight-card" variants={itemVariants} whileHover={{ y: -4 }}>
            <div className="insight-card__meta">
              <span className="insight-card__cat">ESOP Strategy</span>
              <span className="insight-card__date">Jun 2026 · 8 min</span>
            </div>
            <h3 className="insight-card__title">The Hidden Cost of Getting ESOP Design Wrong: A Founder's Guide</h3>
            <p className="insight-card__excerpt">Why most startups leave value on the table with poorly structured equity plans.</p>
          </motion.div>
          <motion.div className="insight-card" variants={itemVariants} whileHover={{ y: -4 }}>
            <div className="insight-card__meta">
              <span className="insight-card__cat">Compliance</span>
              <span className="insight-card__date">May 2026 · 6 min</span>
            </div>
            <h3 className="insight-card__title">Ind AS 102 vs IFRS 2: What CFOs Need to Know</h3>
            <p className="insight-card__excerpt">A practical comparison of the two frameworks, including key differences in measurement and disclosure.</p>
          </motion.div>
          <motion.div className="insight-card" variants={itemVariants} whileHover={{ y: -4 }}>
            <div className="insight-card__meta">
              <span className="insight-card__cat">Employee Benefits</span>
              <span className="insight-card__date">Apr 2026 · 5 min</span>
            </div>
            <h3 className="insight-card__title">Beyond Gratuity: Building a Modern Benefits Architecture</h3>
            <p className="insight-card__excerpt">How forward-thinking organizations are rethinking benefits beyond statutory minimums.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessStep({ num, title, desc }) {
  const ref = React.useRef(null);
  // Margin ensures it only becomes active when scrolling near the vertical center of the viewport
  const isInView = useInView(ref, { margin: "-45% 0px -45% 0px", amount: "some" });

  return (
    <motion.div 
      ref={ref}
      className={`process__step ${isInView ? 'active' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="process__step-marker"><span className="process__step-num">{num}</span></div>
      <div className="process__step-body">
        <h3 className="process__step-title">{title}</h3>
        <p className="process__step-desc">{desc}</p>
      </div>
    </motion.div>
  );
}

export function Process() {
  return (
    <section className="process section--lg" id="process">
      <div className="container">
        <motion.div 
          className="process__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.span className="eyebrow" variants={itemVariants}>Our Approach</motion.span>
          <motion.h2 className="h1" variants={itemVariants}>How we <span className="serif-italic">work</span></motion.h2>
          <motion.p className="body" variants={itemVariants}>A proven journey from first conversation to lasting partnership.</motion.p>
        </motion.div>

        <div className="process__timeline">
          <div className="process__line"></div>

          <ProcessStep 
            num="01" 
            title="Discovery" 
            desc="We immerse ourselves in your business — understanding your goals, ownership structure, growth trajectory, and what success looks like for your team." 
          />
          <ProcessStep 
            num="02" 
            title="Design" 
            desc="We craft the optimal ownership and compensation framework — balancing strategic intent with regulatory requirements and stakeholder alignment." 
          />
          <ProcessStep 
            num="03" 
            title="Implement" 
            desc="We execute with actuarial precision — fair-value modelling, documentation, trust structures, board presentations, and participant communication." 
          />
          <ProcessStep 
            num="04" 
            title="Sustain" 
            desc="We stay with you — annual valuations, compliance reporting, strategic refinement, and adapting your programs as you scale." 
          />
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <motion.div 
          className="testimonials__inner"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          viewport={{ once: true }}
        >
          <div className="testimonials__mark">"</div>
          <div className="testimonials__carousel">
            <div className="testimonials__track" id="testimonialTrack">
              <div className="testimonial">
                <p className="testimonial__text">"Veritas transformed how we think about employee ownership. Their ESOP design became our most powerful recruitment and retention tool."</p>
                <div className="testimonial__name">Rajesh Mehta</div>
                <div className="testimonial__role">Co-Founder & CEO, FinServe Technologies</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta--dark" id="contact">
      <div className="cta--dark__glow"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div 
          className="cta--dark__inner"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="cta--dark__title display">Ready to transform your <br/><span className="serif-italic">ownership strategy</span>?</h2>
          <p className="cta--dark__desc">Schedule a confidential consultation to explore how Veritas can help design programs that drive real growth and attract world-class talent.</p>
          <div className="cta--dark__actions">
            <a href="mailto:advisory@veritas.co.in" className="btn btn--glow"><span>Schedule a Consultation</span></a>
            <a href="tel:+919999999999" className="btn btn--glass"><span>Call Us Today</span></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  const footerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });
  
  // Parallax: slide down slightly when entering view, settle at 0
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 0.8, 1]);

  return (
    <motion.footer className="footer" id="footer" ref={footerRef} style={{ y, opacity }}>
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__logo">
              <span className="footer__logo-dot"></span>
              Veritas
            </div>
            <p className="footer__desc">Strategic advisory for employee ownership, compensation design, and actuarial valuation.</p>
          </div>
          <div>
            <h4 className="footer__heading">Solutions</h4>
            <div className="footer__links">
              <a href="#" className="footer__link">ESOP Design</a>
              <a href="#" className="footer__link">ESOP Valuation</a>
              <a href="#" className="footer__link">Share-Based Compensation</a>
              <a href="#" className="footer__link">Employee Benefits</a>
              <a href="#" className="footer__link">Asset Liability Management</a>
            </div>
          </div>
          <div>
            <h4 className="footer__heading">Company</h4>
            <div className="footer__links">
              <a href="#why" className="footer__link">Why Veritas</a>
              <a href="#cases" className="footer__link">Case Studies</a>
              <a href="#insights" className="footer__link">Insights</a>
              <a href="#process" className="footer__link">How We Work</a>
              <a href="#contact" className="footer__link">Contact</a>
            </div>
          </div>
          <div>
            <h4 className="footer__heading">Contact</h4>
            <div className="footer__links">
              <a href="mailto:advisory@veritas.co.in" className="footer__link">advisory@veritas.co.in</a>
              <a href="tel:+919999999999" className="footer__link">+91 99999 99999</a>
              <span className="footer__link">Mumbai · Bangalore · Delhi</span>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span className="footer__copy">© 2026 Veritas Advisory. All rights reserved.</span>
          <div className="footer__social">
            <a href="#" className="footer__social-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
