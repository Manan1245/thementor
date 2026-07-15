import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { title: 'Professional Boxing', desc: 'Structured technical classes for all skill levels.' },
    { title: 'Weight Loss Training', desc: 'High-intensity workouts with customized fitness strategies.' },
    { title: 'Strength & Conditioning', desc: 'Core power, agility, and athletic performance.' },
    { title: 'Calisthenics', desc: 'Bodyweight training for flexibility and control.' },
    { title: 'Specialized Diet Plans', desc: 'Personalized nutritional guidance.' },
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-bg"></div>
      
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-eyebrow">Round 03 &mdash; Training</div>
        
        <div className="services-grid">
          {services.map((svc, i) => (
            <div className="service-card bracket-frame" key={i}>
              <h3 className="service-title">{svc.title}</h3>
              <p className="service-desc">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
