import { useEffect, useRef, useState } from 'react';

// How long the row waits after the reader lets go before it moves again.
const RESUME_MS = 2500;

/**
 * A row of cards that drifts sideways on its own and loops without a seam.
 * It is a real scroll container, so the reader can also swipe it, drag it with
 * a mouse, or use the arrow buttons; it holds still while they hover, focus or
 * touch it. With "reduce motion" switched on it never moves by itself.
 *
 * `renderItem(item, isCopy)` draws one card. The loop needs a second copy of
 * the cards, hidden from screen readers; make any button or link in that copy
 * unfocusable (`tabIndex={isCopy ? -1 : undefined}`).
 */
export default function Marquee({ items, itemKey, renderItem, label, speed = 32, className = '' }) {
  const [moves] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const scroller = useRef(null);
  const hovered = useRef(false);
  const focused = useRef(false);
  const drag = useRef(null);
  const holdUntil = useRef(0);

  useEffect(() => {
    if (!moves) return undefined;
    const el = scroller.current;
    let frame = 0;
    let last = 0;
    let position = el.scrollLeft;

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const elapsed = Math.min(now - last, 100);
      last = now;
      const loop = el.firstElementChild.offsetWidth;

      if (hovered.current || focused.current || drag.current || now < holdUntil.current) {
        // The reader is in charge. Only keep them inside the loop.
        if (el.scrollLeft >= loop) el.scrollLeft -= loop;
        else if (el.scrollLeft <= 0) el.scrollLeft += loop;
        position = el.scrollLeft;
        return;
      }
      position = (position + (speed * elapsed) / 1000) % loop;
      el.scrollLeft = position;
    };

    // Run only while the row is on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [moves, speed]);

  const holdForAWhile = () => {
    holdUntil.current = performance.now() + RESUME_MS;
  };

  const onPointerDown = (e) => {
    holdUntil.current = Infinity;
    if (e.pointerType === 'mouse' && e.button === 0) {
      drag.current = { startX: e.clientX, startLeft: scroller.current.scrollLeft, moved: false };
    }
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      // Capturing the pointer also stops the card under it from being clicked.
      scroller.current.setPointerCapture(e.pointerId);
      scroller.current.classList.add('is-dragging');
    }
    if (d.moved) scroller.current.scrollLeft = d.startLeft - dx;
  };

  const onPointerEnd = () => {
    drag.current = null;
    scroller.current.classList.remove('is-dragging');
    holdForAWhile();
  };

  const nudge = (direction) => {
    const el = scroller.current;
    holdForAWhile();
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: moves ? 'smooth' : 'auto' });
  };

  const copy = (isCopy) => (
    <ul className="marquee-set" aria-hidden={isCopy || undefined}>
      {items.map((item) => (
        <li key={itemKey(item)}>{renderItem(item, isCopy)}</li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee ${className}`} role="group" aria-label={label}>
      <div
        ref={scroller}
        className="marquee-scroller"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') hovered.current = true;
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        onFocus={() => {
          focused.current = true;
        }}
        onBlur={() => {
          focused.current = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onWheel={holdForAWhile}
      >
        {copy(false)}
        {moves ? copy(true) : null}
      </div>
      <div className="marquee-nav">
        <button type="button" onClick={() => nudge(-1)} aria-label="Scroll back">
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" onClick={() => nudge(1)} aria-label="Scroll forward">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
