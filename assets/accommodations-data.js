window.SFC_ACCOMMODATION_PHOTOS = [
  './assets/hero-muaythai-camp.png',
  './assets/popup-muaythai-training.png',
  './assets/hero-muaythai-training-loop.webp'
];

window.SFC_getAccommodationOptions = function getAccommodationOptions(camp, weeklyBasePrice) {
  const base = Number(weeklyBasePrice) || 5000;
  const city = camp && camp.city ? camp.city : 'Camp area';
  const campName = camp && camp.name ? camp.name : 'the camp';
  const photos = window.SFC_ACCOMMODATION_PHOTOS;
  const hasOnSiteRooms = Array.isArray(camp && camp.stay) && camp.stay.includes('On-site rooms');

  const options = [
    {
      label: 'No accommodation',
      name: 'No accommodation',
      price: 0,
      billing: 'none',
      distance: 'Training only',
      photo: photos[0],
      gallery: [photos[0], photos[1], photos[2]],
      desc: `Book training at ${campName} only. Choose this if you already have your own hotel or apartment.`,
      details: 'No accommodation is attached to this booking. This option keeps the checkout focused on training only and is best for guests who already have a preferred hotel, apartment, or long-stay rental.',
      note: 'Use your own hotel or apartment.',
      amenities: ['Training only', 'No room charge', 'Use your own stay']
    },
    {
      label: `${city} Shared Room`,
      name: hasOnSiteRooms ? 'Shared camp room' : 'Nearby shared room',
      price: Math.round(base * 0.35),
      billing: 'bed',
      distance: hasOnSiteRooms ? 'On-site or nearby' : '3-5 min walk',
      photo: photos[0],
      gallery: [photos[0], photos[1], photos[2]],
      desc: `Budget shared-room option near ${campName}. Good for solo trainees who are comfortable sharing with other camp guests.`,
      details: 'A simple shared stay for trainees who want the lowest practical cost. Bedding is basic, bathroom access may be shared, and the main benefit is staying close enough for morning and afternoon training.',
      note: 'Budget bed option for solo trainees.',
      amenities: ['Shared room', 'Shared bathroom', 'Wi-Fi', 'Budget friendly']
    },
    {
      label: `${city} Camp Guesthouse`,
      name: hasOnSiteRooms ? 'On-site private room' : 'Camp guesthouse',
      price: Math.round(base * 0.65),
      billing: 'room',
      distance: hasOnSiteRooms ? 'On-site' : '3-5 min walk',
      photo: photos[0],
      gallery: [photos[0], photos[1], photos[2]],
      desc: `Simple private rooms close to ${campName}. Best for trainees who want a practical stay and quick access to morning training.`,
      details: 'A private room with the essentials for training weeks: air-con, Wi-Fi, space for gear, and quick access to the camp. Good for solo guests, couples, or small groups who prefer privacy.',
      note: 'Simple private room close to training.',
      amenities: ['Private room', 'Air-con', 'Wi-Fi', 'Laundry nearby']
    },
    {
      label: `${city} Training Residence`,
      name: 'Training residence',
      price: Math.round(base * 1.05),
      billing: 'room',
      distance: '5-8 min walk',
      photo: photos[1],
      gallery: [photos[1], photos[0], photos[2]],
      desc: `Comfortable trainee-friendly stay near the camp with better room space, workspace, and easy food options around ${city}.`,
      details: 'A more comfortable room for guests training longer than one week. It suits travellers who need better rest, a small desk, fridge space, and a quieter place to recover between sessions.',
      note: 'Comfortable trainee-friendly room.',
      amenities: ['Queen bed', 'Desk', 'Mini fridge', 'Weekly cleaning']
    },
    {
      label: `${city} Recovery Hotel`,
      name: 'Recovery hotel',
      price: Math.round(base * 1.55),
      billing: 'room',
      distance: '8-12 min ride',
      photo: photos[2],
      gallery: [photos[2], photos[1], photos[0]],
      desc: 'A quieter hotel option for recovery days, couples, or longer stays. More comfort while staying within easy reach of the camp.',
      details: 'A higher-comfort option for guests who want recovery facilities and hotel service. Best for couples, longer stays, and guests who prefer a calmer room away from the gym floor.',
      note: 'Quieter hotel for comfort and recovery.',
      amenities: ['Pool access', 'Breakfast', 'Gym access', '24h reception']
    }
  ];

  return options;
};
