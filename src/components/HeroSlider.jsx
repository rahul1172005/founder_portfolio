import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/siteData';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (paused || showGrid) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, showGrid, total]);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % total);
  const activeSlide = HERO_SLIDES[current];

  return (
    <section className="hero-slider" aria-label="Featured Slideshow">
      {HERO_SLIDES.map((slide, idx) => (
        <div key={slide.image} className={`hero-slide${idx === current ? ' active' : ''}`}>
          <img src={slide.image} alt={slide.title} className="hero-slide-img" />
        </div>
      ))}

      <div className="hero-pattern-overlay" />
      <div className="hero-gradient-overlay" />

      <button
        type="button"
        className="hero-arrow-btn hero-arrow-prev"
        aria-label="Previous slide"
        onClick={prevSlide}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <button
        type="button"
        className="hero-arrow-btn hero-arrow-next"
        aria-label="Next slide"
        onClick={nextSlide}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="hero-caption-box">
        <h2 className="hero-caption-title">{activeSlide.title}</h2>
        {activeSlide.subtitle && <p className="hero-caption-desc">{activeSlide.subtitle}</p>}
      </div>

      <div className="hero-dots-center" role="tablist" aria-label="Slide pagination">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.title + idx}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            className={`hero-dot-btn${idx === current ? ' active' : ''}`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>

      <div className="hero-controls-right">
        <button
          type="button"
          className="hero-circle-ctrl"
          aria-label="Toggle slide thumbnails"
          onClick={() => setShowGrid((prev) => !prev)}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <rect x="1" y="1" width="3" height="3" />
            <rect x="6.5" y="1" width="3" height="3" />
            <rect x="12" y="1" width="3" height="3" />
            <rect x="1" y="6.5" width="3" height="3" />
            <rect x="6.5" y="6.5" width="3" height="3" />
            <rect x="12" y="6.5" width="3" height="3" />
            <rect x="1" y="12" width="3" height="3" />
            <rect x="6.5" y="12" width="3" height="3" />
            <rect x="12" y="12" width="3" height="3" />
          </svg>
        </button>

        <button
          type="button"
          className="hero-circle-ctrl"
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          onClick={() => setPaused((prev) => !prev)}
        >
          {paused ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="5" y="4" width="5" height="16" />
              <rect x="14" y="4" width="5" height="16" />
            </svg>
          )}
        </button>

        <div className="hero-counter" aria-label={`Slide ${current + 1} of ${total}`}>
          <span>{current + 1}</span>
          <span className="hero-counter-line" />
          <span>{total}</span>
        </div>
      </div>

      {showGrid && (
        <div className="hero-thumbs-overlay">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <button
              type="button"
              className="hero-circle-ctrl"
              aria-label="Close thumbnails"
              onClick={() => setShowGrid(false)}
            >
              ✕
            </button>
          </div>
          <div className="hero-thumbs-grid">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.image}
                type="button"
                className={`hero-thumb-card${idx === current ? ' active' : ''}`}
                onClick={() => {
                  setCurrent(idx);
                  setShowGrid(false);
                }}
              >
                <img src={slide.image} alt={slide.title} />
                <span className="hero-thumb-label">{slide.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
