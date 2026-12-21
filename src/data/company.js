export const COMPANY = {
  name: 'Pallavi Tour and Travels',
  tagline: 'Explore Rajasthan With Comfort & Confidence',
  description: 'Your trusted travel partner for premium taxi services, tour packages, and memorable journeys across Jaisalmer and Rajasthan.',
  phone: '+91-9829098290',
  phone2: '+91-9414761999',
  whatsapp: '919829098290',
  email: 'pallavitaxi@gmail.com',
  address: 'Jaisalmer, Rajasthan – 345001, India',
  mapQuery: 'Jaisalmer+Rajasthan+India',
  hours: '24/7 Available',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
};

export const WHATSAPP_URL = (msg) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;

export const CALL_URL = `tel:${COMPANY.phone}`;
