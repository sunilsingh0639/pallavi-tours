import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FFFCF5] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-[#D4A017] text-9xl font-bold font-serif mb-4">404</div>
        <h1 className="text-3xl font-bold text-[#101828] mb-3">Page Not Found</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist. Let's get you back on track to explore Rajasthan.
        </p>
        <Link to="/"
          className="inline-flex items-center gap-2 bg-[#D4A017] text-[#101828] px-8 py-3.5 rounded-full font-semibold hover:bg-[#F0C040] transition-colors">
          <Home size={18} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
