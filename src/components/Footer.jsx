import { Link } from 'react-router-dom';
import { HOTEL, NAV, PHOTO_CREDITS, whatsappLink } from '../config/site';
import logo from '../assets/logo.webp';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="jaali" aria-hidden="true" />
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src={logo} alt={HOTEL.name} width="775" height="322" loading="lazy" />
          <p className="kannada" lang="kn">
            {HOTEL.nameKannada}
          </p>
          <p className="footer-tag">{HOTEL.tagline}</p>
        </div>

        <div>
          <h2>Find us</h2>
          <address>
            {HOTEL.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>

        <div>
          <h2>Talk to us</h2>
          <a href={HOTEL.phoneHref}>{HOTEL.phoneDisplay}</a>
          <a href={HOTEL.landlineHref}>{HOTEL.landlineDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
          <a href={HOTEL.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>

        <nav aria-label="Footer">
          <h2>Pages</h2>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="wrap footer-base">
        <p>
          © {new Date().getFullYear()} {HOTEL.name}, Hassan. Check-in {HOTEL.checkIn}, check-out {HOTEL.checkOut}.
        </p>
        <details>
          <summary>Photo credits</summary>
          <p>
            Hotel photographs and film belong to {HOTEL.name}. These photographs of nearby places are from Wikimedia
            Commons and Flickr, some cropped or colour-corrected:{' '}
            {PHOTO_CREDITS.map((c, i) => (
              <span key={c.subject}>
                {c.subject} by {c.author} ({c.licence}){i < PHOTO_CREDITS.length - 1 ? '; ' : '.'}
              </span>
            ))}
          </p>
        </details>
      </div>
    </footer>
  );
}
