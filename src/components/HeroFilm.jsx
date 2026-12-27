import { useEffect, useRef, useState } from 'react';
import film from '../assets/video/hero.mp4';
import poster from '../assets/video/hero-poster.webp';

/**
 * A 42-second silent walk through the hotel, most of it in the rooms. The 5 MB
 * film is only requested when the visitor scrolls near it, and not at all for
 * visitors who ask for reduced motion or are on data-saver.
 */
export default function HeroFilm() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection?.saveData;
    if (reduced || saveData) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setAllowed(true);
        observer.disconnect();
      },
      { rootMargin: '600px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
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
        aria-label="A walk through Chamundi Comforts: the entrance and reception, then the double and family rooms, a washroom and the bathtub"
      />
      {allowed ? (
        <button type="button" className="film-toggle" onClick={toggle}>
          {playing ? 'Pause film' : 'Play film'}
        </button>
      ) : null}
    </div>
  );
}
