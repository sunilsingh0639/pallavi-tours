import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Users, Car, ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../../data/company';

const TRIP_TYPES = ['One Way', 'Round Trip', 'Local Sightseeing', 'Airport Transfer', 'Outstation Trip'];
const VEHICLES = ['Sedan (4 Seater)', 'SUV (7 Seater)', 'Premium SUV', 'Tempo Traveller'];

export default function BookingForm() {
  const [tripType, setTripType] = useState('One Way');
  const [form, setForm] = useState({ pickup: '', drop: '', date: '', time: '', returnDate: '', vehicle: '', passengers: '', name: '', mobile: '' });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.pickup) e.pickup = 'Required';
    if (!form.drop && tripType !== 'Local Sightseeing') e.drop = 'Required';
    if (!form.date) e.date = 'Required';
    if (!form.name) e.name = 'Required';
    if (!form.mobile || !/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Enter valid 10-digit mobile number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const msg = `*Taxi Booking Enquiry*\n\nTrip Type: ${tripType}\nPickup: ${form.pickup}\nDrop: ${form.drop || 'N/A'}\nDate: ${form.date}\nTime: ${form.time}\n${tripType === 'Round Trip' ? `Return Date: ${form.returnDate}\n` : ''}Vehicle: ${form.vehicle}\nPassengers: ${form.passengers}\nName: ${form.name}\nMobile: ${form.mobile}`;
    window.open(WHATSAPP_URL(msg), '_blank');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="relative z-20 -mt-16 pb-8 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#D4A017]/20">
          <div className="bg-gradient-to-r from-[#101828] to-[#1e2d45] px-6 py-4">
            <h2 className="text-white font-bold text-lg font-serif">Book Your Taxi</h2>
            <p className="text-white/60 text-sm">Fill in your trip details and we'll get back to you instantly</p>
          </div>

          {/* Trip Type Tabs */}
          <div className="flex overflow-x-auto border-b border-gray-100 bg-[#FFFCF5]">
            {TRIP_TYPES.map(t => (
              <button key={t} onClick={() => setTripType(t)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${tripType === t ? 'border-[#D4A017] text-[#D4A017]' : 'border-transparent text-gray-500 hover:text-[#101828]'}`}>
                {t}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Field label="Pickup Location" icon={<MapPin size={16} />} error={errors.pickup}>
                <input value={form.pickup} onChange={e => set('pickup', e.target.value)}
                  placeholder="Enter pickup location" className={inputCls(errors.pickup)} />
              </Field>

              {tripType !== 'Local Sightseeing' && (
                <Field label="Drop Location" icon={<MapPin size={16} />} error={errors.drop}>
                  <input value={form.drop} onChange={e => set('drop', e.target.value)}
                    placeholder="Enter drop location" className={inputCls(errors.drop)} />
                </Field>
              )}

              <Field label="Pickup Date" icon={<Calendar size={16} />} error={errors.date}>
                <input type="date" min={today} value={form.date} onChange={e => set('date', e.target.value)}
                  className={inputCls(errors.date)} />
              </Field>

              <Field label="Pickup Time" icon={<Clock size={16} />}>
                <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
                  className={inputCls()} />
              </Field>

              {tripType === 'Round Trip' && (
                <Field label="Return Date" icon={<Calendar size={16} />}>
                  <input type="date" min={form.date || today} value={form.returnDate}
                    onChange={e => set('returnDate', e.target.value)} className={inputCls()} />
                </Field>
              )}

              <Field label="Vehicle Type" icon={<Car size={16} />}>
                <select value={form.vehicle} onChange={e => set('vehicle', e.target.value)} className={inputCls()}>
                  <option value="">Select vehicle</option>
                  {VEHICLES.map(v => <option key={v}>{v}</option>)}
                </select>
              </Field>

              <Field label="Passengers" icon={<Users size={16} />}>
                <select value={form.passengers} onChange={e => set('passengers', e.target.value)} className={inputCls()}>
                  <option value="">Select</option>
                  {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <option key={n}>{n}</option>)}
                </select>
              </Field>

              <Field label="Your Name" error={errors.name}>
                <input value={form.name} onChange={e => set('name', e.target.value)}
                  placeholder="Full name" className={inputCls(errors.name)} />
              </Field>

              <Field label="Mobile Number" error={errors.mobile}>
                <input value={form.mobile} onChange={e => set('mobile', e.target.value)}
                  placeholder="10-digit mobile number" maxLength={10} className={inputCls(errors.mobile)} />
              </Field>
            </div>

            <button type="submit"
              className="mt-6 w-full sm:w-auto flex items-center justify-center gap-2 bg-[#D4A017] text-[#101828] px-10 py-3.5 rounded-full font-semibold text-base hover:bg-[#F0C040] transition-all hover:scale-105">
              Send Enquiry via WhatsApp <ArrowRight size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

const inputCls = (err) =>
  `w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors ${err ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#D4A017]'}`;

function Field({ label, icon, error, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mb-1.5">
        {icon && <span className="text-[#D4A017]">{icon}</span>} {label}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
