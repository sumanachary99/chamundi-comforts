import { HASANAMBA, PLACES, whatsappLink } from '../config/site';
import Photo from '../components/Photo';
import { PinIcon, WhatsAppIcon } from '../components/Icons';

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

      <section className="section" aria-labelledby="nearby-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="nearby-title">Day trips from the hotel</h2>
            <p>
              Distances are by road from Hassan town. The front desk can arrange a car and driver for any of these;
              tell us the evening before.
            </p>
          </div>
          <div className="place-list">
            {PLACES.map((place) => (
              <article key={place.id} id={place.id} className="place">
                <Photo name={place.photo} alt={place.alt} cropFrom={place.cropFrom} sizes="(max-width: 720px) 100vw, 420px" />
                <div>
                  <p className="place-km">
                    {place.distance}, {place.drive}
                  </p>
                  <h3>
                    {place.name}: {place.what}
                  </h3>
                  <p>{place.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
