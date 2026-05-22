import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import FinancingSection from '@/components/FinancingSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Financiamiento de Autos en Ponce, PR',
  description:
    'Financiamiento flexible para todo tipo de crédito. Pre-cualifícate hoy sin afectar tu score. Aprobación en menos de 24 horas. Options Dealers, Ponce Bypass Km 227.',
};

export default function FinanciamientoPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Page Hero */}
        <section className="bg-[#0D0D0D] text-white px-6 md:px-12 py-16">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
              FINANCIAMIENTO
            </span>
            <h1 className="font-black text-4xl md:text-5xl mt-4 leading-tight">
              Tu crédito no es un obstáculo.
            </h1>
            <p className="text-gray-400 mt-3 leading-relaxed max-w-2xl">
              Trabajamos con múltiples instituciones financieras para encontrarte la mejor tasa disponible,
              sin importar tu historial crediticio. Pre-cualifícate hoy, sin afectar tu score.
            </p>
          </div>
        </section>

        <FinancingSection />
      </main>
      <Footer />
    </>
  );
}
