import { motion } from 'framer-motion';
import { CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '../data/company';

const WHY_US = [
  'Dedicated Jaisalmer taxi and tourism specialists',
  'Verified, licensed, and professional local drivers',
  'Well-maintained and clean air-conditioned vehicles',
  'Transparent pricing with no hidden charges',
  'Available 24/7 for all your Jaisalmer travel needs',
  'Deep local knowledge of every Jaisalmer attraction',
  'Customized Jaisalmer sightseeing packages',
  'Timely pickup and drop services guaranteed',
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Page Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=80"
          alt="Jaisalmer Fort – About Pallavi Tour and Travels"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">About Us</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Pallavi Tour & Travels</h1>
            <p className="text-white/70 mt-2 text-sm">Your Trusted Jaisalmer Taxi & Travel Partner</p>
          </div>
        </div>
      </div>

      {/* About Content */}
      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2 mb-4">
                Jaisalmer's Trusted Taxi & Travel Partner
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Pallavi Tour and Travels is a premier taxi and travel service provider based in Jaisalmer, Rajasthan. We specialize in providing comfortable, reliable, and affordable taxi services exclusively for tourists and travellers exploring the Golden City of Jaisalmer.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our team of experienced and knowledgeable local drivers ensures that every journey is safe, comfortable, and memorable. Whether you're visiting Jaisalmer Fort, heading to Sam Sand Dunes for a desert safari, exploring Kuldhara Village, or visiting Tanot Mata Temple — we have the perfect vehicle and service for you.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We take pride in our deep understanding of Jaisalmer's culture, heritage, and tourist attractions, allowing us to provide personalized travel experiences that go beyond just transportation.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center gap-2 bg-[#D4A017] text-[#101828] px-6 py-3 rounded-full font-semibold hover:bg-[#F0C040] transition-colors"
                >
                  <Phone size={16} /> Call Us Now
                </a>
                <a
                  href={WHATSAPP_URL('Hello, I want to know more about your Jaisalmer taxi services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-400 transition-colors"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80"
                  alt="Sam Sand Dunes – Jaisalmer Desert Safari"
                  className="rounded-2xl w-full h-80 object-cover"
                />
                <div className="absolute -bottom-4 -left-4 bg-[#D4A017] text-[#101828] p-4 rounded-xl shadow-lg">
                  <p className="font-bold text-2xl">24/7</p>
                  <p className="text-sm font-medium">Available</p>
                </div>
                <div className="absolute -top-4 -right-4 bg-[#101828] text-white p-4 rounded-xl shadow-lg">
                  <p className="font-bold text-lg">Jaisalmer</p>
                  <p className="text-[#D4A017] text-xs font-medium">Golden City</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-[#101828]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Why Travel With Pallavi Tour</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {WHY_US.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <CheckCircle size={18} className="text-[#D4A017] shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
