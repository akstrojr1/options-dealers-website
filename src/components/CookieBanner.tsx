'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'od_cookie_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // localStorage blocked (private browsing, etc.) — just don't show
    }
  }, []);

  function dismiss(choice: 'accepted' | 'managed') {
    try { localStorage.setItem(STORAGE_KEY, choice); } catch { /* noop */ }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0,   opacity: 1 }}
          exit={{    y: 100, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[56px] md:bottom-0 left-0 right-0 z-40 bg-[#1a1a1a] text-white px-6 py-4 md:px-12 md:py-5 shadow-2xl"
          role="dialog"
          aria-label="Aviso de cookies"
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-sm text-gray-300 flex-1 leading-relaxed">
              Utilizamos cookies para mejorar tu experiencia de navegación.
              Al continuar, aceptas nuestro uso de cookies.{' '}
              <Link
                href="/cookies"
                className="text-[#C0392B] hover:underline font-medium"
              >
                Política de Cookies
              </Link>
            </p>
            <div className="flex gap-3 flex-shrink-0">
              <button
                onClick={() => dismiss('managed')}
                className="border border-gray-500 hover:border-gray-300 text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
              >
                Gestionar
              </button>
              <button
                onClick={() => dismiss('accepted')}
                className="bg-[#C0392B] hover:bg-[#A93226] text-white text-sm font-bold px-5 py-2 rounded-xl transition-colors"
              >
                Aceptar todo
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
