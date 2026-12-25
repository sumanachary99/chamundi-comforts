import { useState } from 'react';

/** Instagram's own embed of one public post, with its creator's name on it. */
export function InstagramFrame({ id, placeName }) {
  return (
    <iframe
      className="insta-frame"
      title={`An Instagram post about ${placeName}`}
      src={`https://www.instagram.com/p/${id}/embed/`}
      loading="lazy"
    />
  );
}

/**
 * A traveller's Instagram post, played inside the page through Instagram's own
 * embed, so the creator stays credited. Nothing is requested from Instagram
 * until the visitor asks to see it.
 */
export default function InstagramPost({ id, placeName }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="insta-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide the Instagram post' : `See ${placeName} on Instagram`}
      </button>
      {open ? <InstagramFrame id={id} placeName={placeName} /> : null}
    </>
  );
}
