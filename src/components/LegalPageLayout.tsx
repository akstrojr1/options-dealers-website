import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface Props {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalPageLayout({ title, lastUpdated, children }: Props) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Dark hero banner */}
        <section className="bg-[#1a1a1a] text-white px-6 md:px-12 py-16">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-gray-500 text-xs mb-6" aria-label="Ruta">
              <Link href="/" className="hover:text-gray-300 transition-colors">Inicio</Link>
              <span>/</span>
              <span className="text-gray-400">{title}</span>
            </nav>
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest mb-4">
              LEGAL
            </span>
            <h1 className="font-black text-4xl md:text-5xl leading-tight">{title}</h1>
            <p className="text-gray-400 mt-3 text-sm">Última actualización: {lastUpdated}</p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-white py-16 px-6 md:px-12">
          <div className="max-w-3xl prose prose-gray prose-headings:font-black prose-headings:text-[#0D0D0D] prose-a:text-[#C0392B]">
            {children}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
