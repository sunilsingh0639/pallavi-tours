import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '../../data/company';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating buttons */}
      <div className="fixed right-4 bottom-24 z-40 hidden md:flex flex-col gap-3">
        <a href={WHATSAPP_URL('Hello, I need taxi booking information.')} target="_blank" rel="noopener noreferrer"
          className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-400 transition-all hover:scale-110"
          title="WhatsApp">
          <MessageCircle size={22} />
        </a>
        <a href={`tel:${COMPANY.phone}`}
          className="w-12 h-12 bg-[#D4A017] text-[#101828] rounded-full flex items-center justify-center shadow-lg hover:bg-[#F0C040] transition-all hover:scale-110"
          title="Call Now">
          <Phone size={22} />
        </a>
        <AnimatePresence>
          {showTop && (
            <motion.button initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-12 h-12 bg-[#101828] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#1e2d45] transition-all hover:scale-110">
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#101820]/98 backdrop-blur-xl border-t border-[#D4AF37]/30 flex shadow-[0_-10px_30px_rgba(16,24,32,.18)]">
        <a href={`tel:${COMPANY.phone}`}
          className="flex-1 flex flex-col items-center justify-center py-3 text-white hover:bg-white/10 transition-colors">
          <Phone size={18} />
          <span className="text-xs mt-0.5">Call</span>
        </a>
        <a href={WHATSAPP_URL('Hello, I need taxi booking information.')} target="_blank" rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-3 text-green-400 hover:bg-white/10 transition-colors">
          <MessageCircle size={18} />
          <span className="text-xs mt-0.5">WhatsApp</span>
        </a>
        <a href="/contact"
          className="flex-1 flex flex-col items-center justify-center py-3 bg-[#D4A017] text-[#101828] font-semibold">
          <span className="text-sm">Book Now</span>
        </a>
      </div>
    </>
  );
}
