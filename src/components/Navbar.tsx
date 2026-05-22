'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Logo from '@/components/Logo';

const navLinks = [
  { label: 'Inicio',          href: '/' },
  { label: 'Inventario',      href: '/inventario' },
  { label: 'Financiamiento',  href: '/financiamiento' },
  { label: 'Vende tu Auto',   href: '/vende-tu-auto' },
  { label: 'Nosotros',        href: '/nosotros' },
];

export default function Navbar() {
  const pathname  = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled,   setScrolled]   = useState(false);

  // On the home page the hero is full-screen dark — start transparent.
  // On all other pages start solid immediately.
  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <nav
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          transparent
            ? 'bg-transparent border-b border-transparent'
            : 'bg-white border-b border-gray-200 shadow-sm',
        ].join(' ')}
      >
        <div className="flex items-center justify-between px-6 md:px-12 h-16">
          <Link href="/" aria-label="Options Dealers — Inicio">
            <Logo variant={transparent ? 'overlay' : 'dark'} />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    'text-sm font-medium transition-colors',
                    active
                      ? 'text-[#C0392B] border-b-2 border-[#C0392B] pb-0.5 font-semibold'
                      : transparent
                        ? 'text-white/90 hover:text-white'
                        : 'text-gray-600 hover:text-[#C0392B]',
                  ].join(' ')}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <span className={`text-sm ${transparent ? 'text-white/70' : 'text-gray-500'}`}>
              (787) 913-0101
            </span>
            <Link
              href="/financiamiento"
              className={[
                'px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200',
                transparent
                  ? 'border border-white text-white hover:bg-white hover:text-[#C0392B]'
                  : 'bg-[#C0392B] hover:bg-[#A93226] text-white',
              ].join(' ')}
            >
              Pre-Califícate
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 ${transparent ? 'text-white' : 'text-gray-600'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[52px] px-6 border-b border-gray-100 text-gray-700 text-base font-medium hover:text-[#C0392B] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 py-4">
              <Link
                href="/financiamiento"
                onClick={() => setMobileOpen(false)}
                className="block w-full bg-[#C0392B] hover:bg-[#A93226] text-white text-center py-3 rounded-xl font-bold text-sm transition-colors"
              >
                Pre-Califícate
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer — only on non-home pages since the hero is full-screen on home */}
      {!isHome && <div className="h-16" />}

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-200 z-50 flex">
        <a
          href="tel:+17879130101"
          className="flex-1 py-4 flex items-center justify-center gap-2 text-[#C0392B] font-bold text-sm border-r border-gray-200"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.06 6.06l1.27-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Llamar
        </a>
        <a
          href="https://wa.me/17879130101?text=Hola%2C%20me%20interesa%20m%C3%A1s%20informaci%C3%B3n."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-4 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold text-sm"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          WhatsApp
        </a>
      </div>
    </>
  );
}
