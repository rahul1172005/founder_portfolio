import React, { useEffect } from 'react';

export default function Lightbox({ photos, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  if (currentIndex === null || !photos[currentIndex]) return null;
  const photo = photos[currentIndex];

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button type="button" className="lightbox-close" aria-label="Close lightbox" onClick={onClose}>
        ✕
      </button>

      <button
        type="button"
        className="lightbox-nav"
        style={{ left: 20 }}
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
      >
        ‹
      </button>

      <div onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
        <img src={photo.src} alt={photo.alt} className="lightbox-img" />
        <div style={{ color: '#dddddd', fontSize: 13, marginTop: 10 }}>
          {photo.alt} ({currentIndex + 1} / {photos.length})
        </div>
      </div>

      <button
        type="button"
        className="lightbox-nav"
        style={{ right: 20 }}
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
      >
        ›
      </button>
    </div>
  );
}
