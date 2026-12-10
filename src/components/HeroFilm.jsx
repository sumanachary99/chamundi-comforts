import { useEffect, useRef, useState } from 'react';
import film from '../assets/video/hero.mp4';
import poster from '../assets/video/hero-poster.webp';

/**
 * An 18-second silent walk through the hotel. The poster paints at once; the
 * 2.5 MB film is only requested after the page has finished loading, and not
 * at all for visitors who ask for reduced motion or are on data-saver.
 */
export default function HeroFilm() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection?.saveData;
    if (reduced || saveData) return undefined;

    const start = () => setAllowed(true);
    if (document.readyState === 'complete') {
      start();
      return undefined;
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!allowed) return;
    ref.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [allowed]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="hero-film">
      <video
        ref={ref}
        src={allowed ? film : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        width="720"
        height="1280"
        aria-label="A walk through Chamundi Comforts: the entrance at night, a guest room, the reception and the lobby"
      />
      {allowed ? (
        <button type="button" className="film-toggle" onClick={toggle}>
          {playing ? 'Pause film' : 'Play film'}
        </button>
      ) : null}
    </div>
  );
}
