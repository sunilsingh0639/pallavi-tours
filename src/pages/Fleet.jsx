import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Luggage, Wind, CheckCircle } from 'lucide-react';
import { FLEET } from '../data/index';
import { WHATSAPP_URL } from '../data/company';

const FILTERS = ['All', 'Sedan', 'SUV', 'Premium SUV', 'Tempo Traveller'];

export default function Fleet() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? FLEET : FLEET.filter(v => v.name === filter);

  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1920&q=80"
          alt="Jaisalmer Taxi Fleet"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Vehicles</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Our Fleet</h1>
            <p className="text-white/70 mt-2 text-sm">Sedan • SUV • Innova Crysta • Tempo Traveller</p>
          </div>
        </div>
      </div>

      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-[#D4A017] text-[#101828]'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-[#D4A017] hover:text-[#D4A017]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(({ id, name, model, passengers, luggage, ac, features, image, priceNote }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={image}
                    alt={`${name} – ${model} – Jaisalmer Taxi`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#D4A017] text-[#101828] text-xs font-bold px-2.5 py-1 rounded-full">
                    {name}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#101828] text-lg mb-2">{model}</h3>
                  <div className="flex gap-4 text-gray-500 text-sm mb-3">
                    <span className="flex items-center gap-1"><Users size={14} /> {passengers} Seats</span>
                    <span className="flex items-center gap-1"><Luggage size={14} /> {luggage} Bags</span>
                    {ac && <span className="flex items-center gap-1"><Wind size={14} /> AC</span>}
                  </div>
                  <div className="space-y-1.5 mb-4">
                    {features.map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={13} className="text-[#D4A017] shrink-0" /> {f}
                      </div>
                    ))}
                  </div>
                  <p className="text-[#D4A017] text-sm font-semibold mb-4">{priceNote}</p>
                  <div className="flex gap-2">
                    <a
                      href={WHATSAPP_URL(`I want to book a ${name} (${model}) for Jaisalmer sightseeing.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-sm font-medium bg-[#D4A017] text-[#101828] py-2.5 rounded-xl hover:bg-[#F0C040] transition-colors"
                    >
                      Book Now
                    </a>
                    <a
                      href={WHATSAPP_URL(`Please share pricing for ${name} (${model}) in Jaisalmer.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-sm font-medium border border-gray-200 text-gray-600 py-2.5 rounded-xl hover:border-[#D4A017] hover:text-[#D4A017] transition-colors"
                    >
                      Get Price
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
