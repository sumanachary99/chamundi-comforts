import { HOTEL, whatsappLink } from '../config/site';
import { GOOGLE_RATING } from '../config/googleReviews';
import EnquiryForm from '../components/EnquiryForm';
import { PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons';

export default function ContactPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Book a room</h1>
          <p>
            Tell us your dates and we will reply on WhatsApp with availability and the rate. Or call: the front
            desk answers at any hour.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <EnquiryForm />

          <div className="contact-info">
            <h2>Reach the front desk</h2>
            <ul className="contact-list">
              <li>
                <PhoneIcon />
                <span>
                  <a href={HOTEL.phoneHref}>{HOTEL.phoneDisplay}</a>
                  <a href={HOTEL.landlineHref}>{HOTEL.landlineDisplay}</a>
                </span>
              </li>
              <li>
                <WhatsAppIcon />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Message us on WhatsApp
                </a>
              </li>
              <li>
                <PinIcon />
                <address>
                  {HOTEL.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <a href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Get directions
                  </a>
                </address>
              </li>
            </ul>
            <dl className="contact-times">
              <div>
                <dt>Check-in</dt>
                <dd>from {HOTEL.checkIn}</dd>
              </div>
              <div>
                <dt>Check-out</dt>
                <dd>by {HOTEL.checkOut}</dd>
              </div>
            </dl>
            <p>
              <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
            </p>
            <p>
              Stayed with us?{' '}
              <a href={GOOGLE_RATING.writeReviewUrl} target="_blank" rel="noopener noreferrer">
                Leave a review on Google
              </a>
            </p>
          </div>
        </div>
      </section>

      <iframe
        className="contact-map"
        title="Map showing Chamundi Comforts in Hassan"
        src={HOTEL.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  );
}
