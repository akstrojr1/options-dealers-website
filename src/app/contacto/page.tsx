import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import LeadForm from '@/components/LeadForm';
import { mockCars } from '@/data/mockCars';

export const metadata: Metadata = {
  title: 'Contacto — Options Dealers Ponce, PR',
  description:
    'Visítanos en Ponce Bypass Km 227 o contáctanos por WhatsApp al (787) 913-0101. Lunes a sábado 9am–6pm. Options Dealers, tu dealer de confianza en Ponce.',
};

export default function ContactoPage() {
  const vehicles = mockCars
    .filter((c) => c.estatus === 'disponible')
    .map((c) => `${c.año} ${c.marca} ${c.modelo} ${c.trim}`.trim());

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Page Hero */}
        <section className="bg-[#0D0D0D] text-white px-6 md:px-12 py-16">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
              CONTACTO
            </span>
            <h1 className="font-black text-4xl md:text-5xl mt-4 leading-tight">
              Estamos aquí para ayudarte.
            </h1>
            <p className="text-gray-400 mt-3 leading-relaxed max-w-2xl">
              Visítanos en el Ponce Bypass Km 227, escríbenos por WhatsApp o llámanos directamente.
              Un asesor está listo para orientarte sin compromiso.
            </p>
          </div>
        </section>

        {/* Lead form */}
        <section className="py-16 px-6 md:px-12 bg-[var(--od-silver)]">
          <div className="max-w-2xl mx-auto">
            <span className="inline-block bg-[var(--od-red)] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest uppercase">
              CONSULTA RÁPIDA
            </span>
            <h2 className="font-black text-3xl md:text-4xl text-[var(--od-black)] mt-4">
              Cuéntanos qué buscas.
            </h2>
            <p className="text-[var(--od-gray)] mt-3 mb-8">
              Completa el formulario y un asesor te responderá por WhatsApp de inmediato.
            </p>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              <LeadForm vehicles={vehicles} />
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
