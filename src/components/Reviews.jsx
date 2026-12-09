import { GOOGLE_RATING, REVIEWS } from '../config/googleReviews';
import { Stars } from './Icons';

/** The Google rating beside a row of real reviews the reader scrolls by hand. */
export default function Reviews() {
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="wrap reviews-grid">
        <div className="rating-panel">
          <h2 id="reviews-title">What guests say</h2>
          <p className="rating-score">
            <span>{GOOGLE_RATING.score}</span> out of 5
          </p>
          <Stars count={5} label={`Rated ${GOOGLE_RATING.score} out of 5`} />
          <p className="rating-meta">
            From {GOOGLE_RATING.total} Google reviews, as of {GOOGLE_RATING.lastSynced}.
          </p>
          <a href={GOOGLE_RATING.profileUrl} target="_blank" rel="noopener noreferrer">
            Read all reviews on Google
          </a>
        </div>

        <ul className="review-row" tabIndex={0} aria-label="Guest reviews, scroll sideways for more">
          {REVIEWS.map((r) => (
            <li key={r.id} className="review-card">
              <Stars count={r.rating} />
              <blockquote>{r.text}</blockquote>
              <p className="review-who">
                <span className="monogram" aria-hidden="true">
                  {r.name[0]}
                </span>
                <span>
                  <strong>{r.name}</strong>
                  <small>
                    {r.trip ? `${r.trip}, ` : ''}
                    {r.when}
                  </small>
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
