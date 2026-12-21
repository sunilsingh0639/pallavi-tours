// ─── HERO SLIDES ────────────────────────────────────────────────────────────
export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=85',
    title: 'Discover the Golden City',
    highlight: 'of Jaisalmer',
    subtitle: 'Experience Jaisalmer with comfortable taxi services, local sightseeing, desert adventures, and unforgettable travel experiences.',
  },
  {
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=85',
    title: 'Sam Sand Dunes &',
    highlight: 'Desert Safari',
    subtitle: 'Ride across the golden Thar Desert at sunset. Book your Sam Sand Dunes taxi with Pallavi Tour and Travels.',
  },
  {
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1920&q=85',
    title: 'Jaisalmer Sightseeing',
    highlight: 'Taxi Service',
    subtitle: 'Explore Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake, and every hidden gem of the Golden City with our expert drivers.',
  },
];

// ─── TAXI SERVICES ───────────────────────────────────────────────────────────
export const SERVICES = [
  {
    id: 'local-sightseeing',
    title: 'Jaisalmer Local Sightseeing',
    description: 'Explore the Golden City with our comfortable taxis. Visit Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake, and all iconic landmarks in one day.',
    icon: 'MapPin',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    slug: 'local-sightseeing',
  },
  {
    id: 'airport-transfer',
    title: 'Jaisalmer Airport Pickup & Drop',
    description: 'Timely and professional airport transfer services to and from Jaisalmer Airport. We track your flight and ensure you reach on time, every time.',
    icon: 'Plane',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    slug: 'airport-transfer',
  },
  {
    id: 'railway-transfer',
    title: 'Railway Station Pickup & Drop',
    description: 'Hassle-free pickup and drop services from Jaisalmer Railway Station. Available 24/7 for all trains arriving and departing Jaisalmer.',
    icon: 'Train',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80',
    slug: 'railway-transfer',
  },
  {
    id: 'desert-safari',
    title: 'Sam Sand Dunes Desert Safari',
    description: 'Comfortable transportation to Sam Sand Dunes and Khuri for an unforgettable desert safari, camel ride, and cultural evening experience.',
    icon: 'Sun',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    slug: 'desert-safari',
  },
  {
    id: 'tanot-longewala',
    title: 'Tanot Mata & Longewala Tour',
    description: 'Visit the sacred Tanot Mata Temple and the historic Longewala War Memorial with our dedicated taxi service from Jaisalmer.',
    icon: 'Navigation',
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80',
    slug: 'tanot-longewala',
  },
  {
    id: 'kuldhara-tour',
    title: 'Kuldhara Village Tour',
    description: 'Explore the mysterious abandoned village of Kuldhara and Khaba Fort near Jaisalmer with our knowledgeable local drivers.',
    icon: 'Crown',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    slug: 'kuldhara-tour',
  },
  {
    id: 'hotel-transfer',
    title: 'Hotel Pickup & Drop',
    description: 'Convenient pickup and drop services from any hotel or resort in Jaisalmer to all tourist attractions, stations, and airports.',
    icon: 'ArrowRight',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    slug: 'hotel-transfer',
  },
  {
    id: 'customized-tour',
    title: 'Customized Jaisalmer Tour',
    description: 'Plan your own Jaisalmer itinerary. We provide flexible, customized taxi services tailored to your schedule and preferences.',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
    slug: 'customized-tour',
  },
];

// ─── VEHICLE FLEET ───────────────────────────────────────────────────────────
// All images use desert/neutral backgrounds — no mountains or hill stations
export const FLEET = [
  {
    id: 'sedan',
    name: 'Sedan',
    model: 'Swift Dzire / Honda Amaze',
    passengers: 4,
    luggage: 2,
    ac: true,
    features: ['AC', 'Music System', 'GPS Tracking', 'First Aid Kit'],
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
    priceNote: 'Contact for pricing',
  },
  {
    id: 'suv',
    name: 'SUV',
    model: 'Toyota Innova / Ertiga',
    passengers: 7,
    luggage: 4,
    ac: true,
    features: ['AC', 'Music System', 'GPS Tracking', 'Extra Legroom', 'First Aid Kit'],
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
    priceNote: 'Contact for pricing',
  },
  {
    id: 'innova-crysta',
    name: 'Premium SUV',
    model: 'Toyota Innova Crysta',
    passengers: 7,
    luggage: 4,
    ac: true,
    features: ['AC', 'Premium Interiors', 'GPS Tracking', 'USB Charging', 'First Aid Kit'],
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    priceNote: 'Contact for pricing',
  },
  {
    id: 'tempo',
    name: 'Tempo Traveller',
    model: '12 / 16 Seater',
    passengers: 16,
    luggage: 8,
    ac: true,
    features: ['AC', 'Push-back Seats', 'Music System', 'GPS Tracking', 'Ample Luggage Space'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
    priceNote: 'Contact for pricing',
  },
];

// ─── JAISALMER ATTRACTIONS ───────────────────────────────────────────────────
export const DESTINATIONS = [
  {
    id: 'jaisalmer-fort',
    name: 'Jaisalmer Fort (Sonar Quila)',
    description: 'The magnificent Golden Fort of Jaisalmer, a UNESCO World Heritage Site built in 1156 AD. One of the largest fully preserved fortified cities in the world.',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    highlights: ['UNESCO Heritage Site', 'Jain Temples', 'Royal Palace', 'Sunset Views'],
  },
  {
    id: 'sam-sand-dunes',
    name: 'Sam Sand Dunes',
    description: 'The iconic golden sand dunes of the Thar Desert, located 42 km from Jaisalmer. Perfect for camel safaris, sunset views, and desert camping.',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    highlights: ['Camel Safari', 'Desert Camping', 'Sunset Views', 'Cultural Programs'],
  },
  {
    id: 'gadisar-lake',
    name: 'Gadisar Lake',
    description: 'A serene man-made lake built in 1367 AD, surrounded by beautiful temples, shrines, and ghats. A peaceful retreat in the heart of Jaisalmer.',
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80',
    highlights: ['Boat Rides', 'Ancient Temples', 'Bird Watching', 'Photography'],
  },
  {
    id: 'patwon-ki-haveli',
    name: 'Patwon Ki Haveli',
    description: 'The grandest of all havelis in Jaisalmer, built between 1800–1860 AD. Famous for its intricate latticework, carvings, and stunning architecture.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    highlights: ['Intricate Carvings', 'Museum', 'Heritage Architecture', 'Photography'],
  },
  {
    id: 'kuldhara-village',
    name: 'Kuldhara Village',
    description: 'A mysterious abandoned village near Jaisalmer, deserted overnight in 1825 by the Paliwal Brahmins. Now a protected monument with an eerie, fascinating history.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
    highlights: ['Abandoned Village', 'Historical Mystery', 'Desert Landscape', 'Photography'],
  },
  {
    id: 'bada-bagh',
    name: 'Bada Bagh',
    description: 'A garden complex with royal cenotaphs (chhatris) of the Maharajas of Jaisalmer. Offers stunning views of the surrounding desert landscape.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    highlights: ['Royal Cenotaphs', 'Desert Views', 'Sunset Photography', 'Heritage Site'],
  },
  {
    id: 'tanot-mata-temple',
    name: 'Tanot Mata Temple',
    description: 'A sacred temple dedicated to Goddess Tanot Mata, located 120 km from Jaisalmer near the Pakistan border. Famous for its miraculous protection during the 1971 war.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
    highlights: ['Sacred Temple', 'War History', 'Border Area', 'Spiritual Experience'],
  },
  {
    id: 'longewala',
    name: 'Longewala War Memorial',
    description: 'The historic site of the 1971 Battle of Longewala, immortalized in the Bollywood film "Border". Features war tanks, aircraft, and a museum.',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80',
    highlights: ['War Memorial', 'Military Museum', 'Historic Battle Site', 'Patriotic Experience'],
  },
  {
    id: 'khuri-dunes',
    name: 'Khuri Sand Dunes',
    description: 'Quieter and more authentic than Sam, Khuri offers pristine sand dunes, traditional village life, and an intimate desert experience away from the crowds.',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80',
    highlights: ['Pristine Dunes', 'Village Life', 'Camel Rides', 'Peaceful Atmosphere'],
  },
  {
    id: 'desert-national-park',
    name: 'Desert National Park',
    description: 'One of the largest national parks in India, home to the endangered Great Indian Bustard, desert foxes, and unique desert flora and fauna.',
    image: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80',
    highlights: ['Great Indian Bustard', 'Wildlife Safari', 'Desert Ecosystem', 'Bird Watching'],
  },
  {
    id: 'nathmal-ki-haveli',
    name: 'Nathmal Ki Haveli',
    description: 'A stunning 19th-century haveli built by two brothers, each constructing one half independently. Famous for its unique asymmetrical yet harmonious design.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    highlights: ['Unique Architecture', 'Twin Construction', 'Intricate Carvings', 'Heritage Site'],
  },
  {
    id: 'vyas-chhatri',
    name: 'Vyas Chhatri',
    description: 'The cenotaphs of the Vyas Brahmin community, offering one of the best panoramic views of Jaisalmer city and the surrounding desert at sunset.',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    highlights: ['Panoramic Views', 'Sunset Point', 'Heritage Cenotaphs', 'Photography'],
  },
];

// ─── JAISALMER TOUR PACKAGES ─────────────────────────────────────────────────
export const PACKAGES = [
  {
    id: 'jaisalmer-1day',
    name: 'Jaisalmer One-Day Sightseeing',
    duration: '1 Day',
    destinations: ['Jaisalmer Fort', 'Patwon Ki Haveli', 'Gadisar Lake', 'Bada Bagh', 'Sam Sand Dunes'],
    highlights: ['Fort Tour', 'Haveli Visit', 'Gadisar Boat Ride', 'Desert Sunset'],
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    priceNote: 'Contact for pricing',
    inclusions: ['Taxi Service', 'Local Sightseeing', 'Driver Guide'],
    exclusions: ['Entry Fees', 'Meals', 'Personal Expenses'],
  },
  {
    id: 'desert-safari-tour',
    name: 'Sam Sand Dunes Desert Safari',
    duration: '1 Day',
    destinations: ['Sam Sand Dunes', 'Khuri Village', 'Desert Camp'],
    highlights: ['Camel Safari', 'Sunset at Dunes', 'Cultural Program', 'Desert Camp Dinner'],
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    priceNote: 'Contact for pricing',
    inclusions: ['Taxi Transfer', 'Camel Ride', 'Cultural Program'],
    exclusions: ['Accommodation', 'Personal Expenses'],
  },
  {
    id: 'jaisalmer-2day',
    name: 'Jaisalmer Two-Day Tour',
    duration: '1 Night / 2 Days',
    destinations: ['Jaisalmer Fort', 'Havelis', 'Gadisar Lake', 'Sam Sand Dunes', 'Kuldhara'],
    highlights: ['Heritage Tour', 'Desert Safari', 'Camel Ride', 'Sunset Views'],
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80',
    priceNote: 'Contact for pricing',
    inclusions: ['Taxi Service', 'Sightseeing', 'Desert Safari'],
    exclusions: ['Accommodation', 'Meals', 'Entry Fees'],
  },
  {
    id: 'jaisalmer-3day',
    name: 'Jaisalmer Three-Day Heritage Tour',
    duration: '2 Nights / 3 Days',
    destinations: ['Jaisalmer Fort', 'Sam Dunes', 'Kuldhara', 'Bada Bagh', 'Tanot Mata', 'Longewala'],
    highlights: ['Fort & Havelis', 'Desert Safari', 'Tanot Temple', 'Longewala Memorial'],
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    priceNote: 'Contact for pricing',
    inclusions: ['Taxi Service', 'All Sightseeing', 'Desert Safari', 'Driver Guide'],
    exclusions: ['Accommodation', 'Meals', 'Entry Fees', 'Personal Expenses'],
  },
  {
    id: 'tanot-longewala-tour',
    name: 'Tanot Mata & Longewala Tour',
    duration: '1 Day',
    destinations: ['Tanot Mata Temple', 'Longewala War Memorial', 'India-Pakistan Border'],
    highlights: ['Sacred Temple', 'War Memorial', 'Border Area', 'Historical Sites'],
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
    priceNote: 'Contact for pricing',
    inclusions: ['Taxi Service', 'Driver Guide'],
    exclusions: ['Entry Fees', 'Meals', 'Personal Expenses'],
  },
  {
    id: 'kuldhara-khaba-tour',
    name: 'Kuldhara Village & Khaba Fort Tour',
    duration: 'Half Day',
    destinations: ['Kuldhara Abandoned Village', 'Khaba Fort', 'Desert Landscape'],
    highlights: ['Mysterious Village', 'Ancient Fort', 'Desert Views', 'Photography'],
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
    priceNote: 'Contact for pricing',
    inclusions: ['Taxi Service', 'Driver Guide'],
    exclusions: ['Entry Fees', 'Personal Expenses'],
  },
];

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    location: 'Delhi',
    rating: 5,
    review: 'Excellent service! The driver was very professional and knowledgeable about Jaisalmer. The car was clean and comfortable. Highly recommended for anyone visiting the Golden City.',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    location: 'Mumbai',
    rating: 5,
    review: 'We booked a 3-day Jaisalmer tour and it was absolutely wonderful. The taxi was on time, the driver was courteous, and the entire experience was seamless. Sam Sand Dunes at sunset was magical!',
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Ahmedabad',
    rating: 5,
    review: 'Best taxi service in Jaisalmer! Very affordable pricing and the driver knew all the best spots including Kuldhara and Tanot Mata. Will definitely book again on my next visit.',
  },
  {
    id: 4,
    name: 'Sunita Verma',
    location: 'Pune',
    rating: 5,
    review: 'Booked airport transfer and local sightseeing. Everything was perfectly organized. The vehicle was comfortable and the driver was very helpful throughout the Jaisalmer journey.',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    location: 'Bangalore',
    rating: 5,
    review: 'Pallavi Tour and Travels made our Jaisalmer trip unforgettable. Professional service, clean vehicles, and very reasonable prices. The desert safari transport was top-notch!',
  },
];

// ─── FAQs ────────────────────────────────────────────────────────────────────
export const FAQS = [
  {
    q: 'How can I book a taxi with Pallavi Tour and Travels in Jaisalmer?',
    a: 'You can book a taxi by calling us at +91-9829098290, sending a WhatsApp message, or using the booking form on our website. We are available 24/7.',
  },
  {
    q: 'Which taxi services are available in Jaisalmer?',
    a: 'We offer Jaisalmer local sightseeing, airport pickup & drop, railway station transfers, Sam Sand Dunes desert safari, Tanot Mata & Longewala tours, Kuldhara village tours, hotel transfers, and customized Jaisalmer tours.',
  },
  {
    q: 'Can I book a taxi for Sam Sand Dunes from Jaisalmer?',
    a: 'Yes! We provide dedicated taxi service to Sam Sand Dunes (42 km from Jaisalmer) and Khuri Sand Dunes. We can arrange camel safari and desert camp bookings as well.',
  },
  {
    q: 'Can I book a taxi for local sightseeing in Jaisalmer?',
    a: 'Absolutely! We offer full-day and half-day local sightseeing packages covering Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake, Bada Bagh, Nathmal Ki Haveli, and more.',
  },
  {
    q: 'Do you provide taxi service to Tanot Mata Temple and Longewala?',
    a: 'Yes, we provide dedicated taxi service to Tanot Mata Temple (120 km from Jaisalmer) and Longewala War Memorial. This is a popular full-day tour from Jaisalmer.',
  },
  {
    q: 'How can I get a fare estimate for Jaisalmer taxi?',
    a: 'Contact us via phone or WhatsApp at +91-9829098290 with your trip details and we will provide you with a transparent fare estimate with no hidden charges.',
  },
  {
    q: 'What vehicle options are available for Jaisalmer tours?',
    a: 'We have Sedans (4 seater), SUVs like Innova/Ertiga (7 seater), Premium SUVs like Innova Crysta (7 seater), and Tempo Travellers (12/16 seater) for larger groups.',
  },
  {
    q: 'Is 24/7 taxi service available in Jaisalmer?',
    a: 'Yes, we are available 24 hours a day, 7 days a week. You can reach us anytime via phone or WhatsApp at +91-9829098290 for early morning or late night pickups.',
  },
];

// ─── GALLERY ─────────────────────────────────────────────────────────────────
export const GALLERY_IMAGES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80', alt: 'Jaisalmer Fort – Sonar Quila', category: 'attractions' },
  { id: 2, src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80', alt: 'Sam Sand Dunes at Sunset', category: 'desert' },
  { id: 3, src: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80', alt: 'Gadisar Lake Jaisalmer', category: 'attractions' },
  { id: 4, src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80', alt: 'Patwon Ki Haveli', category: 'attractions' },
  { id: 5, src: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80', alt: 'Khuri Sand Dunes', category: 'desert' },
  { id: 6, src: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80', alt: 'Sedan Taxi Jaisalmer', category: 'vehicles' },
  { id: 7, src: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80', alt: 'SUV Taxi Jaisalmer', category: 'vehicles' },
  { id: 8, src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80', alt: 'Desert Road Jaisalmer', category: 'travel' },
  { id: 9, src: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80', alt: 'Tanot Mata Temple', category: 'attractions' },
  { id: 10, src: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80', alt: 'Jaisalmer Airport Transfer', category: 'travel' },
  { id: 11, src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80', alt: 'Tempo Traveller Group Tour', category: 'vehicles' },
  { id: 12, src: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80', alt: 'Innova Crysta Premium SUV', category: 'vehicles' },
  { id: 13, src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80', alt: 'Bada Bagh Cenotaphs', category: 'attractions' },
  { id: 14, src: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80', alt: 'Desert National Park', category: 'desert' },
  { id: 15, src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', alt: 'Nathmal Ki Haveli', category: 'attractions' },
  { id: 16, src: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80', alt: 'Longewala War Memorial', category: 'attractions' },
];
