import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../../data/index';
import { WHATSAPP_URL } from '../../data/company';

// Show first 6 on homepage
const FEATURED = DESTINATIONS.slice(0, 6);

export default function DestinationsSection() {
  return (
    <section className="section-padding sand-pattern bg-[#FFFAF1]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Explore Jaisalmer</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2">Explore Jaisalmer Attractions</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Discover the iconic forts, golden dunes, ancient havelis, and sacred temples of Jaisalmer with our expert local drivers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED.map(({ id, name, description, image, highlights }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative rounded-[1.75rem] overflow-hidden cursor-pointer premium-card ${
                i === 0 || i === 3 ? 'h-[22rem] lg:h-[26rem]' : 'h-[22rem]'
              } ${i === 0 ? 'lg:col-span-2' : ''}`}
            >
              <img
                src={image}
                alt={name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/92 via-[#101828]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-lg font-serif mb-1 leading-snug">{name}</h3>
                <p className="text-white/70 text-xs mb-2 line-clamp-2">{description}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {highlights.slice(0, 2).map(h => (
                    <span key={h} className="text-xs bg-[#D4A017]/20 text-[#D4A017] border border-[#D4A017]/30 px-2 py-0.5 rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Link
                    to="/destinations"
                    className="inline-flex items-center gap-1 text-[#D4A017] text-xs font-medium hover:gap-2 transition-all"
                  >
                    Explore <ArrowRight size={12} />
                  </Link>
                  <a
                    href={WHATSAPP_URL(`I want to visit ${name} in Jaisalmer. Please share taxi details.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-[#D4A017] text-[#101828] px-3 py-1 rounded-full font-medium hover:bg-[#F0C040] transition-colors"
                  >
                    Book Taxi
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 bg-[#D4A017] text-[#101828] px-8 py-3 rounded-full font-semibold hover:bg-[#F0C040] transition-colors"
          >
            View All Jaisalmer Attractions <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
