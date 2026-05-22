import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import TeamSection from '@/components/TeamSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Nosotros — Options Dealers Ponce, PR',
  description:
    'Conoce Options Dealers, tu dealer de confianza en Ponce, Puerto Rico desde 2015. Inventario certificado, financiamiento flexible y servicio al cliente sin igual en el Ponce Bypass Km 227.',
};

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Page Hero */}
        <section className="bg-[#0D0D0D] text-white px-6 md:px-12 py-16">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
              NOSOTROS
            </span>
            <h1 className="font-black text-4xl md:text-5xl mt-4 leading-tight">
              Tu dealer de confianza en Ponce.
            </h1>
            <p className="text-gray-400 mt-3 leading-relaxed max-w-2xl">
              Desde el Bypass Km 227, ayudamos a las familias de Puerto Rico a encontrar
              el vehículo correcto al precio justo, con financiamiento para todo tipo de crédito.
            </p>
          </div>
        </section>

        <AboutSection />
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
