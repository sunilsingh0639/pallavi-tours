import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MessageCircle, Menu, X, ChevronDown } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '../../data/company';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Taxi Services', to: '/services' },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Tour Packages', to: '/packages' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isHome = pathname === '/';
  const headerBg = scrolled || !isHome ? 'bg-[#101820]/95 backdrop-blur-xl shadow-lg border-b border-[#D4AF37]/10' : 'bg-gradient-to-b from-[#101820]/70 to-transparent';

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#D4A017] text-[#101828] text-xs py-1.5 hidden md:block">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1 font-medium hover:opacity-80">
              <Phone size={12} /> {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1 hover:opacity-80">
              <Mail size={12} /> {COMPANY.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-semibold">24/7 Available</span>
            <a href={WHATSAPP_URL('Hello, I need taxi booking information.')} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 bg-[#101828] text-white px-3 py-0.5 rounded-full hover:bg-[#1e2d45] transition-colors">
              <MessageCircle size={12} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`transition-all duration-300 ${headerBg}`}>
        <div className="container-custom flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-11 h-11 rounded-full gradient-gold flex items-center justify-center shadow-lg shadow-[#D4AF37]/20">
              <span className="text-[#101828] font-bold text-lg font-serif">P</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight font-serif">Pallavi Tour</div>
              <div className="text-[#D4AF37] text-xs">& Travels</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? 'text-[#D4A017]' : 'text-white/90 hover:text-[#D4A017]'}`
                  }>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-2">
            <a href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-1.5 text-white border border-white/30 px-3 py-1.5 rounded-full text-sm hover:border-[#D4A017] hover:text-[#D4A017] transition-colors">
              <Phone size={14} /> Call Now
            </a>
            <Link to="/contact"
              className="bg-[#D4A017] text-[#101828] px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-[#F0C040] transition-colors">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-white p-2">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-[#101828] border-t border-white/10">
              <div className="container-custom py-4 flex flex-col gap-1">
                {NAV_LINKS.map(({ label, to }) => (
                  <NavLink key={to} to={to} end={to === '/'}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'bg-[#D4A017]/20 text-[#D4A017]' : 'text-white/90 hover:bg-white/10'}`
                    }>
                    {label}
                  </NavLink>
                ))}
                <div className="flex gap-2 mt-3 pt-3 border-t border-white/10">
                  <a href={`tel:${COMPANY.phone}`}
                    className="flex-1 text-center bg-white/10 text-white py-2.5 rounded-lg text-sm font-medium">
                    Call Now
                  </a>
                  <Link to="/contact"
                    className="flex-1 text-center bg-[#D4A017] text-[#101828] py-2.5 rounded-lg text-sm font-semibold">
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
