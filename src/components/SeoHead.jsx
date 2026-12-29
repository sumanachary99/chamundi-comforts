import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FAQ, HOTEL } from '../config/site';
import { GOOGLE_RATING } from '../config/googleReviews';

const PAGE_SEO = {
  '/': {
    title: 'Chamundi Comforts | Hotel near Hasanamba Temple and KSRTC Bus Stand, Hassan',
    description:
      'Comfort for every journey. Convenience for every stay. A comfortable hotel opposite the KSRTC bus stand in Hassan, with four room categories and an in-house restaurant, rated 4.6 on Google.',
  },
  '/rooms': {
    title: 'Rooms and suites in Hassan | Chamundi Comforts',
    description:
      'AC and Non-AC double rooms, family rooms and a suite with bathtub in Hassan, with smart TV, hot water and an in-house restaurant.',
  },
  '/explore': {
    title: 'Hasanamba Temple, Belur and Halebidu from Hassan | Chamundi Comforts',
    description:
      'Stay about 1 km from Hasanamba Temple. Belur, Halebidu, Shravanabelagola and Shettihalli are all within an hour of the hotel.',
  },
  '/gallery': {
    title: 'Photos of Chamundi Comforts, Hassan',
    description: 'See the rooms, lobby and details of Chamundi Comforts in Hassan.',
  },
  '/contact': {
    title: 'Book a room | Chamundi Comforts, Hassan',
    description:
      'Check availability on WhatsApp or call +91 99801 53700. Opposite the new KSRTC bus stand, Hassan.',
  },
};

function hotelSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: HOTEL.name,
    telephone: `+${HOTEL.whatsappNumber}`,
    email: HOTEL.email,
    checkinTime: '12:00',
    checkoutTime: '11:00',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Channapatna Housing Board Colony, opposite KSRTC Bus Stand',
      addressLocality: 'Hassan',
      addressRegion: 'Karnataka',
      postalCode: '573201',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: HOTEL.geo.lat, longitude: HOTEL.geo.lng },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: GOOGLE_RATING.score,
      reviewCount: GOOGLE_RATING.total,
    },
    hasMap: HOTEL.mapsUrl,
    sameAs: [HOTEL.instagram],
  };
}

function setMeta(key, attr, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/**
 * Keeps the title, description and social card in step with the current
 * route. Nothing else does: without this every page reports the home page's
 * title to search engines and link previews.
 */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = PAGE_SEO[pathname] || PAGE_SEO['/'];
    document.title = seo.title;
    setMeta('description', 'name', seo.description);
    setMeta('og:title', 'property', seo.title);
    setMeta('og:description', 'property', seo.description);
    setMeta('og:url', 'property', window.location.href);
  }, [pathname]);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    };
    script.textContent = JSON.stringify([hotelSchema(), faqSchema]);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return null;
}
