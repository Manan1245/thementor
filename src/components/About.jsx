import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-eyebrow">Round 01 &mdash; About</div>
        
        <div className="about-content">
          <p className="about-lead">
            Nicholas The Mentor is recognized as a comprehensive fitness and combat sports destination in Gandhinagar. Designed with a stark, brutalist aesthetic and state-of-the-art facilities, we provide an immersive training experience focused purely on performance and discipline.
          </p>
          
          <div className="stats-grid">
            <div className="stat-card bracket-frame">
              <div className="stat-number">10+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            
            <div className="stat-card bracket-frame">
              <div className="stat-number">5.0</div>
              <div className="stat-label">Star Rated</div>
            </div>
            
            <div className="stat-card bracket-frame">
              <div className="stat-number">Pro</div>
              <div className="stat-label">Gear & Facilities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
