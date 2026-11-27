import React, { useState } from 'react';
import { SITE_INFO } from '../data/siteData';

export default function TestimonyFormPage() {
  const [form, setForm] = useState({ name: '', email: '', city: '', testimony: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.testimony.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', city: '', testimony: '' });
  };

  return (
    <main className="page-section" style={{ maxWidth: 1060 }}>
      <h1
        style={{
          margin: '0 0 38px',
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: 1.5,
          color: 'var(--e-global-color-coral)',
        }}
      >
        Please write a brief testimonial that I can add to my website
      </h1>

      <div className="two-col-section">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label htmlFor="t-name" className="contact-field-label">
              Your Name
            </label>
            <input
              id="t-name"
              type="text"
              required
              placeholder="Your Name"
              className="contact-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="t-email" className="contact-field-label">
              Email Address
            </label>
            <input
              id="t-email"
              type="email"
              placeholder="Email Address"
              className="contact-input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="t-city" className="contact-field-label">
              City / Center Attended
            </label>
            <input
              id="t-city"
              type="text"
              placeholder="e.g. Osho Nisarga, Dharamshala"
              className="contact-input"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="t-msg" className="contact-field-label">
              Your Testimonial
            </label>
            <textarea
              id="t-msg"
              rows={5}
              required
              placeholder="Share your meditation camp or therapy experience..."
              className="contact-textarea"
              value={form.testimony}
              onChange={(e) => setForm({ ...form, testimony: e.target.value })}
            />
          </div>

          <div>
            <button type="submit" className="more-btn" style={{ border: 'none', cursor: 'pointer' }}>
              Submit Testimonial
            </button>
          </div>

          {sent && (
            <p style={{ color: '#5c7c29', fontSize: 14, margin: 0 }}>
              Thank you! Your testimonial has been received with gratitude.
            </p>
          )}
        </form>

        <div>
          <img
            src={SITE_INFO.testimonyCandleUrl}
            alt="Meditation candlelight"
            style={{ width: '100%', height: 'auto', borderRadius: 2 }}
          />
        </div>
      </div>
    </main>
  );
}
