import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Plane, Train, Crown, Sun, ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/index';
import { WHATSAPP_URL } from '../../data/company';

const ICONS = { MapPin, Navigation, Plane, Train, Crown, Sun, ArrowRight, Briefcase: ArrowRight };

export default function ServicesSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-[#F5E6CC]/30 to-[#FFFCF5]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2">Jaisalmer Taxi Services</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            From Jaisalmer Fort sightseeing to Sam Sand Dunes desert safari --‚¬- we cover every corner of the Golden City.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ id, title, description, image, icon }, i) => {
            const Icon = ICONS[icon] || MapPin;
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/60 to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 bg-[#D4A017] rounded-xl flex items-center justify-center">
                    <Icon size={18} className="text-[#101828]" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#101828] mb-1.5 text-sm leading-snug">{title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{description}</p>
                  <div className="flex gap-2">
                    <Link
                      to="/services"
                      className="flex-1 text-center text-xs font-medium text-[#D4A017] border border-[#D4A017] py-1.5 rounded-lg hover:bg-[#D4A017] hover:text-[#101828] transition-colors"
                    >
                      Explore
                    </Link>
                    <a
                      href={WHATSAPP_URL(`I want to book: ${title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-xs font-medium bg-[#D4A017] text-[#101828] py-1.5 rounded-lg hover:bg-[#F0C040] transition-colors"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-[#101828] text-white px-8 py-3 rounded-full font-medium hover:bg-[#1e2d45] transition-colors"
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
