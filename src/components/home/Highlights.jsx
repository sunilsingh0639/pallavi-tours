import { motion } from 'framer-motion';
import { Shield, Clock, MapPin, Star, Headphones, Wallet } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Shield, title: 'Professional Drivers', desc: 'Experienced, verified, and courteous drivers for a safe journey.' },
  { icon: Clock, title: '24/7 Availability', desc: 'Round-the-clock service for all your travel needs, any time of day.' },
  { icon: MapPin, title: 'Local Expertise', desc: 'Deep knowledge of Jaisalmer and Rajasthan routes and attractions.' },
  { icon: Star, title: 'Comfortable Vehicles', desc: 'Well-maintained, clean, and air-conditioned vehicles for your comfort.' },
  { icon: Wallet, title: 'Transparent Pricing', desc: 'No hidden charges. Clear and affordable pricing for all services.' },
  { icon: Headphones, title: 'Customer Support', desc: 'Dedicated support team available to assist you throughout your trip.' },
];

export default function Highlights() {
  return (
    <section className="section-padding bg-[#FFFCF5]">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mt-2">Travel With Confidence</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Experience the best of Rajasthan with our premium taxi services designed for your comfort and convenience.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#D4A017]/30 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#D4A017]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4A017] transition-colors">
                <Icon size={22} className="text-[#D4A017] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#101828] mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
