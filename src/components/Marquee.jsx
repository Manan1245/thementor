import React from 'react';
import './Marquee.css';

const Marquee = () => {
  const images = [
    '/images/slider/slide1.jpg',
    '/images/slider/slide2.png',
    '/images/slider/slide3.jpg',
    '/images/slider/slide4.png',
    '/images/slider/slide5.png'
  ];

  return (
    <section className="marquee-section">
      <div className="marquee-track">
        {[...images, ...images].map((src, index) => (
          <div className="marquee-item" key={index}>
            <img src={src} alt="Gym Activity" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
