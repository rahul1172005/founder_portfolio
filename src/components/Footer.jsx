import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, FOOTER_NAV, RECENT_POSTS, TAGS_CLOUD } from '../data/siteData';
import { SocialIconSvg, ChevronDownSvg } from './Icons';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'de', label: 'German' },
  { code: 'fr', label: 'French' },
  { code: 'es', label: 'Spanish' },
];

function FlagBadge({ code }) {
  if (code === 'hi') {
    return (
      <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
        <rect width="20" height="4.67" y="0" fill="#FF9933" />
        <rect width="20" height="4.67" y="4.67" fill="#FFFFFF" />
        <rect width="20" height="4.67" y="9.33" fill="#138808" />
        <circle cx="10" cy="7" r="1.5" fill="#000080" />
      </svg>
    );
  }
  return (
    <svg width="20" height="14" viewBox="0 0 60 30" aria-hidden="true">
      <clipPath id="ukClip">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" clipPath="url(#ukClip)" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="3" clipPath="url(#ukClip)" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export default function Footer() {
  const [lang, setLang] = useState(LANGUAGES[0]);
  const [langOpen, setLangOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="site-footer">
        <div className="footer-social-strip">
          <div className="social-icons-row">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label={s.name}
                title={s.name}
              >
                <SocialIconSvg name={s.name} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-columns-wrap">
          <div>
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-nav-list">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Recent Posts</h3>
            <ul className="footer-recent-list">
              {RECENT_POSTS.map((post) => (
                <li key={post.to}>
                  <Link to={post.to} className="footer-recent-link">
                    {post.title}
                  </Link>
                  <span className="footer-recent-date">{post.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Tags Cloud</h3>
            <div className="footer-tags-cloud">
              {TAGS_CLOUD.map((tag) => (
                <Link key={tag.slug} to={`/tag/${tag.slug}/`} className="footer-tag-pill">
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-maroon-bar" />
      </footer>

      <div className="gtranslate-float">
        {langOpen && (
          <div className="gtranslate-menu">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                className="gtranslate-option"
                onClick={() => {
                  setLang(l);
                  setLangOpen(false);
                }}
              >
                <FlagBadge code={l.code} />
                <span>{l.label}</span>
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          className="gtranslate-btn"
          aria-label="Select Language"
          onClick={() => setLangOpen((prev) => !prev)}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <FlagBadge code={lang.code} />
            <span>{lang.label}</span>
          </span>
          <ChevronDownSvg size={12} />
        </button>
      </div>

      <button
        type="button"
        className="scroll-top-btn"
        aria-label="Scroll to top"
        onClick={scrollToTop}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}
