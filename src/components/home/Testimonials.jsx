import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { TESTIMONIALS } from '../../data/index';

export default function Testimonials() {
  return (
    <section className="section-padding bg-[#101828] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle, #D4A017 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <span className="text-[#D4A017] text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">What Our Customers Say</h2>
        </motion.div>

        <Swiper modules={[Autoplay, Pagination]} spaceBetween={24} slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 4000, disableOnInteraction: false }} pagination={{ clickable: true }}
          className="pb-10">
          {TESTIMONIALS.map(({ id, name, location, rating, review }) => (
            <SwiperSlide key={id}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full">
                <Quote size={28} className="text-[#D4A017] mb-3 opacity-60" />
                <p className="text-white/70 text-sm leading-relaxed mb-4">"{review}"</p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-[#D4A017] fill-[#D4A017]" />
                  ))}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-white/40 text-xs">{location}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
