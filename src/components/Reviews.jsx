import { GOOGLE_RATING, REVIEWS } from '../config/googleReviews';
import { Stars } from './Icons';
import Marquee from './Marquee';

/** "Rajesh Acharya Dolpady" becomes "RD": first and last name only. */
function initials(name) {
  const words = name.split(' ');
  return words[0][0] + words[words.length - 1][0];
}

/** The Google rating beside a slowly moving row of real reviews. */
export default function Reviews() {
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="wrap reviews-grid">
        <div className="rating-panel">
          <h2 id="reviews-title">What guests say</h2>
          <p className="rating-score">
            <span>{GOOGLE_RATING.score}</span> out of 5
          </p>
          <Stars count={GOOGLE_RATING.score} label={`Rated ${GOOGLE_RATING.score} out of 5`} />
          <p className="rating-meta">
            From {GOOGLE_RATING.total} Google reviews, as of {GOOGLE_RATING.lastSynced}.
          </p>
          <a href={GOOGLE_RATING.profileUrl} target="_blank" rel="noopener noreferrer">
            Read all reviews on Google
          </a>
        </div>

        <Marquee
          className="review-marquee"
          label="Guest reviews"
          speed={26}
          items={REVIEWS}
          itemKey={(r) => r.id}
          renderItem={(r) => (
            <figure className="review-card">
              <Stars count={r.rating} />
              <blockquote>{r.text}</blockquote>
              <figcaption className="review-who">
                <span className="review-badge" aria-hidden="true">
                  {initials(r.name)}
                </span>
                <span>
                  <strong>{r.name}</strong>
                  <small>
                    {r.trip ? `${r.trip}, ` : ''}
                    {r.when}
                  </small>
                </span>
              </figcaption>
            </figure>
          )}
        />
      </div>
    </section>
  );
}
