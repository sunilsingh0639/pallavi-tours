import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Luggage, Wind, ArrowRight } from 'lucide-react';
import { FLEET } from '../../data/index';
import { WHATSAPP_URL } from '../../data/company';

const FILTERS = ['All', 'Sedan', 'SUV', 'Premium SUV', 'Tempo Traveller'];

export default function FleetSection() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? FLEET : FLEET.filter(v => v.name === filter);

  return (
    <section className="section-padding bg-[#101828]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Our Fleet</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Choose Your Vehicle</h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto">
            Well-maintained, clean, and air-conditioned vehicles for every Jaisalmer travel need and group size.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === f ? 'bg-[#D4A017] text-[#101828]' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(({ id, name, model, passengers, luggage, ac, features, image, priceNote }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/[0.06] border border-white/10 rounded-3xl overflow-hidden hover:border-[#D4AF37]/70 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
            >
              <div className="relative h-52 overflow-hidden bg-[#F3E5CE]/10">
                <img
                  src={image}
                  alt={`Jaisalmer location view for ${name} - ${model}`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-[1.06] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/80 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="bg-[#D4A017] text-[#101828] text-xs font-bold px-2 py-0.5 rounded-full">{name}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold mb-1 text-sm">{model}</h3>
                <div className="flex gap-3 text-white/50 text-xs mb-3">
                  <span className="flex items-center gap-1"><Users size={12} /> {passengers} Seats</span>
                  <span className="flex items-center gap-1"><Luggage size={12} /> {luggage} Bags</span>
                  {ac && <span className="flex items-center gap-1"><Wind size={12} /> AC</span>}
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {features.slice(0, 3).map(f => (
                    <span key={f} className="text-xs bg-white/10 text-white/70 px-2 py-0.5 rounded-full">{f}</span>
                  ))}
                </div>
                <p className="text-[#D4A017] text-xs font-medium mb-3">{priceNote}</p>
                <div className="flex gap-2">
                  <a
                    href={WHATSAPP_URL(`I want to book a ${name} (${model}) for Jaisalmer.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center text-xs font-medium bg-[#D4A017] text-[#101828] py-2 rounded-lg hover:bg-[#F0C040] transition-colors"
                  >
                    Book Now
                  </a>
                  <a
                    href={WHATSAPP_URL(`Please share pricing for ${name} (${model}) in Jaisalmer.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center text-xs font-medium border border-white/20 text-white py-2 rounded-lg hover:border-[#D4A017] hover:text-[#D4A017] transition-colors"
                  >
                    Get Price
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 border-2 border-[#D4A017] text-[#D4A017] px-8 py-3 rounded-full font-medium hover:bg-[#D4A017] hover:text-[#101828] transition-colors"
          >
            View Full Fleet <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
