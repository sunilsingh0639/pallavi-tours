import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/index';

const CATEGORIES = ['All', 'destinations', 'desert', 'vehicles', 'travel'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === filter);

  const navigate = (dir) => {
    const idx = filtered.findIndex(img => img.id === lightbox.id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  return (
    <div className="pt-20">
      <div className="relative h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=80"
          alt="Gallery" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#101828]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest mb-2">Photos</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Gallery</h1>
          </div>
        </div>
      </div>

      <section className="section-padding bg-[#FFFCF5]">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === c ? 'bg-[#D4A017] text-[#101828]' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#D4A017] hover:text-[#D4A017]'}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <motion.div key={img.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
                onClick={() => setLightbox(img)}>
                <img src={img.src} alt={img.alt} loading="lazy"
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[#101828]/0 group-hover:bg-[#101828]/40 transition-colors flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white hover:text-[#D4A017]">
              <X size={28} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 text-white hover:text-[#D4A017]">
              <ChevronLeft size={36} />
            </button>
            <img src={lightbox.src} alt={lightbox.alt} className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={e => e.stopPropagation()} />
            <button onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 text-white hover:text-[#D4A017]">
              <ChevronRight size={36} />
            </button>
            <p className="absolute bottom-4 text-white/70 text-sm">{lightbox.alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
