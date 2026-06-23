import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="nav" id="nav">
        <div className="nav__inner">
          <a href="#" className="nav__logo">
            <span className="nav__logo-dot"></span>
            Veritas
          </a>
          <div className="nav__links">
            <a href="#solutions" className="nav__link">Solutions</a>
            <a href="#why" className="nav__link">Why Veritas</a>
            <a href="#cases" className="nav__link">Case Studies</a>
            <a href="#insights" className="nav__link">Insights</a>
            <a href="#contact" className="nav__link">Contact</a>
          </div>
          <div className="nav__actions">
            <a href="#contact" className="btn btn--primary"><span>Get Started</span></a>
          </div>
          <button 
            className={`nav__hamburger ${isOpen ? 'active' : ''}`} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div className={`mobile-nav ${isOpen ? 'active' : ''}`} id="mobileNav">
        <a href="#solutions" className="mobile-nav__link" onClick={() => setIsOpen(false)}>Solutions</a>
        <a href="#why" className="mobile-nav__link" onClick={() => setIsOpen(false)}>Why Veritas</a>
        <a href="#cases" className="mobile-nav__link" onClick={() => setIsOpen(false)}>Case Studies</a>
        <a href="#insights" className="mobile-nav__link" onClick={() => setIsOpen(false)}>Insights</a>
        <a href="#contact" className="mobile-nav__link" onClick={() => setIsOpen(false)}>Contact</a>
      </div>
    </>
  );
}
