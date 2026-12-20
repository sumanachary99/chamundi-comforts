import { HOTEL, whatsappLink } from '../config/site';

/** Call and WhatsApp, pinned to the bottom of the screen on phones. */
export default function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={HOTEL.phoneHref}>
        Call
      </a>
      <a className="is-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        Book a stay
      </a>
    </div>
  );
}
