import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setScrolled(true); // Trigger load animation
  }, []);

  return (
    <section className="hero-section" id="hero">
      {/* Background Image */}
      <div className={`hero-bg ${scrolled ? 'loaded' : ''}`}></div>
      <div className="hero-overlay"></div>

      {/* Navbar */}
      <nav className="hero-nav container">
        <div className="nav-logo">
          <img src="/images/gym_logo.png" alt="Logo" />
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#coach">Coach</a></li>
          <li><a href="#services">Training</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-cta">
          <a href="#contact" className="btn btn-solid btn-sm">Join Now</a>
        </div>
      </nav>

      {/* Floating Card */}
      <div className="container" style={{ position: 'relative', height: '100%' }}>
        <div className="floating-card bracket-frame">
          <div className="floating-card-thumb">
            <Play size={16} fill="var(--white)" className="play-icon" />
          </div>
          <span className="floating-card-label">Coach Highlights</span>
        </div>
      </div>

      {/* Bottom Content */}
      <div className="hero-bottom container">
        <h1 className="display-title">
          <span className="ghost-type">Nicholas</span><br/>
          <span className="solid-type">THE MENTOR</span>
        </h1>
        <div className="hero-footer">
          <p className="mono-tagline">Love Boxing, Live Boxing.</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-solid">Join Now</a>
            <a href="#services" className="btn btn-outline">Explore Programs &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
