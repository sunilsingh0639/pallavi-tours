import { Link } from 'react-router-dom';
import { COMPANY } from '../data/company';

export default function Privacy() {
  return (
    <div className="pt-24 pb-16 bg-[#FFFCF5]">
      <div className="container-custom max-w-3xl">
        <h1 className="text-4xl font-bold text-[#101828] mb-2">Privacy Policy</h1>
        <p className="text-gray-500 mb-8">Last updated: {new Date().getFullYear()}</p>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 text-sm leading-relaxed">
          <p>Pallavi Tour and Travels ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website or services.</p>
          <h2 className="text-xl font-bold text-[#101828]">Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, mobile number, email address, and travel details when you make a booking enquiry or contact us.</p>
          <h2 className="text-xl font-bold text-[#101828]">How We Use Your Information</h2>
          <p>We use the information we collect to process your booking enquiries, communicate with you about our services, and improve our website and services.</p>
          <h2 className="text-xl font-bold text-[#101828]">Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at {COMPANY.email} or call {COMPANY.phone}.</p>
        </div>
        <Link to="/" className="inline-block mt-8 text-[#D4A017] hover:underline">&larr; Back to Home</Link>
      </div>
    </div>
  );
}
