import React from 'react';
import './Location.css';

const Location = () => {
  return (
    <section className="location-section" id="contact">
      <div className="container">
        <div className="section-eyebrow">Round 05 &mdash; The Gym</div>

        <div className="location-grid">
          <div className="location-info">
            <h2 className="location-address">
              2nd Floor, Shivansh 15 Commercial<br/>
              No. 201, Sargasan<br/>
              Gandhinagar, Gujarat 382419
            </h2>
            <div className="location-phone">+91 88495 86241</div>

            <div className="schedule-table">
              <div className="schedule-row">
                <span>Mon</span>
                <span>05:00 &mdash; 21:00</span>
              </div>
              <div className="schedule-row">
                <span>Tue &ndash; Fri</span>
                <span>05:00 &mdash; 22:00</span>
              </div>
              <div className="schedule-row">
                <span>Sat</span>
                <span>05:00 &mdash; 21:00</span>
              </div>
              <div className="schedule-row closed">
                <span>Sun</span>
                <span>Closed</span>
              </div>
            </div>
            
            <a href="#" className="btn btn-solid mt-4">Get Directions</a>
          </div>

          <div className="location-map bracket-frame">
            <div className="map-placeholder">
              Map Placeholder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
