import Hero from '../components/home/Hero';
import BookingForm from '../components/home/BookingForm';
import Highlights from '../components/home/Highlights';
import ServicesSection from '../components/home/ServicesSection';
import FleetSection from '../components/home/FleetSection';
import DestinationsSection from '../components/home/DestinationsSection';
import PackagesSection from '../components/home/PackagesSection';
import Testimonials from '../components/home/Testimonials';
import FAQ from '../components/home/FAQ';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <BookingForm />
      <Highlights />
      <ServicesSection />
      <FleetSection />
      <DestinationsSection />
      <PackagesSection />
      <Testimonials />
      <CTABanner />
      <FAQ />
    </>
  );
}
