import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Política de Privacidad — Options Dealers',
  description: 'Conoce cómo Options Dealers recopila, usa y protege tu información personal.',
};

export default function PrivacidadPage() {
  return (
    <LegalPageLayout title="Política de Privacidad" lastUpdated="21 de mayo de 2025">
      <h2>1. Responsable del tratamiento</h2>
      <p>
        Options Dealers, con sede en Bo. Cañas Marginal, Ponce Bypass Km #227, Ponce, PR 00716.
        Correo electrónico: <a href="mailto:options.ponce.pr@gmail.com">options.ponce.pr@gmail.com</a>.
      </p>

      <h2>2. Información que recopilamos</h2>
      <p>Recopilamos información que tú nos proporcionas directamente, incluyendo:</p>
      <ul>
        <li>Nombre completo y número de teléfono al completar formularios de contacto o financiamiento.</li>
        <li>Información sobre tu vehículo cuando solicitas una tasación de trade-in.</li>
        <li>Datos de navegación (páginas visitadas, tiempo en el sitio) a través de cookies de análisis.</li>
      </ul>

      <h2>3. Cómo utilizamos tu información</h2>
      <p>Usamos tu información para:</p>
      <ul>
        <li>Responderte a través de WhatsApp o teléfono dentro de las 24 horas.</li>
        <li>Procesar solicitudes de financiamiento y tasaciones de vehículos.</li>
        <li>Mejorar la experiencia del sitio web.</li>
        <li>Cumplir con obligaciones legales aplicables en Puerto Rico.</li>
      </ul>

      <h2>4. Compartir información con terceros</h2>
      <p>
        No vendemos ni arrendamos tu información personal a terceros. Podemos compartirla con
        instituciones financieras exclusivamente para procesar solicitudes de crédito automotriz
        que tú hayas iniciado.
      </p>

      <h2>5. Seguridad</h2>
      <p>
        Implementamos medidas de seguridad razonables para proteger tu información. Sin embargo,
        ningún método de transmisión por Internet es 100% seguro.
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Tienes derecho a acceder, corregir o solicitar la eliminación de tu información personal.
        Para ejercer estos derechos, contáctanos a{' '}
        <a href="mailto:options.ponce.pr@gmail.com">options.ponce.pr@gmail.com</a>.
      </p>

      <h2>7. Cambios a esta política</h2>
      <p>
        Podemos actualizar esta política en cualquier momento. La fecha de &ldquo;última actualización&rdquo;
        al inicio de esta página indica cuándo se realizaron los cambios más recientes.
      </p>

      <h2>8. Contacto</h2>
      <p>
        Para preguntas sobre esta política:
        <br />
        <a href="mailto:options.ponce.pr@gmail.com">options.ponce.pr@gmail.com</a>
        <br />
        <a href="tel:+17879130101">(787) 913-0101</a>
      </p>
    </LegalPageLayout>
  );
}
