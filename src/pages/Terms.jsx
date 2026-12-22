import { Link } from 'react-router-dom';
import { COMPANY } from '../data/company';

export default function Terms() {
  return (
    <div className="pt-24 pb-16 bg-[#FFFCF5]">
      <div className="container-custom max-w-3xl">
        <h1 className="text-4xl font-bold text-[#101828] mb-2">Terms & Conditions</h1>
        <p className="text-gray-500 mb-8">Last updated: {new Date().getFullYear()}</p>
        <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
          <p>By using the services of Pallavi Tour and Travels, you agree to the following terms and conditions.</p>
          <h2 className="text-xl font-bold text-[#101828]">Booking & Cancellation</h2>
          <p>All bookings are subject to vehicle availability. Cancellation policies may vary based on the type of service booked. Please contact us for specific cancellation terms.</p>
          <h2 className="text-xl font-bold text-[#101828]">Pricing</h2>
          <p>All prices are subject to change without prior notice. Final pricing will be confirmed at the time of booking. Additional charges may apply for toll taxes, parking, and night charges.</p>
          <h2 className="text-xl font-bold text-[#101828]">Liability</h2>
          <p>Pallavi Tour and Travels is not responsible for delays caused by traffic, weather conditions, or other unforeseen circumstances beyond our control.</p>
          <h2 className="text-xl font-bold text-[#101828]">Contact</h2>
          <p>For any queries regarding these terms, contact us at {COMPANY.email} or {COMPANY.phone}.</p>
        </div>
        <Link to="/" className="inline-block mt-8 text-[#D4A017] hover:underline">&larr; Back to Home</Link>
      </div>
    </div>
  );
}
