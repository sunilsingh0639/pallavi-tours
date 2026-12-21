import { motion } from 'framer-motion';
import { MapPin, Navigation, Plane, Train, Crown, Sun, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/index';
import { WHATSAPP_URL } from '../data/company';

const ICONS = { MapPin, Navigation, Plane, Train, Crown, Sun, ArrowRight, Briefcase: ArrowRight };

export default function Services() {
  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
          alt="Jaisalmer Taxi Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">What We Offer</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Jaisalmer Taxi Services</h1>
            <p className="text-white/70 mt-2 text-sm">Local Sightseeing • Desert Safari • Airport & Railway Transfers</p>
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
              Pallavi Tour and Travels provides dedicated taxi services exclusively in Jaisalmer — covering every attraction, transfer, and desert adventure the Golden City has to offer.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map(({ id, title, description, image, icon }, i) => {
              const Icon = ICONS[icon] || MapPin;
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/60 to-transparent" />
                    <div className="absolute top-4 left-4 w-10 h-10 bg-[#D4A017] rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-[#101828]" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-[#101828] text-lg mb-2">{title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
                    <div className="flex gap-2">
                      <a
                        href={WHATSAPP_URL(`I want to book: ${title}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center text-sm font-medium bg-[#D4A017] text-[#101828] py-2.5 rounded-xl hover:bg-[#F0C040] transition-colors"
                      >
                        Book Now
                      </a>
                      <a
                        href={WHATSAPP_URL(`Please share more details about: ${title}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center text-sm font-medium border border-gray-200 text-gray-600 py-2.5 rounded-xl hover:border-[#D4A017] hover:text-[#D4A017] transition-colors"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
