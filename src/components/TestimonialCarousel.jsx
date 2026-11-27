import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/siteData';

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (hovered) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => clearInterval(id);
  }, [hovered, total]);

  const item = TESTIMONIALS[index];

  return (
    <div
      className="testimonial-carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        className="testimonial-arrow testimonial-arrow-prev"
        aria-label="Previous testimonial"
        onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <img src={item.avatar} alt={item.name} className="testimonial-avatar" />

      <p className="testimonial-quote">{item.quote}</p>
      <div className="testimonial-author">{item.name}</div>

      <button
        type="button"
        className="testimonial-arrow testimonial-arrow-next"
        aria-label="Next testimonial"
        onClick={() => setIndex((prev) => (prev + 1) % total)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="testimonial-dots">
        {TESTIMONIALS.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            className={`testimonial-dot${idx === index ? ' active' : ''}`}
            aria-label={`Testimonial ${idx + 1}: ${t.name}`}
            onClick={() => setIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}
