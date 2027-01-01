// Everything the hotel may want to change lives in this file: contact
// details, room copy, the amenity list, nearby places and the gallery.
// Pages only lay this content out.

export const HOTEL = {
  name: 'Chamundi Comforts',
  nameKannada: 'ಚಾಮುಂಡಿ ಕಂಫರ್ಟ್ಸ್',
  tagline: ['Comfort for every journey.', 'Convenience for every stay.'],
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
  directOffer:
    'Book directly with the hotel to enjoy 10% off the room tariff, along with flexible 24-hour check-in and check-out. Arrive at any hour and enjoy a full 24-hour stay from your check-in time.',
};

export function whatsappLink(message) {
  const text = message || `Hello ${HOTEL.name}, I would like to check room availability.`;
  return `https://wa.me/${HOTEL.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function bookRoomLink(roomName) {
  return whatsappLink(`Hello ${HOTEL.name}, I would like to check availability for a ${roomName}.`);
}

// A Google Maps link that finds a place by name.
export function mapsLink(placeName) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeName)}`;
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/explore', label: 'Places nearby' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export const STAY_FACTS = [
  { label: 'Check-in', value: HOTEL.checkIn },
  { label: 'Check-out', value: HOTEL.checkOut },
  { label: 'Restaurant', value: 'In the building' },
  { label: 'Bus stand', value: 'Across the road' },
  { label: 'Parking', value: 'Free' },
];

export const ROOMS = [
  {
    id: 'double',
    name: 'Double Room',
    facts: ['King-size bed', 'Ideal for 2 guests'],
    summary: [
      'Relax and recharge in our comfortable Double Room, ideal for couples, friends or solo travellers. Featuring a spacious king-size bed, inviting interiors and essential modern amenities, it offers a pleasant and restful environment after a long journey or a busy day.',
    ],
    // A tall photo in a wide frame: keep the whole bed in view, not the ceiling.
    cropFrom: '50% 88%',
    photos: ['photos/double-wardrobe', 'photos/double-bed', 'photos/room-tv', 'photos/bathroom'],
    alts: [
      'Double room with a king-size bed, a full wardrobe and a desk in the window alcove',
      'Double room bed with a maroon runner and fresh towels, and the air conditioner on the wall beside it',
      'Wall-mounted TV facing the bed, with the window alcove beyond',
      'Washroom with a wash basin, shower and towel rack',
    ],
  },
  {
    id: 'family',
    name: 'Family Room',
    facts: ['Two beds', 'Ideal for 3–4 guests'],
    summary: [
      'Enjoy quality time together in our spacious Family Room, designed to comfortably accommodate families and small groups. With two beds and ample sleeping space, it is an ideal choice for family holidays, sightseeing trips, family functions or an overnight stop during your journey.',
      'Everyone can relax and enjoy a comfortable stay under one roof.',
    ],
    photos: ['photos/twin-front', 'photos/family-room', 'photos/twin-room', 'photos/bathroom'],
    alts: [
      'Family room with two beds side by side under a lit feature wall',
      'Family room with a double bed and a single bed',
      'Two beds made up with maroon runners and cushions',
      'Washroom with a wash basin, shower and towel rack',
    ],
  },
  {
    id: 'suite',
    name: 'Suite Room',
    facts: ['King-size bed', 'Seating area', 'Bathtub', 'Ideal for 2 guests'],
    summary: [
      'Experience extra comfort and space in our Suite Room, the largest of our room categories. Featuring a king-size bed, a separate seating corner, a long work desk and a bathtub, it is perfect for guests looking for a little extra relaxation.',
      'Whether you are celebrating a special occasion or simply want a more spacious stay, our Suite Room offers a comfortable retreat.',
    ],
    photos: ['photos/suite-wide', 'photos/suite-bath', 'photos/work-desk', 'photos/tea-corner'],
    alts: [
      'Suite room with a king-size bed, two armchairs, wardrobe and wall-mounted TV',
      'Suite bathroom with a bathtub, rain shower and lit mirror',
      'Leather chair at the in-room desk with kettle and water bottles',
      'Kettle, cups, water bottles and snacks on the in-room desk',
    ],
  },
  {
    id: 'non-ac',
    name: 'Non-AC Room',
    facts: ['Queen-size bed', 'Ideal for 2 guests'],
    summary: [
      'Looking for a comfortable stay at an affordable price? Our Non-AC Room offers a clean and relaxing space with a queen-size bed and ceiling fan. Enjoy the same welcoming ambience and essential comforts as our other rooms, making it a practical choice for budget-conscious travellers.',
    ],
    photos: ['photos/non-ac-room', 'photos/tv-desk', 'photos/bathroom', 'photos/towels'],
    alts: [
      'Queen-size bed with a maroon runner, a ceiling fan, a desk with a kettle and a wall-mounted TV',
      'Wall-mounted TV beside the desk, with a kettle and a leather chair',
      'Washroom with a wash basin, shower and towel rack',
      'Folded towels on a freshly made bed with a maroon runner',
    ],
  },
];

export const EXTRA_BED = 'An extra bed can also be arranged in any room upon request, at an additional charge.';

export const IN_ROOM = [
  'Air conditioning (except Non-AC rooms)',
  'Free Wi-Fi (except Non-AC rooms)',
  'Smart TV',
  '24-hour hot water',
  'Electric kettle with tea and coffee',
  'Bottled water and biscuits',
  'Fresh towels and fresh bed linen',
  'Soap, shampoo, dental kit, shaving kit and comb',
  'Telephone to call reception',
  'Wardrobe and writing desk',
];

export const HOTEL_SERVICES = [
  'In-house family restaurant',
  'Room service',
  '24-hour front desk',
  'Lift to every floor',
  'Power backup',
  'Laundry service',
  'Free parking',
  'CCTV in common areas',
  'Cash and all digital payments',
  'Indian and international cards accepted',
];

// Questions guests ask before they book. Shown on the home page and given
// to search engines as an FAQ.
export const FAQ = [
  {
    q: 'Where is the hotel located?',
    a: 'In Channapatna Housing Board Colony, Hassan, opposite the new KSRTC bus stand. Hasanamba Temple is about 1 km away.',
  },
  {
    q: 'What types of rooms are available?',
    a: 'We have four room categories: Double Room (king-size bed, for 2 guests), Family Room (two beds, for 3–4 guests), Suite Room (king-size bed, seating area and bathtub, for 2 guests) and Non-AC Room (queen-size bed, for 2 guests).',
  },
  {
    q: 'Do you have both AC and Non-AC rooms?',
    a: 'Yes. Our Double, Family and Suite rooms are air-conditioned. We also have Non-AC rooms with a queen-size bed.',
  },
  {
    q: 'Do you have a room for a family or group of four?',
    a: 'Yes. Our Family Room has two beds side by side and is ideal for 3–4 guests.',
  },
  {
    q: 'Can an extra person stay in the room?',
    a: 'Yes. An extra person is allowed at an extra charge, along with an extra bed. Ask for it when you book.',
  },
  {
    q: 'Do you have rooms with a bathtub?',
    a: 'Yes. Our Suite Rooms have a private bathtub.',
  },
  {
    q: 'Do you have rooms with a balcony?',
    a: 'Yes, on request. Tell us when you book, so that we can keep a balcony room for you.',
  },
  {
    q: 'How far is the hotel from the bus stand and the railway station?',
    a: 'The new KSRTC bus stand, one of the largest in Karnataka, is just across the road, a short walk with your bags. Hassan Junction railway station is a short auto ride away.',
  },
  {
    q: 'How far is Hasanamba Temple?',
    a: 'About 1 km. It is a short auto ride, or a walk if you start early.',
  },
  {
    q: 'What are the check-in and check-out timings?',
    a: `Our standard check-in time is ${HOTEL.checkIn}, and check-out is by ${HOTEL.checkOut} the following day. Enjoy added flexibility when you book directly with ${HOTEL.name}! Benefit from our exclusive 24-hour stay policy: check in at any time and enjoy your room for a full 24 hours from your arrival time.`,
  },
  {
    q: 'What ID do I need at check-in?',
    a: 'Every adult guest needs an original government photo ID, such as an Aadhaar card, driving licence, voter ID or passport.',
  },
  {
    q: 'Are unmarried couples allowed?',
    a: 'Yes. Married and unmarried couples are both welcome, as long as each guest is 25 or older and carries a valid photo ID.',
  },
  {
    q: 'Is breakfast included in the room rate?',
    a: 'No, breakfast is chargeable. Our family restaurant on the ground floor serves it, and you pay for what you order.',
  },
  {
    q: 'Is outside food allowed?',
    a: 'Yes, you can bring in or order food from outside. Our family restaurant is also on the ground floor.',
  },
  {
    q: 'Is smoking allowed inside the room?',
    a: 'No. All our rooms are non-smoking rooms.',
  },
  {
    q: 'What toiletries do you provide?',
    a: 'Soap, shampoo, a dental kit, a shaving kit, a comb and a tissue roll, along with fresh towels.',
  },
  {
    q: 'Is a telephone available in every room?',
    a: 'Yes. Every room is equipped with a telephone, allowing you to conveniently contact our reception whenever you need assistance.',
  },
  {
    q: 'Does the hotel offer free parking?',
    a: 'Yes. Complimentary parking is available for all our guests, making your stay convenient and hassle-free.',
  },
  {
    q: 'How can I pay?',
    a: 'We accept cash, cards and all digital modes of payment. International cards are accepted too.',
  },
  {
    q: 'Do you take bulk bookings for a marriage or an event?',
    a: 'Yes. We take group bookings for marriages and other events, at a special price for the group. Send us your dates and the number of rooms.',
  },
  {
    q: 'Can you arrange a car for Belur, Halebidu or Sakleshpur?',
    a: 'Yes. Tell the front desk the evening before, and we will arrange a car and driver for the day.',
  },
  {
    q: 'Is the hotel a good stop on the way to Dharmasthala or Kukke Subramanya?',
    a: 'Yes, it is a good place to break the journey. The highway is close, about a 2-minute drive from the hotel, so you can rest the night here and leave early in the morning.',
  },
  {
    q: 'What do I get for booking directly?',
    a: 'When you book by phone or WhatsApp instead of through a travel site, you get 10% off the room rate, plus flexible 24-hour check-in and check-out. Arrive at any hour and keep the room for a full 24 hours.',
  },
  {
    q: 'How do I book?',
    a: `Message us on WhatsApp or call ${HOTEL.phoneDisplay}. Tell us your dates and the number of guests, and we will reply with availability and the rate.`,
  },
];

export const HASANAMBA = {
  distance: 'About 1 km from the hotel',
  facts: [
    {
      title: 'Open only once a year',
      body: 'The doors of Hasanamba Temple open for a few days around Deepavali, in October or November. For the rest of the year, the sanctum stays closed.',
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
    map: 'Chennakeshava Temple, Belur',
    kind: 'heritage',
    name: 'Belur',
    what: 'Chennakeshava Temple',
    distance: '38 km',
    drive: 'about 50 minutes',
    body: 'A Hoysala temple that took over a century to finish. Every bracket figure on the outer wall is different. Allow about two hours, and consider hiring a guide.',
    photo: 'places/belur',
    alt: 'Chennakeshava Temple at Belur, a Hoysala temple with a carved stone tower',
  },
  {
    id: 'halebidu',
    map: 'Hoysaleswara Temple, Halebidu',
    kind: 'heritage',
    name: 'Halebidu',
    what: 'Hoysaleswara Temple',
    distance: '31 km',
    drive: 'about 45 minutes',
    body: 'Halebidu was the old Hoysala capital. The temple walls carry band after band of elephants, horses and scenes from the epics, all cut from soapstone.',
    photo: 'places/halebidu',
    alt: 'Hoysaleswara Temple at Halebidu with its star-shaped carved stone walls',
  },
  {
    id: 'shravanabelagola',
    map: 'Gommateshwara Statue, Shravanabelagola',
    kind: 'heritage',
    name: 'Shravanabelagola',
    what: 'Gommateshwara statue',
    distance: '52 km',
    drive: 'about 1 hour',
    body: 'A magnificent 57-foot statue of Bahubali, carved from a single rock in the 10th century, stands atop a hill reached by approximately 600 steps. It is best to start your climb early in the morning before the stone steps become hot. Once every 12 years, the statue is ceremonially bathed in milk, turmeric and sandalwood during the grand Mahamastakabhisheka festival, which was last held in 2018.',
    photo: 'places/mahamastakabhisheka',
    alt: 'The Gommateshwara statue covered in turmeric during the Mahamastakabhisheka',
    photoNote: 'Photo: the Mahamastakabhisheka, held every 12 years',
  },
  {
    id: 'shettihalli',
    map: 'Shettihalli Rosary Church',
    kind: 'heritage',
    name: 'Shettihalli',
    what: 'Rosary Church',
    distance: '22 km',
    drive: 'about 35 minutes',
    body: 'A Gothic church from the 1860s that is partly submerged in the Hemavathi backwaters every monsoon and stands on dry land again by summer.',
    photo: 'places/shettihalli',
    alt: 'The ruined Shettihalli Rosary Church beside the Hemavathi reservoir in the evening',
  },
  {
    id: 'manjarabad',
    // A traveller's public Instagram post, shown through Instagram's own embed.
    instagramPost: 'DcRVbypmXuS',
    map: 'Manjarabad Fort, Sakleshpur',
    kind: 'heritage',
    name: 'Manjarabad',
    what: 'Star fort above Sakleshpur',
    distance: '45 km',
    drive: 'about 1 hour',
    body: 'An eight-pointed star fort built by Tipu Sultan above the coffee estates. It is best visited on a clear morning, before the mist that gives the fort its name rolls in.',
    photo: 'places/manjarabad',
    alt: 'The star-shaped Manjarabad Fort near Sakleshpur seen from above',
  },
  {
    id: 'seegegudda',
    kind: 'hills',
    name: 'Seege Gudda',
    what: 'Windmill hill and Shiva temple',
    distance: 'about 15 km',
    drive: 'about 30 minutes',
    body: 'A scenic grassy hill just outside Hassan, featuring wind turbines along its ridge and a Shiva temple at the summit. The location is also popular among Kannada film enthusiasts, as it was featured in the movie Premada Oorali. Visit during sunrise or sunset to enjoy beautiful views of the surrounding landscape. Before planning your visit, check with the hotel reception, as entry may occasionally be restricted during peak periods or when visitor numbers are high.',
    map: 'Seege Gudda, Hassan, Karnataka',
    // Supplied as a screenshot, photographer not known, so it is not in PHOTO_CREDITS.
    photo: 'places/seege-gudda',
    alt: 'The seated Shiva statue at Seege Gudda, with a Nandi beside it and the green hill behind',
  },
  {
    id: 'sakleshpur',
    // A traveller's public Instagram post, shown through Instagram's own embed.
    instagramPost: 'DQEw8HAEq7c',
    map: 'Sakleshpur, Karnataka',
    kind: 'hills',
    name: 'Sakleshpur',
    what: 'The coffee hills of the Western Ghats',
    distance: '40 km',
    drive: 'about 50 minutes',
    body: 'Where the plains gradually give way to the majestic Western Ghats, Sakleshpur welcomes visitors with lush coffee plantations, pepper and cardamom estates, rolling green hills and breathtaking landscapes. Mist-covered mornings add to its charm, particularly during the monsoon and winter months. A perfect getaway for nature lovers and those looking to experience the beauty of Karnataka’s coffee country.',
    photo: 'places/sakleshpur',
    alt: 'Jenkal Gudda, a green grass peak above forested slopes near Sakleshpur',
  },
  {
    id: 'bisle',
    // A traveller's public Instagram post, shown through Instagram's own embed.
    instagramPost: 'DZPuk-6CYMQ',
    map: 'Bisle Ghat View Point',
    kind: 'hills',
    name: 'Bisle Ghat',
    what: 'A spectacular rainforest viewpoint',
    distance: 'about 95 km',
    drive: 'about 2½ hours',
    body: 'Experience a scenic drive through one of the Western Ghats’ lushest rainforest stretches, leading to a breathtaking viewpoint overlooking the rolling hills across three districts. The best time to visit is between October and February, when the weather is generally pleasant and visibility is better. During the monsoon, the region receives heavy rainfall, and leeches are common along forest trails, so visitors should take extra precautions.',
    // From My Holiday Happiness's Bisle Ghat page; which waterfall it is, and permission, not confirmed.
    photo: 'places/bisle-falls',
    alt: 'A wide waterfall in the forest, falling over dark rocks',
    photoNote: 'Photo: My Holiday Happiness',
  },
  {
    id: 'kaginahare',
    // pra_tix's reel of the fort, shown through Instagram's own embed.
    instagramPost: 'DBLzPXlPCxJ',
    map: 'Kaginahare, Karnataka',
    kind: 'hills',
    name: 'Kaginahare',
    what: 'Forest village and historic hill fort',
    distance: 'about 75 km',
    drive: 'about 2 hours',
    body: 'A peaceful forest village nestled deep within the Kaginahare forest, beyond Sakleshpur. A short uphill climb takes you to the ruins of an old hill fort, offering beautiful panoramic views of the surrounding lush green landscape. With its tranquil atmosphere, scenic forest surroundings and historic charm, Kaginahare is an ideal destination for nature lovers and adventure seekers. As the approach road is narrow and winding, it is best to plan this as a full-day excursion.',
    // From facebook.com/SundaraKarnatakaa/posts/1638350143018285; permission not yet asked.
    photo: 'places/kaginahare',
    alt: 'Kaginahare from the air: the small hill fort, a winding red track and green hills under low cloud',
    photoNote: 'Photo: Sundara Karnataka, Facebook',
  },
  {
    id: 'haluvagilu',
    map: 'Haluvagilu Waterfalls, Hassan, Karnataka',
    kind: 'water',
    name: 'Haluvagilu Falls',
    what: 'A riverside weir near town',
    distance: 'about 7 km',
    drive: 'about 15 minutes',
    body: 'One of the closest riverside attractions to the hotel. A long, curved weir stretches across the river, creating a beautiful sight as water cascades over it after good rainfall. The falls are at their best during and just after the monsoon, when the water flow is strong. Enjoy the view safely from the riverbank, as the stone surfaces can be slippery.',
    // Forwarded by the client, photographer not known, so it is not in PHOTO_CREDITS.
    photo: 'places/haluvagilu',
    alt: 'The river spilling over the long curved weir at Haluvagilu under monsoon clouds',
  },
  {
    id: 'gorur',
    map: 'Gorur Dam, Hassan, Karnataka',
    kind: 'water',
    name: 'Gorur Dam',
    what: 'The Hemavathi reservoir',
    distance: 'about 22 km',
    drive: 'about 35 minutes',
    body: 'Located south of Hassan, Gorur Dam holds back the waters of the Hemavathi River. The best time to visit is between July and September, when the reservoir is usually full and water is released through the gates, creating spectacular white cascades and refreshing sprays near the viewing area. During the quieter months, visitors can enjoy a peaceful stroll through the garden below the dam.',
    photo: 'places/gorur',
    alt: 'Water pouring through the open gates of the Hemavathi dam at Gorur',
  },
  {
    id: 'konapura',
    map: 'Sri Ranganatha Swamy Temple, Konapura Betta, Gorur, Karnataka',
    kind: 'water',
    name: 'Konapura',
    what: 'Sri Ranganatha Swamy island temple',
    distance: 'about 22 km',
    drive: 'about 35 minutes',
    body: 'A charming temple dedicated to Sri Ranganatha, nestled on a tree-covered island in the Hemavathi backwaters, near Gorur Dam. A narrow road leads to the temple, with beautiful stretches of water on either side. From there, steps wind through the trees towards the temple. The listed visiting hours are 11 AM to 5 PM, making it a convenient stop to combine with your visit to Gorur Dam.',
    // Forwarded by the client, photographer not known, so it is not in PHOTO_CREDITS.
    photo: 'places/konapura',
    alt: 'Sri Ranganatha Swamy Temple on its wooded island near Gorur, with one straight road across the water',
  },
  {
    id: 'yagachi',
    map: 'Yagachi Dam, Belur, Karnataka',
    kind: 'water',
    name: 'Yagachi Dam',
    what: 'Boating and water sports near Belur',
    distance: 'about 37 km',
    drive: 'about 50 minutes',
    body: 'A beautiful reservoir located just a few minutes from the famous Belur Temple. Visitors can enjoy a range of water activities, including speed boating, kayaking and jet skiing. Yagachi Dam makes a great addition to a Belur sightseeing trip: explore the temple in the morning, enjoy water activities in the afternoon and return to Hassan by evening.',
    photo: 'places/yagachi',
    alt: 'A speed boat moored at the edge of the Yagachi reservoir under a wide sky',
  },
  {
    id: 'hemavathi',
    map: 'Hemavathi River, Sakleshpur, Karnataka',
    kind: 'water',
    name: 'Hemavathi River',
    what: 'The river that flows through the district',
    distance: 'about 40 km',
    drive: 'about 50 minutes',
    body: 'Originating in the Western Ghats, the Hemavathi River flows through Sakleshpur, passes beneath its scenic bridges and widens into the beautiful backwaters around Shettihalli before reaching Gorur Dam. The riverbanks near Sakleshpur offer a peaceful spot to relax and enjoy the natural surroundings. The evening light makes the riverside especially beautiful and well worth the drive.',
    photo: 'places/hemavathi',
    alt: 'The Hemavathi river rushing over rocks between thickly wooded banks',
  },
];

export const GALLERY = [
  { photo: 'photos/suite-wide', group: 'Rooms', alt: 'Suite room with a king-size bed and two armchairs' },
  { photo: 'photos/twin-front', group: 'Rooms', alt: 'Family room with two beds side by side' },
  {
    photo: 'photos/double-wardrobe',
    group: 'Rooms',
    alt: 'Double room with a king-size bed, wardrobe and window desk',
  },
  { photo: 'photos/tv-desk', group: 'Rooms', alt: 'Wall-mounted TV above the desk, with a kettle and a leather chair' },
  { photo: 'photos/queen-front', group: 'Rooms', alt: 'Bed with a maroon runner and fresh towels, seen from the foot' },
  { photo: 'photos/family-room', group: 'Rooms', alt: 'Family room with a double and a single bed' },
  { photo: 'photos/king-room', group: 'Rooms', alt: 'Double room with king-size bed and maroon runner' },
  {
    photo: 'photos/non-ac-room',
    group: 'Rooms',
    alt: 'Non-AC room with a queen-size bed, a ceiling fan, a desk and a wall-mounted TV',
  },
  { photo: 'photos/room-tv', group: 'Rooms', alt: 'Wall-mounted TV facing the bed' },
  { photo: 'photos/suite-bath', group: 'Washrooms', alt: 'Suite washroom with a bathtub and rain shower' },
  { photo: 'photos/bathroom', group: 'Washrooms', alt: 'Washroom with a wash basin, shower and towel rack' },
  {
    photo: 'photos/amenity-tray',
    group: 'Washrooms',
    alt: 'Chamundi Comforts toiletries on a tray beside the wash basin',
  },
  { photo: 'photos/towels', group: 'Washrooms', alt: 'Fresh towels folded on the bed' },
  {
    photo: 'photos/lobby-warm',
    group: 'Lobby & reception',
    alt: 'Lobby lounge with leather chairs beside the lattice reception desk',
  },
  {
    photo: 'photos/name-wall',
    group: 'Lobby & reception',
    alt: 'The elephant emblem and the name Chamundi Comforts in Kannada, backlit on the lobby wall',
  },
  {
    photo: 'photos/corridor-warm',
    group: 'Lobby & reception',
    alt: 'Guest floor corridor with wood rails and warm strip lighting',
  },
  {
    photo: 'photos/reception',
    group: 'Lobby & reception',
    alt: 'Reception desk with a lattice front and the elephant emblem',
  },
  {
    photo: 'photos/reception-emblem',
    group: 'Lobby & reception',
    alt: 'Reception desk with the gold elephant emblem lit above it',
  },
  { photo: 'photos/lobby-night', group: 'Lobby & reception', alt: 'Lobby at night looking out to the street' },
  {
    photo: 'photos/lounge-above',
    group: 'Lobby & reception',
    alt: 'Lounge chairs and spiral coffee table seen from above',
  },
  {
    photo: 'photos/tea-corner',
    group: 'Details & the building',
    alt: 'Tea corner with a kettle, cups, bottled water and a tray of snacks',
  },
  {
    photo: 'photos/chamundeshwari',
    group: 'Details & the building',
    alt: 'Carved wooden idol of goddess Chamundeshwari beside a brass urli of flowers',
  },
  { photo: 'photos/flower-urli', group: 'Details & the building', alt: 'Brass urli filled with marigolds and roses' },
  { photo: 'photos/shrine', group: 'Details & the building', alt: 'Decorated shrine with lamps and marigold garlands' },
  { photo: 'photos/work-desk', group: 'Details & the building', alt: 'Leather chair at the in-room desk' },
  { photo: 'photos/facade-night', group: 'Details & the building', alt: 'Chamundi Comforts lit up at night' },
  { photo: 'photos/facade-day', group: 'Details & the building', alt: 'Chamundi Comforts building in daylight' },
  {
    photo: 'photos/restaurant-front',
    group: 'Details & the building',
    alt: 'The family restaurant on the ground floor at night',
  },
  { photo: 'photos/restaurant-door', group: 'Details & the building', alt: 'Entrance to the in-house restaurant' },
  {
    photo: 'photos/suite-poster',
    group: 'Details & the building',
    alt: 'Chamundi Comforts poster for the suite room: air conditioned, private jacuzzi, smart TV',
  },
];

// One auto-scrolling row per group on the gallery page, in the order each group first appears.
export const GALLERY_GROUPS = [...new Set(GALLERY.map((item) => item.group))];

// The strip of photos on the home page.
export const HOME_STRIP = [
  'photos/lobby-warm',
  'photos/suite-wide',
  'photos/reception-emblem',
  'photos/twin-front',
  'photos/corridor-warm',
  'photos/tea-corner',
  'photos/double-wardrobe',
  'photos/chamundeshwari',
  'photos/suite-bath',
  'photos/facade-night',
  'photos/flower-urli',
  'photos/amenity-tray',
].map((photo) => GALLERY.find((item) => item.photo === photo));

// Photos of places we did not take ourselves. From Wikimedia Commons
// under the licence shown; the licence asks for this credit to be kept.
export const PHOTO_CREDITS = [
  { subject: 'Hasanamba Temple (front)', author: 'Kishore328', licence: 'CC0' },
  { subject: 'Hasanamba Temple', author: 'Dakshayini BK', licence: 'CC BY-SA 4.0' },
  { subject: 'Chennakeshava Temple, Belur', author: 'Dineshkannambadi', licence: 'CC BY-SA 3.0' },
  { subject: 'Hoysaleswara Temple, Halebidu', author: 'Rohit Sharma', licence: 'CC BY-SA 4.0' },
  { subject: 'Mahamastakabhisheka, Shravanabelagola', author: 'Sudipta Maulik', licence: 'CC BY-SA 4.0' },
  { subject: 'Shettihalli Rosary Church', author: 'Deepak TL', licence: 'CC BY-SA 4.0' },
  { subject: 'Manjarabad Fort', author: 'JakeerHussainVisuals', licence: 'CC BY-SA 4.0' },
  { subject: 'Jenkal Gudda, Sakleshpur', author: 'L. Shyamal', licence: 'CC BY-SA 3.0' },
  { subject: 'Hemavathi dam, Gorur', author: 'Technofreak', licence: 'CC BY-SA 2.0' },
  { subject: 'Yagachi reservoir', author: 'Harijibhv', licence: 'CC BY-SA 3.0' },
  { subject: 'Hemavathi river', author: 'Mahesh216252', licence: 'CC BY-SA 4.0' },
];
