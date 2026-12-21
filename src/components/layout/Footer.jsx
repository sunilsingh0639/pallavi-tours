import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Share2, MessageCircle } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '../../data/company';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Taxi Services', to: '/services' },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Tour Packages', to: '/packages' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

const SERVICES_LINKS = [
  { label: 'Local Sightseeing', to: '/services' },
  { label: 'Outstation Taxi', to: '/services' },
  { label: 'Airport Transfer', to: '/services' },
  { label: 'Railway Transfer', to: '/services' },
  { label: 'Desert Safari', to: '/services' },
  { label: 'Corporate Travel', to: '/services' },
];

export default function Footer() {
  return (
    <footer className="bg-[#101828] text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#D4A017] flex items-center justify-center">
                <span className="text-[#101828] font-bold text-lg font-serif">P</span>
              </div>
              <div>
                <div className="font-bold font-serif">Pallavi Tour</div>
                <div className="text-[#D4A017] text-xs">& Travels</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Your trusted travel partner for premium taxi services and memorable journeys across Jaisalmer and Rajasthan.
            </p>
            <div className="flex gap-3">
              <a href={COMPANY.social.facebook} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A017] transition-colors" title="Facebook">
                <span className="text-xs font-bold">f</span>
              </a>
              <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A017] transition-colors" title="Instagram">
                <span className="text-xs font-bold">in</span>
              </a>
              <a href={COMPANY.social.youtube} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A017] transition-colors" title="YouTube">
                <span className="text-xs font-bold">yt</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#D4A017] font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-white/60 text-sm hover:text-[#D4A017] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#D4A017] font-semibold mb-4 text-sm uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-2">
              {SERVICES_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-white/60 text-sm hover:text-[#D4A017] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#D4A017] font-semibold mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <div className="space-y-3">
              <a href={`tel:${COMPANY.phone}`} className="flex items-start gap-2 text-white/60 text-sm hover:text-[#D4A017] transition-colors">
                <Phone size={14} className="mt-0.5 shrink-0" /> {COMPANY.phone}
              </a>
              <a href={`tel:${COMPANY.phone2}`} className="flex items-start gap-2 text-white/60 text-sm hover:text-[#D4A017] transition-colors">
                <Phone size={14} className="mt-0.5 shrink-0" /> {COMPANY.phone2}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-2 text-white/60 text-sm hover:text-[#D4A017] transition-colors">
                <Mail size={14} className="mt-0.5 shrink-0" /> {COMPANY.email}
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0" /> {COMPANY.address}
              </div>
              <a href={WHATSAPP_URL('Hello, I need travel assistance.')} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-500 transition-colors w-fit">
                <MessageCircle size={14} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Pallavi Tour and Travels. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-[#D4A017] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#D4A017] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
