import React, { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <main className="page-section">
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 1.5,
            color: 'var(--e-global-color-coral)',
            marginBottom: 8,
          }}
        >
          Contact Deva Naman
        </div>
        <h1 className="coral-h1" style={{ marginBottom: 0 }}>
          Looking for your valuable feedback
        </h1>
      </div>

      <div className="contact-banner-box">
        <form className="contact-form-panel" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="contact-name" className="contact-field-label">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              placeholder="Name"
              className="contact-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="contact-field-label">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="Email"
              className="contact-input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="contact-field-label">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={7}
              required
              placeholder="Message"
              className="contact-textarea"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <div>
            <button type="submit" className="more-btn" style={{ border: 'none', cursor: 'pointer' }}>
              Send
            </button>
          </div>

          {submitted && (
            <div
              style={{
                background: 'rgba(255,255,255,0.92)',
                padding: '10px 14px',
                borderLeft: '3px solid #9AB35D',
                fontSize: 14,
                color: '#333333',
              }}
            >
              Thank you for your message. It has been sent.
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
