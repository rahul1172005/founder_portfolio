import React, { useState, useMemo } from 'react';
import { GALLERY_PHOTOS } from '../data/siteData';
import Lightbox from '../components/Lightbox';

const CATEGORIES = ['All', 'Meditation Camps', 'Nature', 'My Trips'];

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = useMemo(() => {
    if (activeCat === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCat);
  }, [activeCat]);

  return (
    <main className="page-section">
      <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
        <h2 className="coral-h2" style={{ marginBottom: 14 }}>
          Gallery
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: '#666666' }}>
          Welcome to my photograph&rsquo;s gallery, here are some photos from my traveling trips,
          meditation groups and other events.
        </p>
      </div>

      <div className="gallery-tabs" role="tablist" aria-label="Gallery Categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCat === cat}
            className={`gallery-tab-btn${activeCat === cat ? ' active' : ''}`}
            onClick={() => {
              setActiveCat(cat);
              setLightboxIdx(null);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-masonry">
        {filtered.map((photo, idx) => (
          <div
            key={photo.id}
            className="gallery-tile"
            onClick={() => setLightboxIdx(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setLightboxIdx(idx)}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </div>
        ))}
      </div>

      <Lightbox
        photos={filtered}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() => setLightboxIdx((prev) => (prev - 1 + filtered.length) % filtered.length)}
        onNext={() => setLightboxIdx((prev) => (prev + 1) % filtered.length)}
      />
    </main>
  );
}
