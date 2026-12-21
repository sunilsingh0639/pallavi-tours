import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../data/index';
import { WHATSAPP_URL } from '../data/company';

export default function Packages() {
  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=80"
          alt="Jaisalmer Tour Packages"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Travel Packages</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Jaisalmer Tour Packages</h1>
            <p className="text-white/70 mt-2 text-sm">Sightseeing • Desert Safari • Heritage Tours</p>
          </div>
        </div>
      </div>

      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-gray-500 max-w-2xl mx-auto">
              Explore Jaisalmer with our carefully curated tour packages — from one-day sightseeing to multi-day desert adventures. All packages are exclusively focused on Jaisalmer and its surrounding attractions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PACKAGES.map(({ id, name, duration, destinations, highlights, inclusions, exclusions, image, priceNote }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={image}
                    alt={`${name} – Jaisalmer`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/70 to-transparent" />
                  <div className="absolute top-4 right-4 bg-[#D4A017] text-[#101828] text-sm font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Clock size={13} /> {duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-[#101828] text-xl mb-2">{name}</h3>
                  <div className="flex items-start gap-1.5 text-gray-500 text-sm mb-4">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-[#D4A017]" />
                    <span>{destinations.join(' → ')}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Highlights</p>
                      <div className="space-y-1">
                        {highlights.map(h => (
                          <div key={h} className="flex items-center gap-1.5 text-xs text-gray-600">
                            <CheckCircle size={11} className="text-[#D4A017] shrink-0" /> {h}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Inclusions</p>
                      <div className="space-y-1">
                        {inclusions.map(inc => (
                          <div key={inc} className="flex items-center gap-1.5 text-xs text-gray-600">
                            <CheckCircle size={11} className="text-green-500 shrink-0" /> {inc}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-[#D4A017] font-semibold mb-4">{priceNote}</p>

                  <div className="flex gap-3">
                    <Link
                      to={`/packages/${id}`}
                      className="flex-1 text-center text-sm font-medium border border-[#D4A017] text-[#D4A017] py-2.5 rounded-xl hover:bg-[#D4A017] hover:text-[#101828] transition-colors"
                    >
                      View Details
                    </Link>
                    <a
                      href={WHATSAPP_URL(`I'm interested in the ${name} (${duration}). Please share details and pricing.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-sm font-medium bg-[#D4A017] text-[#101828] py-2.5 rounded-xl hover:bg-[#F0C040] transition-colors"
                    >
                      Enquire Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
