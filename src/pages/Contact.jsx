import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '../data/company';

const SERVICES_LIST = [
  'Jaisalmer Local Sightseeing',
  'Airport Pickup & Drop',
  'Railway Station Transfer',
  'Sam Sand Dunes Desert Safari',
  'Tanot Mata & Longewala Tour',
  'Kuldhara Village Tour',
  'Hotel Pickup & Drop',
  'Customized Jaisalmer Tour',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', service: '', message: '' });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.mobile || !/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Enter valid 10-digit number';
    if (!form.message.trim()) e.message = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const msg =
      `*Contact Enquiry – Jaisalmer Taxi*\n\n` +
      `Name: ${form.name}\n` +
      `Mobile: ${form.mobile}\n` +
      `Email: ${form.email || 'N/A'}\n` +
      `Service: ${form.service || 'N/A'}\n` +
      `Message: ${form.message}`;
    window.open(WHATSAPP_URL(msg), '_blank');
  };

  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
          alt="Contact Pallavi Tour and Travels Jaisalmer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Get In Touch</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Contact Us</h1>
            <p className="text-white/70 mt-2 text-sm">Jaisalmer Taxi Booking – Available 24/7</p>
          </div>
        </div>
      </div>

      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <h2 className="text-2xl font-bold text-[#101828] mb-6">Get In Touch</h2>

              {[
                { icon: Phone, label: 'Primary Phone', value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
                { icon: Phone, label: 'Alternate Phone', value: COMPANY.phone2, href: `tel:${COMPANY.phone2}` },
                { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { icon: MapPin, label: 'Address', value: COMPANY.address },
                { icon: Clock, label: 'Availability', value: COMPANY.hours },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-gray-100">
                  <div className="w-9 h-9 bg-[#D4A017]/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#D4A017]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    {href ? (
                      <a href={href} className="text-[#101828] text-sm font-medium hover:text-[#D4A017] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-[#101828] text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <a
                href={WHATSAPP_URL('Hello, I need Jaisalmer taxi assistance.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-400 transition-colors mt-2"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-[#101828] mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Full Name *</label>
                    <input
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#D4A017]'}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Mobile Number *</label>
                    <input
                      value={form.mobile}
                      onChange={e => set('mobile', e.target.value)}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.mobile ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#D4A017]'}`}
                    />
                    {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4A017] text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Service Required</label>
                    <select
                      value={form.service}
                      onChange={e => set('service', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4A017] text-sm outline-none transition-colors"
                    >
                      <option value="">Select service</option>
                      {SERVICES_LIST.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1.5 block">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={e => set('message', e.target.value)}
                    placeholder="Tell us about your Jaisalmer travel requirements..."
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors resize-none ${errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#D4A017]'}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-[#D4A017] text-[#101828] px-8 py-3.5 rounded-full font-semibold hover:bg-[#F0C040] transition-all hover:scale-105"
                >
                  <Send size={16} /> Send via WhatsApp
                </button>
              </form>
            </motion.div>
          </div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 rounded-2xl overflow-hidden h-72 border border-gray-100 shadow-sm"
          >
            <iframe
              src={`https://maps.google.com/maps?q=${COMPANY.mapQuery}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pallavi Tour and Travels – Jaisalmer Location"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
