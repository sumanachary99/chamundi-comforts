import { HASANAMBA, PLACES, mapsLink, whatsappLink } from '../config/site';
import Photo from '../components/Photo';
import PlacePhoto from '../components/PlacePhoto';
import { PinIcon, WhatsAppIcon } from '../components/Icons';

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
              <a href={mapsLink(place.map)} target="_blank" rel="noopener noreferrer" aria-label={`${place.name} on Google Maps`}>
                <PlacePhoto place={place} sizes="(max-width: 720px) 100vw, 420px" />
              </a>
              <div>
                <p className="place-km">
                  {place.distance}, {place.drive}
                </p>
                <h3>
                  {place.name}: {place.what}
                </h3>
                <p>{place.body}</p>
                <p className="place-links">
                  <a href={mapsLink(place.map)} target="_blank" rel="noopener noreferrer">
                    <PinIcon />
                    Open in Google Maps
                  </a>
                  <a
                    href={`https://www.instagram.com/explore/tags/${place.instagramTag}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    See reels on Instagram
                  </a>
                </p>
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
              className="btn btn-brass"
              href={whatsappLink('Hello Chamundi Comforts, I would like to book a room for the Hasanamba festival.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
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
        kind="hills"
        title="Hills, forest and coffee country"
        intro="West of Hassan the Western Ghats begin. These are full-day outings on winding roads, so leave early and plan to be back before dark."
      />
    </>
  );
}
