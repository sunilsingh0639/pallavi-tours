import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../../data/index';
import { WHATSAPP_URL } from '../../data/company';

export default function PackagesSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-[#F3E5CE]/70 via-[#FFFAF1] to-[#FFFAF1]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Tour Packages</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2">Jaisalmer Tour Packages</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Handcrafted Jaisalmer sightseeing and desert tour packages for every traveller --‚¬- from one-day trips to multi-day adventures.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGES.slice(0, 6).map(({ id, name, duration, destinations, highlights, image, priceNote }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-[1.75rem] overflow-hidden premium-card transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={image}
                  alt={name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/70 to-transparent" />
                <div className="absolute top-3 right-3 bg-[#D4A017] text-[#101828] text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Clock size={11} /> {duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#101828] mb-2 text-sm leading-tight">{name}</h3>
                <div className="flex items-start gap-1 text-gray-500 text-xs mb-2">
                  <MapPin size={12} className="mt-0.5 shrink-0 text-[#D4A017]" />
                  <span className="line-clamp-1">{destinations.join(' --‚¬ ')}</span>
                </div>
                <div className="space-y-1 mb-3">
                  {highlights.slice(0, 2).map(h => (
                    <div key={h} className="flex items-center gap-1.5 text-xs text-gray-600">
                      <CheckCircle size={11} className="text-[#D4A017] shrink-0" /> {h}
                    </div>
                  ))}
                </div>
                <p className="text-[#D4A017] text-xs font-semibold mb-3">{priceNote}</p>
                <div className="flex gap-2">
                  <Link
                    to={`/packages/${id}`}
                    className="flex-1 text-center text-xs font-medium border border-[#D4A017] text-[#D4A017] py-1.5 rounded-lg hover:bg-[#D4A017] hover:text-[#101828] transition-colors"
                  >
                    View Details
                  </Link>
                  <a
                    href={WHATSAPP_URL(`I'm interested in the ${name} (${duration}). Please share details.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center text-xs font-medium bg-[#D4A017] text-[#101828] py-1.5 rounded-lg hover:bg-[#F0C040] transition-colors"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 bg-[#101828] text-white px-8 py-3 rounded-full font-medium hover:bg-[#1e2d45] transition-colors"
          >
            View All Packages <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
