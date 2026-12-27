import { HOTEL, whatsappLink } from '../config/site';
import { PhoneIcon, WhatsAppIcon } from './Icons';

/**
 * Call and WhatsApp, on screen at all times: two round buttons in the corner on
 * larger screens, a bar along the bottom on phones.
 */
export default function QuickContact() {
  return (
    <div className="quick-contact">
      <a className="is-call" href={HOTEL.phoneHref}>
        <PhoneIcon />
        <span>Call us</span>
      </a>
      <a className="is-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
