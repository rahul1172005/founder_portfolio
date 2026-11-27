import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../data/siteData';
import { SearchGlassSvg } from '../components/Icons';

export default function EventsPage() {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [view, setView] = useState('List');

  const filteredEvents = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    if (!q) return EVENTS;
    return EVENTS.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.excerpt.toLowerCase().includes(q) ||
        ev.dateRange.toLowerCase().includes(q)
    );
  }, [appliedQuery]);

  const handleFind = (e) => {
    e.preventDefault();
    setAppliedQuery(query);
  };

  return (
    <main className="page-section" style={{ maxWidth: 1120 }}>
      <div style={{ background: 'rgba(255,255,255,0.92)', padding: '16px 8px' }}>
        <form className="tec-toolbar" onSubmit={handleFind}>
          <div className="tec-search-group">
            <SearchGlassSvg color="#777777" size={16} />
            <input
              type="text"
              className="tec-search-input"
              placeholder="Search for events"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <button type="submit" className="tec-find-btn">
            Find Events
          </button>

          <div className="tec-view-tabs" role="tablist" aria-label="Calendar Views">
            {['List', 'Month', 'Day'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`tec-view-btn${view === tab ? ' active' : ''}`}
                onClick={() => setView(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </form>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 28,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 18, color: '#333333', cursor: 'pointer' }}>&lsaquo;</span>
          <span style={{ fontSize: 18, color: '#333333', cursor: 'pointer' }}>&rsaquo;</span>
          <button
            type="button"
            onClick={() => setAppliedQuery('')}
            style={{
              background: '#ffffff',
              border: '1px solid #d5d5d5',
              borderRadius: 3,
              padding: '4px 12px',
              fontSize: 12,
              color: '#555555',
              cursor: 'pointer',
            }}
          >
            Today
          </button>
          <span style={{ fontSize: 24, fontWeight: 500, color: '#222222' }}>Upcoming &or;</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 28 }}>
          <span style={{ fontSize: 15, letterSpacing: 1.2, color: '#333333' }}>
            December 2026
          </span>
          <div style={{ flex: 1, borderTop: '1px solid #e2e2e2' }} />
        </div>

        {view === 'Month' ? (
          <div
            style={{
              border: '1px solid #e4e4e4',
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              textAlign: 'center',
            }}
          >
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div
                key={d}
                style={{
                  padding: '8px 4px',
                  fontSize: 12,
                  fontWeight: 700,
                  borderBottom: '1px solid #e4e4e4',
                  background: '#fafafa',
                }}
              >
                {d}
              </div>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const hasEvent = day >= 18 && day <= 25 && filteredEvents.length > 0;
              return (
                <div
                  key={day}
                  style={{
                    minHeight: 74,
                    padding: 6,
                    borderRight: '1px solid #f0f0f0',
                    borderBottom: '1px solid #f0f0f0',
                    textAlign: 'left',
                    fontSize: 12,
                  }}
                >
                  <div style={{ fontWeight: 600, color: '#555' }}>{day}</div>
                  {hasEvent && (
                    <Link
                      to={EVENTS[0].slug}
                      style={{
                        display: 'block',
                        marginTop: 4,
                        padding: '2px 4px',
                        background: '#fbeaea',
                        color: '#8e2020',
                        fontSize: 11,
                        borderRadius: 2,
                      }}
                    >
                      Born Again
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          filteredEvents.map((ev) => (
            <div
              key={ev.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '70px 1.3fr 1fr',
                gap: 28,
                alignItems: 'start',
                marginBottom: 32,
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: '#666666' }}>{ev.weekday}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#222222' }}>{ev.dayNum}</div>
              </div>

              <div>
                <div style={{ fontSize: 13, color: '#444444', marginBottom: 8 }}>
                  {ev.dateRange}
                </div>
                <h2
                  style={{
                    margin: '0 0 14px',
                    fontSize: 24,
                    fontWeight: 500,
                    color: 'var(--color-event-maroon)',
                  }}
                >
                  <Link to={ev.slug}>{ev.title}</Link>
                </h2>
                <p style={{ margin: '0 0 14px', fontSize: 14, color: '#444444', lineHeight: 1.7 }}>
                  {ev.excerpt}
                </p>
                <Link to={ev.slug} style={{ fontSize: 14, fontWeight: 700, color: '#222222' }}>
                  Read more
                </Link>
              </div>

              <Link to={ev.slug}>
                <img
                  src={ev.image}
                  alt={ev.title}
                  style={{ width: '100%', height: 'auto', borderRadius: 2 }}
                />
              </Link>
            </div>
          ))
        )}

        {filteredEvents.length === 0 && (
          <p style={{ color: '#666666', fontSize: 14 }}>
            There were no results found for &ldquo;{appliedQuery}&rdquo;.
          </p>
        )}
      </div>
    </main>
  );
}
