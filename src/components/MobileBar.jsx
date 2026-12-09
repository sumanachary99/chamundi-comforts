import { HOTEL, whatsappLink } from '../config/site';
import { PhoneIcon, WhatsAppIcon } from './Icons';

/** Call and WhatsApp, pinned to the bottom of the screen on phones. */
export default function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={HOTEL.phoneHref}>
        <PhoneIcon />
        Call the hotel
      </a>
      <a className="is-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Book on WhatsApp
      </a>
    </div>
  );
}
