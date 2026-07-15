import React from 'react';
import './Coach.css';

const Coach = () => {
  const credentials = [
    { value: '01', label: 'President, BAG', desc: 'Boxing Association Gandhinagar' },
    { value: '02', label: 'GSBA Official', desc: 'Accredited Referee & Judge' },
    { value: '03', label: 'National Games', desc: 'Technical Official, Goa 2023' },
    { value: '04', label: 'Competitor', desc: 'Former National-Level Boxer' },
  ];

  return (
    <section className="coach-section" id="coach">
      <div className="container">
        <div className="section-eyebrow">Round 02 &mdash; The Coach</div>

        <div className="coach-editorial-grid">
          <div className="coach-hero-image">
            <img src="/images/coach_poster_enhanced.png" alt="Coach Nicholas" />
          </div>

          <div className="coach-bio-col">
            <h2 className="coach-headline">Coach<br/>Nicholas</h2>
            <p className="coach-bio-text">
              With over 10 years of coaching experience, Nicholas maintains a highly influential profile in regional and national amateur boxing networks. His formal athletic administrative and officiating designations provide vital structure to the competitive boxing landscape in Gujarat.
            </p>
          </div>
        </div>

        {/* Tale of the Tape */}
        <div className="tape-stats">
          <h3 className="tape-header">Tale of the Tape &mdash; Credentials</h3>
          <div className="tape-rows">
            {credentials.map((cred, index) => (
              <div className="tape-row" key={index}>
                <div className="tape-num">{cred.value}</div>
                <div className="tape-label">{cred.label}</div>
                <div className="tape-desc">{cred.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Coach;
