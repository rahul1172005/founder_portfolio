import React, { useState, useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BLOG_ARCHIVE_POSTS } from '../data/siteData';
import { SearchGlassSvg } from '../components/Icons';

const SIDEBAR_CATEGORIES = [
  { label: 'Events', to: '/events/' },
  { label: 'Home Post', to: '/namans-blog/' },
  { label: 'Inspiration', to: '/category/inspiration/' },
  { label: 'Meditation camps and groups', to: '/category/meditation-camps-and-groups/' },
  { label: 'Meditations', to: '/category/meditations/' },
  {
    label: 'Osho Meditation Centers',
    to: '/osho-meditation-centers-in-india/',
    children: ['Gujrat', 'Himachal Pradesh', 'Nepal', 'Punjab', 'Siliguri', 'Uttar Pradesh', 'Uttarakhand'],
  },
  { label: 'Osho on Topics', to: '/category/osho-on-topics/' },
  { label: 'Osho Quotes', to: '/osho-says/' },
  { label: 'Other', to: '/category/other/' },
  { label: 'Sharing', to: '/category/sharing/' },
  { label: 'Teaching', to: '/category/teaching/' },
];

export default function BlogPage({ mode }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('s') || '';
  const [sideQuery, setSideQuery] = useState(initialQ);

  const heading = useMemo(() => {
    if (mode === 'osho-says') return 'Osho Says';
    if (mode === 'category' && slug) {
      return slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    }
    if (mode === 'tag' && slug) {
      return `Tag: ${slug.replace(/-/g, ' ').toUpperCase()}`;
    }
    return 'My Blog';
  }, [mode, slug]);

  const posts = useMemo(() => {
    let list = BLOG_ARCHIVE_POSTS;
    if (mode === 'osho-says') {
      list = list.filter((p) => p.category === 'Osho Quotes' || p.tags?.includes('OSHO SAYS'));
    } else if (mode === 'category' && slug) {
      const normalized = slug.toLowerCase();
      const matched = list.filter(
        (p) => p.category.toLowerCase().replace(/\s+/g, '-') === normalized
      );
      if (matched.length > 0) list = matched;
    } else if (mode === 'tag' && slug) {
      const normalized = slug.replace(/-/g, ' ').toUpperCase();
      const matched = list.filter((p) => p.tags?.includes(normalized));
      if (matched.length > 0) list = matched;
    }

    const q = (sideQuery || initialQ).trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [mode, slug, sideQuery, initialQ]);

  return (
    <main className="page-section">
      <h1 className="blog-page-h1">{heading}</h1>

      <div className="blog-archive-layout">
        <div>
          {posts.map((post) => (
            <article key={post.id} className="blog-feed-item">
              <Link to={post.slug} className="blog-feed-thumb">
                <img src={post.image} alt={post.title} />
              </Link>

              <div>
                <div style={{ fontSize: 12, color: '#999999', marginBottom: 8 }}>
                  <span>💬 {post.commentsCount ?? 0}</span>
                  <span style={{ margin: '0 8px' }}>/</span>
                  <span>{post.category}</span>
                </div>

                <h2 style={{ margin: '0 0 12px', fontSize: 22, fontWeight: 600, color: '#2b2b2b' }}>
                  <Link to={post.slug}>{post.title}</Link>
                </h2>

                <p style={{ margin: '0 0 16px', fontSize: 14, color: '#666666', lineHeight: 1.7 }}>
                  {post.excerpt}
                </p>

                <Link
                  to={post.slug}
                  style={{ display: 'inline-block', fontSize: 13, fontWeight: 700, color: '#222222', marginBottom: 14 }}
                >
                  Read more
                </Link>

                {post.tags && post.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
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
              </div>
            </article>
          ))}

          {posts.length === 0 && (
            <p style={{ color: '#666666' }}>No posts found matching your filter.</p>
          )}
        </div>

        <aside>
          <div className="blog-sidebar-search">
            <input
              id="blog-sidebar-search"
              name="blog-search"
              type="search"
              placeholder="Search .."
              value={sideQuery}
              onChange={(e) => setSideQuery(e.target.value)}
            />
            <SearchGlassSvg color="#777777" size={16} />
          </div>

          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#222222' }}>
            Post Categories
          </h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {SIDEBAR_CATEGORIES.map((cat) => (
              <li key={cat.label} style={{ marginBottom: 10 }}>
                <Link to={cat.to} style={{ fontSize: 14, color: '#666666' }}>
                  {cat.label}
                </Link>
                {cat.children && (
                  <ul style={{ listStyle: 'none', margin: '6px 0 6px 16px', padding: 0 }}>
                    {cat.children.map((region) => (
                      <li key={region} style={{ marginBottom: 5 }}>
                        <Link
                          to="/osho-meditation-centers-in-india/"
                          style={{ fontSize: 13, color: '#777777' }}
                        >
                          {region}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}
