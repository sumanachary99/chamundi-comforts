import { bookRoomLink, EXTRA_BED, HOTEL, HOTEL_SERVICES, IN_ROOM, ROOMS } from '../config/site';
import Photo from '../components/Photo';

export default function RoomsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Find the room that suits your stay</h1>
          <p>
            Explore our four comfortable room categories, thoughtfully designed to suit different travel needs and
            budgets. Choose from three air-conditioned options or our Non-AC room, each offering a clean, relaxing space
            to unwind.
          </p>
          <p>
            Check-in: {HOTEL.checkIn} | Check-out: {HOTEL.checkOut}
          </p>
          <p>
            Enjoy the convenience of a restaurant downstairs serving breakfast. {EXTRA_BED}
          </p>
        </div>
      </section>

      {ROOMS.map((room, i) => (
        <section key={room.id} id={room.id} className={`section room-detail${i % 2 ? ' is-flipped' : ''}`}>
          <div className="wrap room-detail-grid">
            <div className="room-photos">
              <Photo
                name={room.photos[0]}
                alt={room.alts[0]}
                cropFrom={room.cropFrom}
                sizes="(max-width: 900px) 100vw, 55vw"
                eager={i === 0}
              />
              <div className="room-thumbs">
                {room.photos.slice(1).map((photo, j) => (
                  <Photo key={photo} name={photo} alt={room.alts[j + 1]} sizes="(max-width: 900px) 33vw, 18vw" />
                ))}
              </div>
            </div>
            <div className="room-copy">
              <h2>{room.name}</h2>
              <p className="room-meta">{room.facts.join(' | ')}</p>
              {room.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <a
                className="btn btn-dark"
                href={bookRoomLink(room.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book this room
              </a>
            </div>
          </div>
        </section>
      ))}

      <section className="section comforts">
        <div className="wrap list-pair">
          <div>
            <h2>Thoughtful comforts in every room</h2>
            <ul className="tick-list">
              {IN_ROOM.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Facilities and guest services</h2>
            <ul className="tick-list">
              {HOTEL_SERVICES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="wrap offer">{HOTEL.directOffer}</p>
      </section>
    </>
  );
}
