import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import TradeInSection from '@/components/TradeInSection';
import SolicitudVentaForm from '@/components/SolicitudVentaForm';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Vende Tu Auto — Options Dealers Ponce, PR',
  description:
    'Vende o cambia tu vehículo en Options Dealers, Ponce, Puerto Rico. Evaluación presencial sin compromiso. Proceso rápido y pago justo. Ponce Bypass Km 227.',
};

export default function VendeTuAutoPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Page Hero */}
        <section className="bg-[#0D0D0D] text-white px-6 md:px-12 pt-16 pb-0">
          <div className="max-w-3xl pb-12">
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
              VENDE TU AUTO
            </span>
            <h1 className="font-black text-4xl md:text-5xl mt-4 leading-tight">
              Convierte tu auto en efectivo.
            </h1>
            <p className="text-gray-400 mt-3 leading-relaxed max-w-2xl">
              Compramos tu vehículo o lo tomamos como parte de pago (trade-in).
              El valor final se determina mediante una evaluación presencial del vehículo.
              Sin compromiso.
            </p>
          </div>
          {/* Red accent divider — visually closes the hero and opens the next section */}
          <div className="h-1 w-full bg-[#C0392B]" />
        </section>

        <TradeInSection />
        <section className="bg-[#F5F5F5] py-20 px-6 md:px-12">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
                SOLICITUD GRATIS
              </span>
              <h2 className="font-black text-3xl text-[#0D0D0D] mt-4">
                ¿Cuánto vale tu auto?
              </h2>
              <p className="text-gray-500 mt-2 text-sm">
                Completa el formulario y te respondemos en menos de 24 horas.
              </p>
            </div>
            <SolicitudVentaForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
