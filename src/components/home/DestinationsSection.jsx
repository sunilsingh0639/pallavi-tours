import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../../data/index';

export default function DestinationsSection() {
  return (
    <section className="section-padding bg-[#FFFCF5]">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Destinations</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2">Popular Destinations</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Explore the royal heritage, golden deserts, and vibrant culture of Rajasthan with our expert drivers.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map(({ id, name, description, image, highlights }, i) => (
            <motion.div key={id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer">
              <img src={image} alt={name} loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/90 via-[#101828]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-xl font-serif mb-1">{name}</h3>
                <p className="text-white/70 text-sm mb-3 line-clamp-2">{description}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {highlights.slice(0, 2).map(h => (
                    <span key={h} className="text-xs bg-[#D4A017]/20 text-[#D4A017] border border-[#D4A017]/30 px-2 py-0.5 rounded-full">{h}</span>
                  ))}
                </div>
                <Link to="/destinations"
                  className="inline-flex items-center gap-1.5 text-[#D4A017] text-sm font-medium hover:gap-3 transition-all">
                  Explore <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/destinations"
            className="inline-flex items-center gap-2 bg-[#D4A017] text-[#101828] px-8 py-3 rounded-full font-semibold hover:bg-[#F0C040] transition-colors">
            View All Destinations <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
