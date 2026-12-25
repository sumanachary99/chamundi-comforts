import { HASANAMBA, PLACES, mapsLink, whatsappLink } from '../config/site';
import InstagramPost, { InstagramFrame } from '../components/InstagramPost';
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
              {place.instagramFirst ? (
                <InstagramFrame id={place.instagramPost} placeName={place.name} />
              ) : place.photo ? (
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
                {place.photoNote && !place.instagramFirst ? <p className="photo-note">{place.photoNote}</p> : null}
                <div className="place-links">
                  <a href={mapsLink(place.map)} target="_blank" rel="noopener noreferrer">
                    <PinIcon />
                    Open in Google Maps
                  </a>
                  {place.instagramPost && !place.instagramFirst ? (
                    <InstagramPost id={place.instagramPost} placeName={place.name} />
                  ) : null}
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
              Most temples you can visit any day. Hasanamba you cannot. Her doors open for a few days each year
              around Deepavali, and in those days the whole town turns towards one street.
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

      <PlaceSection
        kind="heritage"
        title="Temples and old stone"
        intro="Distances are by road from Hassan town. The front desk can arrange a car and driver for any of these; tell us the evening before."
      />
      <PlaceSection
        kind="water"
        title="Dams and the Hemavathi"
        intro="The closest outings on this page. All three are at their best from July to September, when the monsoon has filled the reservoirs."
      />
      <PlaceSection
        kind="hills"
        title="Hills, forest and coffee country"
        intro="West of Hassan the Western Ghats begin. These are full-day outings on winding roads, so leave early and plan to be back before dark."
      />
    </>
  );
}
