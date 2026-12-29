import { HASANAMBA, PLACES, mapsLink, whatsappLink } from '../config/site';
import InstagramPost from '../components/InstagramPost';
import Photo from '../components/Photo';
import { PinIcon } from '../components/Icons';

function PlaceSection({ kind, title, intro }) {
  return (
    <section className={`section places-${kind}`} aria-labelledby={`${kind}-title`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${kind}-title`}>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="place-list">
          {PLACES.filter((place) => place.kind === kind).map((place) => (
            <article key={place.id} id={place.id} className="place">
              {place.photo ? (
                <a
                  href={mapsLink(place.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${place.name} on Google Maps`}
                >
                  <Photo
                    name={place.photo}
                    alt={place.alt}
                    cropFrom={place.cropFrom}
                    sizes="(max-width: 720px) 100vw, 420px"
                  />
                </a>
              ) : (
                <iframe
                  className="place-map"
                  title={`Satellite map of ${place.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(place.map)}&t=k&z=15&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
              <div>
                <h3>
                  {place.name}: {place.what}
                </h3>
                <p className="place-km">
                  {place.distance}, {place.drive}
                </p>
                <p>{place.body}</p>
                {place.photoNote ? <p className="photo-note">{place.photoNote}</p> : null}
                <div className="place-links">
                  <a href={mapsLink(place.map)} target="_blank" rel="noopener noreferrer">
                    <PinIcon />
                    Open in Google Maps
                  </a>
                  {place.instagramPost ? <InstagramPost id={place.instagramPost} placeName={place.name} /> : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExplorePage() {
  return (
    <>
      <section className="hasanamba hasanamba-page" aria-labelledby="hasanamba-title">
        <div className="wrap hasanamba-grid">
          <div className="hasanamba-photo">
            <Photo
              name="places/hasanamba-front"
              alt="The entrance tower of Hasanamba Temple in Hassan"
              sizes="(max-width: 900px) 100vw, 40vw"
              eager
            />
            <p className="distance-tag">
              <PinIcon />
              {HASANAMBA.distance}
            </p>
          </div>
          <div>
            <h1 id="hasanamba-title">Hasanamba, the goddess Hassan is named after</h1>
            <p className="hasanamba-lede">
              Most temples welcome devotees throughout the year, but Hasanamba Temple is truly unique. Its doors open
              for just a few days each year during Deepavali, attracting devotees from far and wide. During this
              special period, the whole town turns its attention towards one sacred street.
            </p>
            <ul className="fact-list">
              {HASANAMBA.facts.map((fact) => (
                <li key={fact.title}>
                  <strong>{fact.title}</strong>
                  <span>{fact.body}</span>
                </li>
              ))}
            </ul>
            <p className="hasanamba-note">{HASANAMBA.note}</p>
            <a
              className="btn btn-dark"
              href={whatsappLink('Hello Chamundi Comforts, I would like to book a room for the Hasanamba festival.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about festival stays
            </a>
          </div>
        </div>
      </section>

      <div id="places">
        <PlaceSection
          kind="heritage"
          title="Historic places around Hassan"
          intro="Hassan is surrounded by centuries-old temples, a star-shaped fort and a church that rises from the water. Each one is about an hour or less from the hotel, so you can set out in the morning and return in time for dinner."
        />
      </div>
      <PlaceSection
        kind="water"
        title="Dams, waterfalls and rivers"
        intro="The Hemavathi and Yagachi rivers both flow through Hassan district, and most of these places are less than an hour away. Visit between July and September, when the monsoon has filled the reservoirs, to see them at their best."
      />
      <PlaceSection
        kind="hills"
        title="Hills, forest and coffee country"
        intro="West of Hassan, the landscape gradually gives way to the scenic Western Ghats, with lush green hills, dense forests, winding roads and sprawling coffee plantations. These destinations are ideal for full-day excursions. Start early to make the most of your journey and plan your return before sunset."
      />

      <section className="section places-car" aria-labelledby="car-title">
        <div className="wrap offer">
          <div>
            <h2 id="car-title">Want a car and driver?</h2>
            <p>Let the front desk know the evening before, and we will arrange one for the day.</p>
          </div>
          <a
            className="btn btn-dark"
            href={whatsappLink('Hello Chamundi Comforts, I would like to arrange a car and driver for a day trip.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Arrange a car
          </a>
        </div>
      </section>
    </>
  );
}
