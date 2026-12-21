import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin, CheckCircle, X, ArrowLeft, MessageCircle } from 'lucide-react';
import { PACKAGES } from '../data/index';
import { WHATSAPP_URL } from '../data/company';

export default function PackageDetail() {
  const { id } = useParams();
  const pkg = PACKAGES.find(p => p.id === id);

  if (!pkg) return (
    <div className="pt-32 text-center px-4">
      <h2 className="text-2xl font-bold text-[#101828]">Package not found</h2>
      <Link to="/packages" className="text-[#D4A017] mt-4 inline-block hover:underline">← Back to Packages</Link>
    </div>
  );

  return (
    <div className="pt-20">
      <div className="relative h-72 overflow-hidden">
        <img src={pkg.image} alt={`${pkg.name} – Jaisalmer`} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Jaisalmer Tour Package</p>
            <h1 className="text-3xl md:text-5xl font-bold text-white">{pkg.name}</h1>
            <p className="text-white/70 mt-2 flex items-center justify-center gap-2">
              <Clock size={16} /> {pkg.duration}
            </p>
          </div>
        </div>
      </div>

      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom max-w-4xl">
          <Link to="/packages" className="inline-flex items-center gap-2 text-[#D4A017] mb-8 hover:gap-3 transition-all text-sm font-medium">
            <ArrowLeft size={16} /> Back to Packages
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {/* Destinations */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="font-bold text-[#101828] text-xl mb-3">Destinations Covered</h2>
                <div className="flex flex-wrap gap-2">
                  {pkg.destinations.map(d => (
                    <span key={d} className="flex items-center gap-1.5 bg-[#D4A017]/10 text-[#D4A017] border border-[#D4A017]/20 px-3 py-1.5 rounded-full text-sm">
                      <MapPin size={12} /> {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="font-bold text-[#101828] text-xl mb-3">Package Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pkg.highlights.map(h => (
                    <div key={h} className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle size={15} className="text-[#D4A017] shrink-0" /> {h}
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h2 className="font-bold text-[#101828] text-lg mb-3">Inclusions</h2>
                  <div className="space-y-2">
                    {pkg.inclusions.map(inc => (
                      <div key={inc} className="flex items-center gap-2 text-gray-600 text-sm">
                        <CheckCircle size={14} className="text-green-500 shrink-0" /> {inc}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h2 className="font-bold text-[#101828] text-lg mb-3">Exclusions</h2>
                  <div className="space-y-2">
                    {pkg.exclusions.map(exc => (
                      <div key={exc} className="flex items-center gap-2 text-gray-600 text-sm">
                        <X size={14} className="text-red-400 shrink-0" /> {exc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-[#101828] rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-bold text-lg mb-1">{pkg.name}</h3>
                <p className="text-white/50 text-sm mb-4 flex items-center gap-1.5">
                  <Clock size={14} /> {pkg.duration}
                </p>
                <p className="text-[#D4A017] font-semibold mb-6">{pkg.priceNote}</p>
                <a
                  href={WHATSAPP_URL(`I'm interested in the ${pkg.name} (${pkg.duration}). Please share pricing and availability.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#D4A017] text-[#101828] py-3 rounded-xl font-semibold hover:bg-[#F0C040] transition-colors"
                >
                  <MessageCircle size={16} /> Enquire Now
                </a>
                <p className="text-white/40 text-xs text-center mt-3">We'll respond within minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
