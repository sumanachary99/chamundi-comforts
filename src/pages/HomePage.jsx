import { Link } from 'react-router-dom';
import {
  FAQ,
  HASANAMBA,
  HOME_STRIP,
  HOTEL,
  HOTEL_SERVICES,
  IN_ROOM,
  PLACES,
  ROOMS,
  STAY_FACTS,
  whatsappLink,
} from '../config/site';
import { GOOGLE_RATING } from '../config/googleReviews';
import HeroFilm from '../components/HeroFilm';
import Marquee from '../components/Marquee';
import Photo from '../components/Photo';
import heroWide from '../assets/photos/suite-wide.webp';
import heroTall from '../assets/photos/double-wardrobe.webp';
import PlacePhoto from '../components/PlacePhoto';
import Reviews from '../components/Reviews';
import { PhoneIcon, PinIcon, Stars, WhatsAppIcon } from '../components/Icons';

function TripList({ kind, children }) {
  return (
    <ol className="trip-list">
      {PLACES.filter((place) => place.kind === kind).map((place) => (
        <li key={place.id}>
          <Link to={`/explore#${place.id}`}>
            <PlacePhoto place={place} sizes="(max-width: 720px) 60vw, 280px" />
            <span className="trip-km">{place.distance}</span>
            <strong>{place.name}</strong>
            <span>{place.what}</span>
          </Link>
        </li>
      ))}
      {children}
    </ol>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <picture className="hero-photo">
          <source media="(max-width: 720px)" srcSet={heroTall} />
          <img
            src={heroWide}
            alt="A suite at Chamundi Comforts: king-size bed, two armchairs and warm cove lighting"
            width="1448"
            height="1086"
            fetchPriority="high"
          />
        </picture>
        <div className="wrap hero-copy">
          <p className="kannada" lang="kn">
            {HOTEL.nameKannada}
          </p>
          <h1>Temples by day. Comfort by night.</h1>
          <p className="hero-lede">
            A new hotel opposite Hassan’s KSRTC bus stand and a short auto ride from the railway station. Hasanamba
            Temple is about 1 km away; Belur and Halebidu are under an hour.
          </p>
          <div className="hero-actions">
            <a className="btn btn-dark" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Check availability
            </a>
            <a className="btn btn-ghost" href={HOTEL.phoneHref}>
              <PhoneIcon />
              Call {HOTEL.phoneDisplay}
            </a>
          </div>
          <a className="hero-rating" href={GOOGLE_RATING.profileUrl} target="_blank" rel="noopener noreferrer">
            <Stars count={5} label={`Rated ${GOOGLE_RATING.score} out of 5`} />
            <span>
              {GOOGLE_RATING.score} from {GOOGLE_RATING.total} Google reviews
            </span>
          </a>
        </div>
      </section>

      <dl className="wrap stay-facts">
        {STAY_FACTS.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="section" aria-labelledby="rooms-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="rooms-title">Four ways to stay</h2>
            <p>
              Every room comes with Wi-Fi and hot water round the clock, and the restaurant is downstairs. Pick the one
              that fits who you are travelling with.
            </p>
          </div>
          <div className="room-cards">
            {ROOMS.map((room) => (
              <Link key={room.id} to={`/rooms#${room.id}`} className="room-card">
                <Photo
                  name={room.photos[0]}
                  alt={room.alts[0]}
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 300px"
                />
                <span className="room-card-text">
                  <strong>{room.name}</strong>
                  <span>
                    {room.bed}. {room.sleeps}.
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <p className="offer">
            {HOTEL.directOffer}{' '}
            <a
              href={whatsappLink('Hello Chamundi Comforts, I would like the direct booking rate.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask for today’s rate
            </a>
          </p>
        </div>
      </section>

      <section className="hasanamba" aria-labelledby="hasanamba-title">
        <div className="wrap hasanamba-grid">
          <div className="hasanamba-photo">
            <Photo
              name="places/hasanamba-lit"
              alt="The entrance tower of Hasanamba Temple covered in lights for the festival"
              sizes="(max-width: 900px) 100vw, 40vw"
            />
            <p className="distance-tag">
              <PinIcon />
              {HASANAMBA.distance}
            </p>
          </div>
          <div>
            <h2 id="hasanamba-title">The temple that opens once a year is our neighbour</h2>
            <p className="hasanamba-lede">
              For a few days around Deepavali, lakhs of devotees come to Hassan for one darshan of Hasanamba. From our
              door it is a short auto ride, or a walk if you start before the queues do.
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
            <div className="hero-actions">
              <a
                className="btn btn-dark"
                href={whatsappLink('Hello Chamundi Comforts, I would like to book a room for the Hasanamba festival.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Ask about festival stays
              </a>
              <Link className="btn btn-ghost" to="/explore">
                More about Hasanamba
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="trips-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="trips-title">Hoysala country, an hour in any direction</h2>
            <p>
              Hassan sits in the middle of it all. Leave after breakfast, see a 900-year-old temple, and be back in your
              room before dinner.
            </p>
          </div>
          <TripList kind="heritage" />
        </div>
      </section>

      <section className="section hills" aria-labelledby="hills-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hills-title">And an hour west, the Ghats turn green</h2>
            <p>
              Past Sakleshpur the road climbs into coffee estates, grass hills and rainforest. Keep a day for it, and
              carry a jacket: it is cooler up there than in Hassan.
            </p>
          </div>
          <TripList kind="hills" />
        </div>
      </section>

      <section className="section hills" aria-labelledby="water-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="water-title">Two dams and a river, all within the hour</h2>
            <p>
              The Hemavathi and the Yagachi both run through this district. Go when the monsoon has filled them, from
              July to September, and you will see the dam gates open.
            </p>
          </div>
          <TripList kind="water">
            <li className="trip-ask">
              <a
                href={whatsappLink('Hello Chamundi Comforts, I would like to arrange a car and driver for a day trip.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>Want a car and driver?</strong>
                <span>Tell the front desk the evening before and we will arrange one for the day.</span>
                <span className="trip-ask-cta">
                  <WhatsAppIcon />
                  Ask on WhatsApp
                </span>
              </a>
            </li>
          </TripList>
        </div>
      </section>

      <section className="strip" aria-labelledby="strip-title">
        <div className="wrap strip-head">
          <h2 id="strip-title">A look inside</h2>
          <Link to="/gallery">See the full gallery</Link>
        </div>
        <Marquee
          className="photo-marquee"
          label="Photos of the hotel"
          items={HOME_STRIP}
          itemKey={(item) => item.photo}
          renderItem={(item) => <Photo name={item.photo} alt={item.alt} sizes="420px" />}
        />
      </section>

      <section className="section comforts" aria-labelledby="comforts-title">
        <div className="wrap comforts-grid">
          <div className="comforts-photos">
            <Photo
              name="photos/tea-corner"
              alt="Tea corner with a kettle, cups, bottled water and a tray of snacks"
              sizes="(max-width: 900px) 50vw, 300px"
            />
            <Photo
              name="photos/amenity-tray"
              alt="Chamundi Comforts toiletries on a tray beside the wash basin"
              sizes="(max-width: 900px) 50vw, 300px"
            />
          </div>
          <div>
            <h2 id="comforts-title">The small things are already in the room</h2>
            <p>
              Guests tell us it is the details they remember: a kettle and tea waiting on the desk, a spotless bathroom,
              someone at the front desk whatever time the bus gets in.
            </p>
            <div className="list-pair">
              <div>
                <h3>In every room</h3>
                <ul className="tick-list">
                  {IN_ROOM.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Around the hotel</h3>
                <ul className="tick-list">
                  {HOTEL_SERVICES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section faq" aria-labelledby="faq-title">
        <div className="wrap faq-grid">
          <div>
            <h2 id="faq-title">Before you book</h2>
            <p>The questions guests ask us most. For anything else, message the front desk on WhatsApp.</p>
          </div>
          <div className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section location" aria-labelledby="location-title">
        <div className="wrap location-grid">
          <div>
            <h2 id="location-title">Step off the bus or the train and you are here</h2>
            <p>
              We are opposite the new KSRTC bus stand, in Channapatna Housing Board Colony: close enough to walk with
              your bags. Hassan Junction railway station is a short auto ride away. And the street is quiet enough to
              sleep.
            </p>
            <address>
              {HOTEL.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <div className="hero-actions">
              <a className="btn btn-dark" href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
                <PinIcon />
                Get directions
              </a>
              <Link className="btn btn-outline" to="/contact">
                Send an enquiry
              </Link>
            </div>
          </div>
          <div className="location-visual">
            <HeroFilm />
            <iframe
              title="Map showing Chamundi Comforts in Hassan"
              src={HOTEL.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
