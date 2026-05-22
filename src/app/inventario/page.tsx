import Navbar from '@/components/Navbar';
import ShowroomGrid from '@/components/ShowroomGrid';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Inventario - Carros Usados en Ponce - Options Dealer',
  description: 'Explora nuestro inventario de SUVs, pick-ups, sedanes y compactos en Ponce, Puerto Rico. Filtra por tipo, precio y garantia. Financiamiento disponible.',
};

export default function InventarioPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F5F5F5]">
        <section className="bg-[#0D0D0D] text-white px-6 md:px-12 py-12">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">INVENTARIO</span>
            <h1 className="font-black text-3xl md:text-5xl mt-4 leading-tight">Encuentra tu pr&oacute;ximo auto.</h1>
            <p className="text-gray-400 mt-3 leading-relaxed max-w-2xl">SUVs, pick-ups, sedanes y compactos disponibles ahora en nuestro lote en el Ponce Bypass. Filtra por tipo, precio o garant&iacute;a.</p>
          </div>
        </section>
        <ShowroomGrid />
      </main>
      <Footer />
    </>
  );
}
