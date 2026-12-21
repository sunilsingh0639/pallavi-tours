import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { DESTINATIONS } from '../data/index';
import { WHATSAPP_URL } from '../data/company';

export default function Destinations() {
  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=80"
          alt="Jaisalmer Attractions"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Explore Jaisalmer</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Jaisalmer Attractions</h1>
            <p className="text-white/70 mt-2 text-sm">Forts • Havelis • Sand Dunes • Temples • Villages</p>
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
            <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Tourist Attractions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2">Explore Jaisalmer Attractions</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              From the magnificent Sonar Quila to the mystical Kuldhara Village and the golden Sam Sand Dunes — explore every corner of Jaisalmer with our expert local drivers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map(({ id, name, description, image, highlights }, i) => (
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
                    alt={`${name} – Jaisalmer`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/70 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <h3 className="text-white font-bold text-lg font-serif leading-tight">{name}</h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {highlights.map(h => (
                      <span key={h} className="text-xs bg-[#D4A017]/10 text-[#D4A017] border border-[#D4A017]/20 px-2 py-0.5 rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={WHATSAPP_URL(`I want to visit ${name} in Jaisalmer. Please share taxi details and pricing.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-sm font-medium bg-[#D4A017] text-[#101828] py-2.5 rounded-xl hover:bg-[#F0C040] transition-colors"
                    >
                      Book Taxi
                    </a>
                    <a
                      href={WHATSAPP_URL(`Please share more information about ${name} in Jaisalmer.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-sm font-medium border border-gray-200 text-gray-600 py-2.5 rounded-xl hover:border-[#D4A017] hover:text-[#D4A017] transition-colors"
                    >
                      Enquire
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
