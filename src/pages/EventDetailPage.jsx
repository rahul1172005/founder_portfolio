import React from 'react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../data/siteData';

export default function EventDetailPage() {
  const ev = EVENTS[0];

  return (
    <main className="page-section" style={{ maxWidth: 960 }}>
      <div style={{ marginBottom: 24 }}>
        <Link to="/events/" style={{ fontSize: 14, fontWeight: 700, color: '#222222' }}>
          &laquo; All Events
        </Link>
      </div>

      <h1
        style={{
          margin: '0 0 12px',
          fontSize: 33,
          fontWeight: 600,
          color: 'var(--e-global-color-coral)',
        }}
      >
        {ev.title}
      </h1>
      <div style={{ fontSize: 15, color: '#777777', marginBottom: 26 }}>{ev.dateRange}</div>

      <img
        src={ev.image}
        alt={ev.title}
        style={{ width: '100%', maxWidth: 820, height: 'auto', marginBottom: 28 }}
      />

      <div className="rich-copy">
        {ev.details.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        <div
          style={{
            marginTop: 28,
            padding: 20,
            background: '#fafafa',
            border: '1px solid #eeeeee',
          }}
        >
          <p style={{ margin: '0 0 8px' }}>
            <strong>Schedule:</strong> {ev.schedule}
          </p>
          <p style={{ margin: '0 0 8px' }}>
            <strong>Location:</strong> {ev.venue}
          </p>
          <p style={{ margin: 0 }}>
            <strong>Facilitator:</strong> Swami Deva Naman &mdash;{' '}
            <Link to="/contact-us/" className="inline-link">
              Contact for Registration
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
