'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

/* ── Animation primitives (matching reference spec) ───────────────────────── */
const ease = [0.22, 1, 0.36, 1] as const;

const wordReveal = {
  hidden:  { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease, delay: 0.15 + i * 0.1 },
  }),
};

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 20 },
  animate:   { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
});

/* Split the headline into word-spans for the staggered reveal */
const headline = ['TU PRÓXIMO', 'AUTO COMIENZA'];

export default function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background photo */}
      <img
        src="/images/lot-hero.jpg"
        alt="Options Dealers — lote Ponce Bypass Km 227, Ponce, PR"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay — heavy on the left, fades right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.15) 100%)',
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-center px-6 md:px-16">
        <div className="max-w-2xl">

          {/* Eyebrow pill */}
          <motion.span
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest"
          >
            PONCE, PUERTO RICO · DESDE 2015
          </motion.span>

          {/* Headline — each line slides up independently */}
          <h1 className="mt-5 text-white font-black text-5xl md:text-7xl leading-none">
            {headline.map((line, i) => (
              <motion.span
                key={line}
                custom={i}
                variants={wordReveal}
                initial="hidden"
                animate="visible"
                className="block"
              >
                {line}
              </motion.span>
            ))}
            <motion.span
              custom={headline.length}
              variants={wordReveal}
              initial="hidden"
              animate="visible"
              className="block text-[#C0392B]"
            >
              AQUÍ.
            </motion.span>
          </h1>

          {/* Sub-headline */}
          <motion.p {...fadeUp(0.55)} className="mt-5 text-gray-300 text-base md:text-lg leading-relaxed">
            Inventario certificado y financiamiento flexible para todo crédito.
            Más de 10 años ayudando a familias del sur de Puerto Rico.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.7)} className="mt-8 flex gap-4 flex-wrap">
            <Link
              href="/inventario"
              className="bg-[#C0392B] hover:bg-[#A93226] text-white px-8 py-4 rounded-xl font-bold transition-colors"
            >
              Ver Inventario
            </Link>
            <Link
              href="/financiamiento"
              className="bg-white/10 backdrop-blur border border-white/40 text-white hover:bg-white/20 px-8 py-4 rounded-xl font-bold transition-colors"
            >
              Solicitar Financiamiento
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.9 } },
            }}
            className="mt-14 flex gap-10 flex-wrap"
          >
            {[
              { num: '50+',  label: 'Autos disponibles' },
              { num: '4.8★', label: 'Rating en Google' },
              { num: '10+',  label: 'Años en Ponce' },
            ].map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden:   { opacity: 0, y: 16 },
                  visible:  { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                }}
              >
                <div className="text-white font-black text-3xl">{s.num}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 opacity-60">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
