import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="editorial-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>NICHOLAS<br/>THE MENTOR</h2>
          </div>
          <ul className="footer-nav">
            <li><a href="#about">About</a></li>
            <li><a href="#coach">Coach Profile</a></li>
            <li><a href="#services">Training Options</a></li>
            <li><a href="#contact">Contact & Location</a></li>
          </ul>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nicholas The Mentor Boxing Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
