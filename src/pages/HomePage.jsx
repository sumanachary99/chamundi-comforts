import { Link } from 'react-router-dom';
import {
  bookRoomLink,
  EXTRA_BED,
  FAQ,
  HASANAMBA,
  HOME_STRIP,
  HOTEL,
  HOTEL_SERVICES,
  IN_ROOM,
  ROOMS,
  STAY_FACTS,
  whatsappLink,
} from '../config/site';
import { GOOGLE_RATING } from '../config/googleReviews';
import ContactDetails from '../components/ContactDetails';
import EnquiryForm from '../components/EnquiryForm';
import HeroFilm from '../components/HeroFilm';
import Marquee from '../components/Marquee';
import Photo from '../components/Photo';
import heroWide from '../assets/photos/suite-hero.webp';
import Reviews from '../components/Reviews';
import { PinIcon, Stars } from '../components/Icons';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={heroWide}
          alt="A suite at Chamundi Comforts: king-size bed, two armchairs and warm cove lighting"
          width="1404"
          height="1086"
          fetchPriority="high"
        />
        <div className="hero-copy">
          <p className="kannada" lang="kn">
            {HOTEL.nameKannada}
          </p>
          <h1>
            {HOTEL.tagline[0]} <br />
            {HOTEL.tagline[1]}
          </h1>
          <p className="hero-lede">
            Whether you are travelling with family, exploring nearby destinations or taking a break on a long road
            journey, {HOTEL.name} offers a comfortable and convenient place to stay in Hassan.
          </p>
          <div className="hero-actions">
            <a className="btn btn-dark" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Check availability
            </a>
            <a className="hero-call" href={HOTEL.phoneHref}>
              Call {HOTEL.phoneDisplay}
            </a>
          </div>
          <a className="hero-rating" href={GOOGLE_RATING.profileUrl} target="_blank" rel="noopener noreferrer">
            <Stars count={GOOGLE_RATING.score} label={`Rated ${GOOGLE_RATING.score} out of 5`} />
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
            <h2 id="rooms-title">Four thoughtfully designed room categories</h2>
            <p>
              Choose from Double, Family, Suite and Non-AC rooms to suit your travel needs and budget. Enjoy essential
              comforts including air conditioning and free Wi-Fi (except in Non-AC rooms), Smart TV, 24-hour hot water,
              fresh bed linen and towels, tea and coffee facilities, bottled water and complimentary toiletries.{' '}
              {EXTRA_BED}
            </p>
          </div>
          <div className="room-cards">
            {ROOMS.map((room) => (
              <div key={room.id} className="room-card">
                <Link to={`/rooms#${room.id}`} className="room-card-link">
                  <Photo
                    name={room.photos[0]}
                    alt={room.alts[0]}
                    cropFrom={room.cropFrom}
                    sizes="(max-width: 1260px) 48vw, 580px"
                  />
                  <span className="room-card-text">
                    <strong>{room.name}</strong>
                    <span>{room.facts.join(' | ')}</span>
                  </span>
                </Link>
                <a className="btn btn-dark" href={bookRoomLink(room.name)} target="_blank" rel="noopener noreferrer">
                  Book this room
                </a>
              </div>
            ))}
          </div>
          <div className="offer">
            <p>{HOTEL.directOffer}</p>
            <a
              href={whatsappLink('Hello Chamundi Comforts, I would like the direct booking rate.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask for today’s rate
            </a>
          </div>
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
          renderItem={(item) => <Photo name={item.photo} alt={item.alt} sizes="(max-width: 720px) 84vw, 720px" />}
        />
      </section>

      <section className="section comforts" aria-labelledby="comforts-title">
        <div className="wrap comforts-grid">
          <div className="comforts-photos">
            <Photo
              name="photos/tea-corner"
              alt="Tea corner with a kettle, cups, bottled water and a tray of snacks"
              sizes="(max-width: 900px) 50vw, 500px"
            />
            <Photo
              name="photos/amenity-tray"
              alt="Chamundi Comforts toiletries on a tray beside the wash basin"
              sizes="(max-width: 900px) 50vw, 500px"
            />
          </div>
          <div>
            <h2 id="comforts-title">The small things are already in the room</h2>
            <p>
              Guests tell us it is the details they remember: a kettle and tea waiting on the desk, a spotless bathroom,
              and someone at the front desk to welcome you at any hour, day or night.
            </p>
            <div className="list-pair">
              <div>
                <h3>Thoughtful comforts in every room</h3>
                <ul className="tick-list">
                  {IN_ROOM.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Facilities and guest services</h3>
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
            <h2 id="faq-title">Planning your stay</h2>
            <p>
              Find answers to common questions about your stay at {HOTEL.name}. Need more information? Our front desk
              team is just a WhatsApp message away and will be happy to help.
            </p>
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
            <h2 id="location-title">Right opposite the KSRTC bus stand</h2>
            <p>
              We are in Channapatna Housing Board Colony, close enough to the bus stand to walk with your bags. Hassan
              Junction railway station is a short auto ride away, and our street is quiet, so you can sleep well.
            </p>
            <p>
              We are an ideal overnight stop for travellers on the Bengaluru–Mangaluru route and those heading towards
              Chikkamagaluru, Dharmasthala or Kukke Subramanya. Rest comfortably, recharge and continue your journey
              refreshed.
            </p>
            <address>
              {HOTEL.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <div className="hero-actions">
              <a className="btn btn-dark" href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
                Get directions
              </a>
              <Link className="btn btn-outline" to="#book">
                Book a room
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
              door, it is a short auto ride, or a walk if you start before the queues do.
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
            <p className="hasanamba-note">
              {HOTEL.name} also makes a great base for exploring the region: the historic temples of Belur and Halebidu
              are less than an hour’s drive away. Stay comfortable. Travel happy. Explore more.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-dark"
                href={whatsappLink('Hello Chamundi Comforts, I would like to book a room for the Hasanamba festival.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask about festival stays
              </a>
              <Link className="btn btn-ghost" to="/explore#places">
                Explore more places around Hassan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="book" aria-labelledby="book-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="book-title">Book a room</h2>
            <p>Tell us your dates and we will reply on WhatsApp with availability and the rate.</p>
          </div>
          <div className="contact-grid">
            <EnquiryForm />
            <ContactDetails />
          </div>
        </div>
      </section>
    </>
  );
}
