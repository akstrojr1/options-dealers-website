import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedCars from '@/components/FeaturedCars';
import PorQueOptions from '@/components/PorQueOptions';
import FinancingSection from '@/components/FinancingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import QuickContactStrip from '@/components/QuickContactStrip';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Options Dealers — Autos Usados en Ponce, Puerto Rico',
  description:
    'Tu dealer de confianza en Ponce, PR. Inventario certificado de SUVs, pickups, sedanes y compactos. Financiamiento flexible para todo crédito. Ponce Bypass Km 227.',
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedCars />
        <PorQueOptions />
        <FinancingSection />
        <TestimonialsSection />
        <QuickContactStrip />
      </main>
      <Footer />
    </>
  );
}
