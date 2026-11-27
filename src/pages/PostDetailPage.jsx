import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BLOG_ARCHIVE_POSTS } from '../data/siteData';
import { HeartSolidSvg } from '../components/Icons';

export default function PostDetailPage() {
  const { pathname } = useLocation();
  const [liked, setLiked] = useState(false);

  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const post =
    BLOG_ARCHIVE_POSTS.find((p) => p.slug === normalized) || BLOG_ARCHIVE_POSTS[0];

  const baseLikes = post.likes ?? 5;

  return (
    <main className="page-section" style={{ maxWidth: 1060 }}>
      <h1
        style={{
          margin: '0 0 6px',
          fontSize: 33,
          fontWeight: 600,
          letterSpacing: 1.5,
          color: 'var(--e-global-color-coral)',
        }}
      >
        {post.title}
      </h1>
      {post.subtitle && (
        <div
          style={{
            marginBottom: 28,
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: 2,
            color: 'var(--e-global-color-coral)',
          }}
        >
          {post.subtitle}
        </div>
      )}

      <div className="two-col-section" style={{ marginTop: 20 }}>
        <div className="rich-copy">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div style={{ marginTop: 22 }}>
            <button
              type="button"
              className={`ulike-pill-btn${liked ? ' liked' : ''}`}
              onClick={() => setLiked((prev) => !prev)}
            >
              <HeartSolidSvg size={14} color={liked ? '#c43e3e' : '#555555'} />
              <span>+{baseLikes + (liked ? 1 : 0)}</span>
            </button>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {post.tags.map((t) => (
                <Link
                  key={t}
                  to={`/tag/${t.toLowerCase().replace(/\s+/g, '-')}/`}
                  className="footer-tag-pill"
                >
                  {t}
                </Link>
              ))}
            </div>
          )}

          <div style={{ marginTop: 28 }}>
            <Link to="/namans-blog/" className="inline-link">
              &laquo; Back to My Blog
            </Link>
          </div>
        </div>

        <div>
          <img
            src={post.image}
            alt={post.title}
            style={{ width: '100%', height: 'auto', borderRadius: 2 }}
          />
        </div>
      </div>
    </main>
  );
}
