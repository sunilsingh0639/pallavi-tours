import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ChevronDown } from 'lucide-react';
import { HERO_SLIDES } from '../../data/index';
import { WHATSAPP_URL } from '../../data/company';

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative min-h-[620px] h-[88vh] max-h-[820px] overflow-hidden">
      {/* Background Slides with Ken Burns zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      </AnimatePresence>

      {/* Layered gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/90 via-[#101820]/55 to-[#101820]/25" />

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #D4A017 1px, transparent 1px)', backgroundSize: '44px 44px' }}
      />

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A017] to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F6D46A] px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
              Premium Taxi Service in Jaisalmer
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              {slide.title}
              <br />
              <span className="text-[#D4A017]">{slide.highlight}</span>
            </h1>

            <p className="text-white/80 text-base md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              {slide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <Link
            to="/contact"
            className="bg-[#D4A017] text-[#101828] px-8 py-3.5 rounded-full font-semibold text-base hover:bg-[#F0C040] transition-all hover:scale-105 shadow-lg shadow-[#D4A017]/30"
          >
            Book Your Taxi
          </Link>
          <Link
            to="/destinations"
            className="border-2 border-white/80 text-white px-8 py-3.5 rounded-full font-semibold text-base hover:bg-white hover:text-[#101828] transition-all"
          >
            Explore Jaisalmer
          </Link>
          <a
            href={WHATSAPP_URL('Hello, I want to book a taxi in Jaisalmer.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 text-white px-6 py-3.5 rounded-full font-semibold text-base hover:bg-green-400 transition-all"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
        </motion.div>

        {/* Slide indicators */}
        <div className="flex gap-2 mt-10">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-[#D4A017]' : 'w-4 bg-white/40 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hidden md:block"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
