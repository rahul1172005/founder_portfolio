import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  SITE_INFO,
  SOCIAL_LINKS,
  NAV_ITEMS,
  BLOG_ARCHIVE_POSTS,
  OSHO_CENTERS,
  EVENTS,
} from '../data/siteData';
import { SocialIconSvg, SearchGlassSvg, ChevronDownSvg } from './Icons';

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setShowDropdown(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const pool = [
      ...BLOG_ARCHIVE_POSTS.map((p) => ({ title: p.title, to: p.slug, type: 'Blog Post' })),
      ...OSHO_CENTERS.map((c) => ({ title: c.title, to: c.slug, type: 'Osho Center' })),
      ...EVENTS.map((ev) => ({ title: ev.title, to: ev.slug, type: 'Event' })),
      { title: 'Meditation Facilitator', to: '/meditation-facilitator/', type: 'Page' },
      { title: 'Who is Osho ?', to: '/osho/', type: 'Page' },
      { title: 'Gallery', to: '/gallery/', type: 'Page' },
      { title: 'Contact Deva Naman', to: '/contact-us/', type: 'Page' },
    ];
    return pool.filter((item) => item.title.toLowerCase().includes(q)).slice(0, 7);
  }, [query]);

  function isNavActive(item) {
    if (item.to === '/') return pathname === '/';
    if (pathname === item.to) return true;
    if (item.children) {
      return item.children.some((c) => pathname === c.to);
    }
    return false;
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      setShowDropdown(false);
      navigate(`/namans-blog/?s=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <>
      <div className="top-utility-bar" id="top">
        <div className="top-utility-inner">
          <div className="search-pill-wrapper" ref={searchRef}>
            <form className="search-pill-form" onSubmit={handleSearchSubmit}>
              <input
                id="header-site-search"
                name="s"
                type="search"
                className="search-pill-input"
                placeholder="Search here.."
                aria-label="Search here"
                value={query}
                onFocus={() => setShowDropdown(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowDropdown(true);
                }}
              />
              <button type="submit" className="search-pill-btn" aria-label="Search">
                <SearchGlassSvg color="#de6464" size={17} />
              </button>
            </form>

            {showDropdown && query.trim().length > 0 && (
              <div className="search-results-dropdown" role="listbox">
                {searchResults.length > 0 ? (
                  searchResults.map((res) => (
                    <Link
                      key={res.to + res.title}
                      to={res.to}
                      className="search-result-item"
                      onClick={() => setShowDropdown(false)}
                    >
                      {res.title}
                      <span className="search-result-meta">{res.type}</span>
                    </Link>
                  ))
                ) : (
                  <div className="search-result-item">
                    No matching results for &ldquo;{query}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="social-icons-row" aria-label="Social Media">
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
      </div>

      <header className="main-navbar">
        <div className="main-navbar-inner">
          <Link to="/" className="brand-logo-link" aria-label="Deva Naman Home">
            <img src={SITE_INFO.logoUrl} alt="Deva Naman" className="brand-logo-img" />
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <div key={item.label} className="nav-item-wrapper">
                  <Link
                    to={item.to}
                    className={`nav-link-btn${active ? ' active' : ''}`}
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDownSvg size={12} />}
                  </Link>

                  {item.children && (
                    <div className="nav-dropdown-menu">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className={`nav-dropdown-link${pathname === sub.to ? ' active' : ''}`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <button
            type="button"
            className={`mobile-menu-toggle${mobileOpen ? ' open' : ''}`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        <nav className={`mobile-nav-drawer${mobileOpen ? ' open' : ''}`} aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item);
            const subOpen = openMobileSub === item.label;
            return (
              <div key={item.label}>
                <div className={`mobile-nav-row${active ? ' active' : ''}`}>
                  <Link to={item.to} style={{ flex: 1 }}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="mobile-sub-toggle"
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() => setOpenMobileSub(subOpen ? null : item.label)}
                    >
                      <ChevronDownSvg size={14} />
                    </button>
                  )}
                </div>
                {item.children && subOpen && (
                  <div>
                    {item.children.map((sub) => (
                      <Link key={sub.label} to={sub.to} className="mobile-sub-row">
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </header>
    </>
  );
}
