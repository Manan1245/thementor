import React from 'react';
import './Reviews.css';

const Reviews = () => {
  const reviews = [
    { text: "The most technical and disciplined training I've ever experienced. Nicholas breaks down every movement.", author: "Arjun M." },
    { text: "Pure boxing. No gimmicks, no shortcuts. The conditioning here is next level.", author: "Priya S." },
  ];

  return (
    <section className="reviews-section light-mode" id="reviews">
      <div className="container">
        <div className="section-eyebrow">Round 04 &mdash; Results</div>

        <div className="reviews-header">
          <div className="rating-huge">5.0</div>
          <div className="rating-sub">Star Rating from 63+ Member Reviews<br/>across Google Maps & Justdial</div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, idx) => (
            <div className="review-pullquote bracket-frame" key={idx}>
              <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
              <cite>&mdash; {review.author}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
