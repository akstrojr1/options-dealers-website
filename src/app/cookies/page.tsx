import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Política de Cookies — Options Dealers',
  description: 'Información sobre el uso de cookies en el sitio web de Options Dealers.',
};

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Política de Cookies" lastUpdated="21 de mayo de 2025">
      <h2>¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos de texto que los sitios web guardan en tu dispositivo
        cuando los visitas. Permiten recordar tus preferencias y mejorar tu experiencia de navegación.
      </p>

      <h2>Cookies que utilizamos</h2>
      <h3>Cookies esenciales</h3>
      <p>
        Necesarias para el funcionamiento básico del sitio (por ejemplo, recordar si aceptaste
        esta política de cookies). No pueden desactivarse.
      </p>

      <h3>Cookies de análisis</h3>
      <p>
        Nos permiten entender cómo los visitantes interactúan con el sitio: páginas visitadas,
        tiempo de permanencia y posibles errores. Esta información es anónima y se usa
        exclusivamente para mejorar el sitio.
      </p>

      <h2>Gestión de cookies</h2>
      <p>
        Puedes configurar tu navegador para rechazar o eliminar cookies en cualquier momento.
        Ten en cuenta que desactivar ciertas cookies puede afectar la funcionalidad del sitio.
      </p>
      <ul>
        <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
        <li><strong>Safari:</strong> Preferencias → Privacidad</li>
        <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad</li>
      </ul>

      <h2>Consentimiento</h2>
      <p>
        Al hacer clic en &ldquo;Aceptar todo&rdquo; en el aviso de cookies, consientes el uso de cookies
        según esta política. Tu preferencia se guarda en tu dispositivo y no volveremos a
        solicitarla hasta que borres los datos del navegador.
      </p>

      <h2>Contacto</h2>
      <p>
        Para preguntas sobre nuestra política de cookies:{' '}
        <a href="mailto:options.ponce.pr@gmail.com">options.ponce.pr@gmail.com</a>
      </p>
    </LegalPageLayout>
  );
}
