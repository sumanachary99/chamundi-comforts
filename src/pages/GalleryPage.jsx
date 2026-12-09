import { useEffect, useRef, useState } from 'react';
import { GALLERY, GALLERY_GROUPS } from '../config/site';
import Photo from '../components/Photo';
import { photoUrl } from '../config/photoUrl';

export default function GalleryPage() {
  const [group, setGroup] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);
  const dialogRef = useRef(null);

  const shown = group === 'All' ? GALLERY : GALLERY.filter((item) => item.group === group);
  const current = openIndex === null ? null : shown[openIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);

  const step = (delta) => setOpenIndex((i) => (i + delta + shown.length) % shown.length);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Gallery</h1>
          <p>Every photograph here was taken inside Chamundi Comforts. Nothing is a stock picture.</p>
        </div>
      </section>

      <section className="section gallery">
        <div className="wrap">
          <div className="filter-row" role="group" aria-label="Show photos of">
            {GALLERY_GROUPS.map((name) => (
              <button
                key={name}
                type="button"
                className={name === group ? 'is-active' : ''}
                aria-pressed={name === group}
                onClick={() => setGroup(name)}
              >
                {name}
              </button>
            ))}
          </div>

          <ul className="gallery-grid">
            {shown.map((item, i) => (
              <li key={item.photo}>
                <button type="button" onClick={() => setOpenIndex(i)} aria-label={`View larger: ${item.alt}`}>
                  <Photo name={item.photo} alt={item.alt} sizes="(max-width: 720px) 50vw, (max-width: 1100px) 33vw, 300px" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <dialog ref={dialogRef} className="lightbox" onClose={() => setOpenIndex(null)} onKeyDown={onKeyDown}>
        {current ? (
          <>
            <img src={photoUrl(current.photo)} alt={current.alt} />
            <p>{current.alt}</p>
            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)}>
                Previous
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
