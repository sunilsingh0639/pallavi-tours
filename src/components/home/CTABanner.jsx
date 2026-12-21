import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '../../data/company';

export default function CTABanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-[#D4A017] to-[#F0C040] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, #101828 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      />
      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-3 font-serif">
            Ready to Explore Jaisalmer?
          </h2>
          <p className="text-[#101828]/70 text-lg mb-8 max-w-xl mx-auto">
            Book your Jaisalmer taxi now and experience the Golden City's forts, dunes, and heritage with our premium travel services.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 bg-[#101828] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#1e2d45] transition-all hover:scale-105"
            >
              <Phone size={18} /> Call Now
            </a>
            <a
              href={WHATSAPP_URL('Hello, I want to book a taxi in Jaisalmer.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-[#101828] px-8 py-3.5 rounded-full font-semibold hover:bg-white/90 transition-all hover:scale-105"
            >
              <MessageCircle size={18} /> WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
