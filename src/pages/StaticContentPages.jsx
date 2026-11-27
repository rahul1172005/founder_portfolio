import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_INFO, OSHO_CENTERS } from '../data/siteData';
import { HeartSolidSvg } from '../components/Icons';

export function MeditationFacilitatorPage() {
  return (
    <main className="page-section" style={{ maxWidth: 1060 }}>
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 1.5,
            color: 'var(--e-global-color-coral)',
          }}
        >
          Swami Deva Naman
        </div>
        <h1 className="coral-h1" style={{ margin: '6px 0' }}>
          Meditation facilitator
        </h1>
        <div
          style={{
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: 2,
            color: 'var(--e-global-color-coral)',
          }}
        >
          The way of the heart
        </div>
      </div>

      <div className="two-col-section">
        <div>
          <img
            src={SITE_INFO.facilitatorPhotoUrl}
            alt="Swami Deva Naman Meditation Facilitator"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>

        <div className="rich-copy">
          <p>
            <strong>D</strong>eeping &amp; enjoying life by facilitating meditation camps and
            therapy groups in all over India for years.
          </p>
          <p>
            There are hundreds of <strong>meditation techniques</strong> and meditative therapy
            groups devised by Osho to practice in day to day life for physically, mentally and
            spiritually healthy being.
          </p>
          <p>
            As a Osho meditation facilitator and therapist , I offer Osho meditative therapy groups
            and Osho meditation camps on various themes like{' '}
            <strong>&lsquo;Mystery of love&rsquo;</strong>, &ldquo;Love &amp; Prayer&ldquo;,{' '}
            <strong>&ldquo;The way of the Heart&ldquo;</strong>, <strong>&ldquo;Bhakti&ldquo;</strong>,{' '}
            &ldquo;Sufism&ldquo;, <strong>&ldquo;Vipassana&ldquo;</strong>, &ldquo;Awareness&ldquo;,{' '}
            <strong>&ldquo;Silence&ldquo;</strong> etc.
          </p>
          <p>
            These experiences can help new seekers a taste of meditation and help others to find
            clarity about their spiritual path as well as allow them to fall deeper in their
            practice.
          </p>
        </div>
      </div>
    </main>
  );
}

export function OshoPage() {
  return (
    <main className="page-section" style={{ maxWidth: 1060 }}>
      <h1
        style={{
          margin: '0 0 26px',
          fontSize: 33,
          fontWeight: 600,
          letterSpacing: 1.5,
          color: 'var(--e-global-color-coral)',
        }}
      >
        Who is Osho ?
      </h1>

      <div className="two-col-section">
        <div className="rich-copy">
          <p>
            Osho, also known as Bhagwan Shree Rajneesh, was an Indian spiritual teacher and guru. He
            was born on December 11, 1931, in Kuchwada, Madhya Pradesh, India, and passed away on
            January 19, 1990, in Pune, Maharashtra, India.
          </p>
          <p>
            Osho gained prominence in the 1970s and 1980s for his unique approach to spirituality
            and his teachings on meditation, self-awareness, love, and consciousness. He was a
            charismatic and controversial figure, attracting thousands of followers from around the
            world to his ashram in Pune, India, where he conducted meditation retreats and
            discourses.
          </p>
          <p>
            His teachings, known as the &ldquo;Osho Rajneesh movement,&rdquo; blend Eastern
            mysticism with Western psychology and celebrate life in its totality &mdash; inviting
            seekers to live with awareness, celebration, laughter, and inner silence.
          </p>
        </div>

        <div>
          <img
            src={SITE_INFO.oshoPhotoUrl}
            alt="Osho"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
    </main>
  );
}

export function CentersPage() {
  const [likes, setLikes] = useState({});

  return (
    <main className="page-section" style={{ maxWidth: 1120 }}>
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <h1 className="coral-h1" style={{ marginBottom: 12 }}>
          Osho Meditation Centers in India
        </h1>
        <h3
          style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 500,
            letterSpacing: 1.5,
            color: 'var(--e-global-color-coral)',
          }}
        >
          Experience Mindfulness and Deep Relaxation at the Osho Meditation Centre
        </h3>
      </div>

      <div className="rich-copy">
        <p>
          Discover a sanctuary of tranquility and self-discovery at the{' '}
          <strong>Osho Meditation Centre</strong>. Nestled amidst lush greenery and surrounded by
          the serene beauty of nature, this haven of mindfulness offers a unique space to escape
          the chaos of everyday life and embark on a transformative journey within.
        </p>
        <p>
          <strong>Osho Meditation Centers / Osho ashrams</strong> that offer a variety of meditation
          techniques and practices inspired by the teachings of Indian mystic Osho. These centers
          provide a peaceful and supportive environment for individuals to explore their inner
          selves and connect with others on a similar path.
        </p>
      </div>

      <div className="centers-grid">
        {OSHO_CENTERS.map((center) => {
          const liked = !!likes[center.slug];
          return (
            <article key={center.slug} className="home-blog-card">
              <Link to={center.slug} className="home-blog-thumb">
                <img src={center.image} alt={center.title} />
              </Link>
              <div className="home-blog-body">
                <h2 className="home-blog-title" style={{ fontSize: 18 }}>
                  <Link to={center.slug}>{center.title}</Link>
                </h2>
                <p className="home-blog-excerpt">{center.excerpt}</p>
                <button
                  type="button"
                  className={`ulike-pill-btn${liked ? ' liked' : ''}`}
                  onClick={() => setLikes((p) => ({ ...p, [center.slug]: !p[center.slug] }))}
                >
                  <HeartSolidSvg size={14} color={liked ? '#c43e3e' : '#555555'} />
                  <span>+{liked ? 1 : 0}</span>
                </button>
                <Link to={center.slug} className="home-blog-readmore">
                  Read More &raquo;
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rich-copy">
        <h3 className="coral-h3" style={{ textAlign: 'left' }}>
          Overview of Osho&rsquo;s Meditation Techniques
        </h3>
        <ul>
          <li>
            <strong>Osho Dynamic Meditation</strong> &ndash; Intense 1-hour morning meditation
            combining chaotic breathing, catharsis, jumping, stillness, and celebration.
          </li>
          <li>
            <strong>Osho Kundalini Meditation</strong> &ndash; Evening shaking, dancing, silent
            sitting, and lying down to melt tension.
          </li>
          <li>
            <strong>Osho Nadabrahma Meditation</strong> &ndash; Gentle humming meditation for inner
            harmony.
          </li>
          <li>
            <strong>Vipassana Meditation</strong> &ndash; Silent breath observation and mindful
            witnessing.
          </li>
        </ul>
      </div>
    </main>
  );
}

export function CenterDetailPage() {
  const { pathname } = useLocation();
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const center = OSHO_CENTERS.find((c) => c.slug === normalized) || OSHO_CENTERS[0];

  return (
    <main className="page-section" style={{ maxWidth: 1020 }}>
      <div style={{ marginBottom: 18 }}>
        <Link to="/osho-meditation-centers-in-india/" className="inline-link">
          &laquo; All Osho Meditation Centers
        </Link>
      </div>
      <h1 className="coral-h1" style={{ textAlign: 'left', marginBottom: 10 }}>
        {center.title}
      </h1>
      <div style={{ fontSize: 14, color: '#777777', marginBottom: 24 }}>{center.location}</div>

      <div className="two-col-section">
        <div className="rich-copy">
          <p>{center.excerpt}</p>
          <p>
            Daily Osho meditation schedules include morning Dynamic Meditation, Nadabrahma,
            Kundalini Meditation, and evening White Robe Brotherhood celebration, along with
            residential meditation camps led by experienced facilitators including Swami Deva Naman.
          </p>
          {center.website && (
            <p>
              Official website:{' '}
              <a
                href={center.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {center.website}
              </a>
            </p>
          )}
        </div>
        <div>
          <img src={center.image} alt={center.title} style={{ width: '100%', height: 'auto' }} />
        </div>
      </div>
    </main>
  );
}

export function InfoPage({ title, subtitle, paragraphs }) {
  return (
    <main className="page-section" style={{ maxWidth: 960 }}>
      <h1 className="coral-h1" style={{ marginBottom: 12 }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ textAlign: 'center', color: '#777777', marginBottom: 32 }}>{subtitle}</p>
      )}
      <div className="rich-copy">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </main>
  );
}
