// Everything the hotel may want to change lives in this file: contact
// details, room copy, the amenity list, nearby places and the gallery.
// Pages only lay this content out.

export const HOTEL = {
  name: 'Chamundi Comforts',
  nameKannada: 'ಚಾಮುಂಡಿ ಕಂಫರ್ಟ್ಸ್',
  tagline: 'Temples by day. Comfort by night.',
  phoneDisplay: '+91 99801 53700',
  phoneHref: 'tel:+919980153700',
  landlineDisplay: '08172 200017',
  landlineHref: 'tel:+918172200017',
  // WhatsApp runs on the hotel's mobile number. Digits only, with country code.
  whatsappNumber: '919980153700',
  email: 'chamundicomforts@gmail.com',
  addressLines: [
    'Channapatna Housing Board Colony',
    'Opposite the new KSRTC Bus Stand',
    'Hassan, Karnataka 573201',
  ],
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
  geo: { lat: 12.9964886, lng: 76.1011588 },
  mapsUrl: 'https://maps.google.com/?cid=3913670194483576370',
  mapsEmbed:
    'https://www.google.com/maps?q=Chamundi+Comforts,+Hassan&ll=12.9964886,76.1011588&z=16&output=embed',
  instagram: 'https://www.instagram.com/chamundicomforts/',
  directOffer: 'Book direct with the hotel and get 10% off the room rate.',
};

export function whatsappLink(message) {
  const text = message || `Hello ${HOTEL.name}, I would like to check room availability.`;
  return `https://wa.me/${HOTEL.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const NAV = [
  { to: '/rooms', label: 'Rooms' },
  { to: '/explore', label: 'Hasanamba & nearby' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export const STAY_FACTS = [
  { label: 'Check-in', value: HOTEL.checkIn },
  { label: 'Check-out', value: HOTEL.checkOut },
  { label: 'Breakfast', value: 'Included' },
  { label: 'Front desk', value: 'Open 24 hours' },
  { label: 'Parking & Wi-Fi', value: 'Free' },
];

export const ROOMS = [
  {
    id: 'double',
    name: 'Double Room',
    sleeps: 'Sleeps 2',
    bed: 'One king-size bed',
    summary:
      'A quiet, air-conditioned room with a king-size bed, a full wardrobe and a writing desk by the window.',
    photos: ['photos/king-room', 'photos/king-room-wardrobe', 'photos/double-bed', 'photos/king-bed'],
    alts: [
      'Double room with a king-size bed, maroon runner and wooden headboard wall',
      'Double room showing the wardrobe, bedside shelf and window alcove',
      'Double bed made up with fresh towels',
      'King-size bed seen from the foot of the room',
    ],
  },
  {
    id: 'family',
    name: 'Family Room',
    sleeps: 'Sleeps 3 to 4',
    bed: 'Two beds, side by side',
    summary:
      'Two beds in one room, so parents and children, or friends travelling together, stay under one roof without booking twice.',
    photos: ['photos/twin-room-wide', 'photos/family-room', 'photos/twin-room', 'photos/family-room-wide'],
    alts: [
      'Family room with two beds side by side under a textured feature wall',
      'Family room with a double bed and a single bed',
      'Two beds made up with maroon runners and cushions',
      'Family room seen from the window, with the entrance beyond',
    ],
  },
  {
    id: 'suite',
    name: 'Suite Room',
    sleeps: 'Sleeps 2',
    bed: 'One king-size bed and a seating corner',
    summary:
      'Our largest room. There is space to sit and talk, a long desk for the kettle and your laptop, and room to spread out after a day of temples.',
    photos: ['photos/suite', 'photos/work-desk', 'photos/bathroom-tub', 'photos/room-tv'],
    alts: [
      'Suite room with a king-size bed, two armchairs, wardrobe and wall-mounted TV',
      'Leather chair at the in-room desk with kettle and water bottles',
      'Bathroom with a bathtub, rain shower and wash basin',
      'Wall-mounted TV and shelf opposite the bed',
    ],
  },
];

export const IN_ROOM = [
  'Air conditioning',
  'Free Wi-Fi',
  'LED TV',
  'Hot water, 24 hours',
  'Electric kettle with tea and coffee',
  'Bottled water and biscuits',
  'Fresh towels and toiletries',
  'Wardrobe and writing desk',
];

export const HOTEL_SERVICES = [
  'Complimentary breakfast',
  'In-house family restaurant',
  'Room service',
  'Front desk, 24 hours',
  'Lift to every floor',
  'Power backup',
  'Laundry service',
  'Free parking',
  'CCTV in common areas',
  'Cards and cash accepted',
];

export const HASANAMBA = {
  distance: 'About 1 km from the hotel',
  facts: [
    {
      title: 'Open only once a year',
      body: 'The doors of Hasanamba Temple open for a few days around Deepavali, in October or November. For the rest of the year the sanctum stays closed.',
    },
    {
      title: 'The lamp that waits',
      body: 'Devotees believe the ghee lamp lit before the doors close is still burning when they reopen a year later, with the flowers beside it still fresh.',
    },
    {
      title: 'The goddess who named the town',
      body: 'Hassan takes its name from Hasanamba. The temple dates to the 12th century, the age of the Hoysala kings.',
    },
  ],
  note: 'Rooms in Hassan fill up weeks ahead of the festival. Dates are announced each year by the temple administration, so message us early and we will hold a room for you.',
};

// Road distances from Hassan town, rounded.
export const PLACES = [
  {
    id: 'belur',
    name: 'Belur',
    what: 'Chennakeshava Temple',
    distance: '38 km',
    drive: 'about 50 minutes',
    body: 'A Hoysala temple that took over a century to finish. Every bracket figure on the outer wall is different. Give it two hours and a guide.',
    photo: 'places/belur',
    alt: 'Chennakeshava Temple at Belur, a Hoysala temple with a carved stone tower',
  },
  {
    id: 'halebidu',
    name: 'Halebidu',
    what: 'Hoysaleswara Temple',
    distance: '31 km',
    drive: 'about 45 minutes',
    body: 'The old Hoysala capital. The temple walls carry band after band of elephants, horses and scenes from the epics, all cut from soapstone.',
    photo: 'places/halebidu',
    alt: 'Hoysaleswara Temple at Halebidu with its star-shaped carved stone walls',
  },
  {
    id: 'shravanabelagola',
    name: 'Shravanabelagola',
    what: 'Gommateshwara statue',
    distance: '52 km',
    drive: 'about 1 hour',
    body: 'A 57-foot statue of Bahubali cut from a single rock in the 10th century. It stands at the top of some 600 steps, so start early, before the stone gets hot.',
    photo: 'places/shravanabelagola',
    cropFrom: 'top',
    alt: 'The monolithic Gommateshwara statue at Shravanabelagola',
  },
  {
    id: 'shettihalli',
    name: 'Shettihalli',
    what: 'Rosary Church',
    distance: '22 km',
    drive: 'about 35 minutes',
    body: 'A Gothic church from the 1860s that goes half under the Hemavathi backwaters every monsoon and stands on dry land again by summer.',
    photo: 'places/shettihalli',
    alt: 'The ruined Shettihalli Rosary Church beside the Hemavathi reservoir in the evening',
  },
  {
    id: 'manjarabad',
    name: 'Sakleshpur',
    what: 'Manjarabad Fort',
    distance: '45 km',
    drive: 'about 1 hour',
    body: 'An eight-pointed star fort built by Tipu Sultan above the coffee estates of the Western Ghats. Best on a clear morning.',
    photo: 'places/manjarabad',
    alt: 'The star-shaped Manjarabad Fort near Sakleshpur seen from above',
  },
];

export const GALLERY = [
  { photo: 'photos/suite', group: 'Rooms', alt: 'Suite room with king-size bed and two armchairs' },
  { photo: 'photos/king-room', group: 'Rooms', alt: 'Double room with king-size bed and maroon runner' },
  { photo: 'photos/twin-room-wide', group: 'Rooms', alt: 'Family room with two beds side by side' },
  { photo: 'photos/king-room-wardrobe', group: 'Rooms', alt: 'Double room with wardrobe and bedside shelf' },
  { photo: 'photos/family-room', group: 'Rooms', alt: 'Family room with a double and a single bed' },
  { photo: 'photos/double-bed', group: 'Rooms', alt: 'Double bed with fresh towels' },
  { photo: 'photos/twin-room', group: 'Rooms', alt: 'Two beds with maroon cushions' },
  { photo: 'photos/king-bed', group: 'Rooms', alt: 'King-size bed from the foot of the room' },
  { photo: 'photos/family-room-wide', group: 'Rooms', alt: 'Family room seen from the window' },
  { photo: 'photos/bathroom-tub', group: 'Rooms', alt: 'Bathroom with bathtub and rain shower' },
  { photo: 'photos/room-tv', group: 'Rooms', alt: 'Wall-mounted TV opposite the bed' },
  { photo: 'photos/reception', group: 'Lobby & reception', alt: 'Reception desk with a lattice front and the elephant emblem' },
  { photo: 'photos/lobby-lounge', group: 'Lobby & reception', alt: 'Lobby lounge with tan leather chairs under a wooden ceiling' },
  { photo: 'photos/lobby-wide', group: 'Lobby & reception', alt: 'Lobby seating area beside the reception desk' },
  { photo: 'photos/reception-emblem', group: 'Lobby & reception', alt: 'Reception desk with the gold elephant emblem lit above it' },
  { photo: 'photos/lobby-night', group: 'Lobby & reception', alt: 'Lobby at night looking out to the street' },
  { photo: 'photos/lounge-above', group: 'Lobby & reception', alt: 'Lounge chairs and spiral coffee table seen from above' },
  { photo: 'photos/corridor', group: 'Lobby & reception', alt: 'Guest floor corridor with warm strip lighting' },
  { photo: 'photos/chamundi-idol', group: 'Details', alt: 'Carved wooden idol of goddess Chamundeshwari with a flower urli' },
  { photo: 'photos/flower-urli', group: 'Details', alt: 'Brass urli filled with marigolds and roses' },
  { photo: 'photos/idol-full', group: 'Details', alt: 'Chamundeshwari idol at the hotel entrance' },
  { photo: 'photos/shrine', group: 'Details', alt: 'Decorated shrine with lamps and marigold garlands' },
  { photo: 'photos/welcome-tray', group: 'Details', alt: 'Welcome tray with tea, coffee, biscuits, fruit and water' },
  { photo: 'photos/work-desk', group: 'Details', alt: 'Leather chair at the in-room desk' },
  { photo: 'photos/towels', group: 'Details', alt: 'Folded towels on a freshly made bed' },
  { photo: 'photos/facade-night', group: 'The building', alt: 'Chamundi Comforts lit up at night' },
  { photo: 'photos/facade-day', group: 'The building', alt: 'Chamundi Comforts building in daylight' },
  { photo: 'photos/restaurant-front', group: 'The building', alt: 'The family restaurant on the ground floor at night' },
  { photo: 'photos/restaurant-door', group: 'The building', alt: 'Entrance to the in-house restaurant' },
];

// The filter buttons on the gallery page: 'All', then each group in the order it first appears.
export const GALLERY_GROUPS = ['All', ...new Set(GALLERY.map((item) => item.group))];

// Photos of places we did not take ourselves. All from Wikimedia Commons
// under the licence shown; the licence asks for this credit to be kept.
export const PHOTO_CREDITS = [
  { subject: 'Hasanamba Temple (front)', author: 'Kishore328', licence: 'CC0' },
  { subject: 'Hasanamba Temple', author: 'Dakshayini BK', licence: 'CC BY-SA 4.0' },
  { subject: 'Chennakeshava Temple, Belur', author: 'Dineshkannambadi', licence: 'CC BY-SA 3.0' },
  { subject: 'Hoysaleswara Temple, Halebidu', author: 'Rohit Sharma', licence: 'CC BY-SA 4.0' },
  { subject: 'Gommateshwara statue', author: 'Rohit14400', licence: 'CC BY-SA 4.0' },
  { subject: 'Shettihalli Rosary Church', author: 'Deepak TL', licence: 'CC BY-SA 4.0' },
  { subject: 'Manjarabad Fort', author: 'JakeerHussainVisuals', licence: 'CC BY-SA 4.0' },
];
