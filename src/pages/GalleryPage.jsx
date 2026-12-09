import { useEffect, useRef, useState } from 'react';
import { GALLERY, GALLERY_GROUPS } from '../config/site';
import Marquee from '../components/Marquee';
import Photo from '../components/Photo';
import { photoUrl } from '../config/photoUrl';

// How long each photo stays up while the slideshow is playing.
const SLIDE_MS = 3500;

export default function GalleryPage() {
  const [openIndex, setOpenIndex] = useState(null);
  // The open photo moves on by itself, like a slideshow, unless the visitor asked for less motion.
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const swipeStart = useRef(null);
  const dialogRef = useRef(null);
  const current = openIndex === null ? null : GALLERY[openIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);

  const step = (delta) => setOpenIndex((i) => (i + delta + GALLERY.length) % GALLERY.length);

  useEffect(() => {
    if (openIndex === null) return undefined;
    const next = GALLERY[(openIndex + 1) % GALLERY.length];
    new Image().src = photoUrl(next.photo);
    if (!playing) return undefined;
    const timer = setTimeout(() => step(1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [openIndex, playing]);

  const onSwipeEnd = (e) => {
    const dx = e.clientX - swipeStart.current;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Gallery</h1>
          <p>
            Every photograph here was taken inside Chamundi Comforts. Nothing is a stock picture. Tap any photo to
            see it larger.
          </p>
        </div>
      </section>

      <div className="gallery">
        {GALLERY_GROUPS.map((group) => (
          <section key={group} className="gallery-band" aria-label={group}>
            <h2 className="wrap">{group}</h2>
            <Marquee
              className="photo-marquee"
              label={`${group} photos`}
              items={GALLERY.filter((item) => item.group === group)}
              itemKey={(item) => item.photo}
              renderItem={(item, isCopy) => (
                <button
                  type="button"
                  tabIndex={isCopy ? -1 : undefined}
                  onClick={() => setOpenIndex(GALLERY.indexOf(item))}
                  aria-label={`View larger: ${item.alt}`}
                >
                  <Photo name={item.photo} alt={item.alt} sizes="420px" />
                </button>
              )}
            />
          </section>
        ))}
      </div>

      <dialog ref={dialogRef} className="lightbox" onClose={() => setOpenIndex(null)} onKeyDown={onKeyDown}>
        {current ? (
          <>
            <img
              key={current.photo}
              src={photoUrl(current.photo)}
              alt={current.alt}
              draggable={false}
              onPointerDown={(e) => {
                swipeStart.current = e.clientX;
              }}
              onPointerUp={onSwipeEnd}
            />
            <p>
              {current.alt}
              <span className="lightbox-count">
                {openIndex + 1} of {GALLERY.length}
              </span>
            </p>
            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
                {playing ? 'Pause' : 'Play'}
              </button>
              <button type="button" onClick={() => setOpenIndex(null)}>
                Close
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
