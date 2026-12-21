import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../data/index';

export default function Destinations() {
  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80"
          alt="Destinations" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Explore</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Popular Destinations</h1>
          </div>
        </div>
      </div>

      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map(({ id, name, description, image, highlights }, i) => (
              <motion.div key={id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden h-80">
                <img src={image} alt={name} loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/90 via-[#101828]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-2xl font-serif mb-2">{name}</h3>
                  <p className="text-white/70 text-sm mb-3">{description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {highlights.map(h => (
                      <span key={h} className="text-xs bg-[#D4A017]/20 text-[#D4A017] border border-[#D4A017]/30 px-2 py-0.5 rounded-full">{h}</span>
                    ))}
                  </div>
                  <Link to="/contact"
                    className="inline-flex items-center gap-1.5 bg-[#D4A017] text-[#101828] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#F0C040] transition-colors">
                    Book Taxi <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
