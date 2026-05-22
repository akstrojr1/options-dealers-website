import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Aviso Legal — Options Dealers',
  description: 'Aviso legal y condiciones de uso del sitio web de Options Dealers, Ponce, Puerto Rico.',
};

export default function AvisoLegalPage() {
  return (
    <LegalPageLayout title="Aviso Legal" lastUpdated="21 de mayo de 2025">
      <h2>1. Titular del sitio web</h2>
      <p>
        <strong>Options Dealers</strong><br />
        Bo. Cañas Marginal, Ponce Bypass Km #227, Ponce, PR 00716<br />
        Teléfono: <a href="tel:+17879130101">(787) 913-0101</a><br />
        Email: <a href="mailto:options.ponce.pr@gmail.com">options.ponce.pr@gmail.com</a>
      </p>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web tiene como finalidad proporcionar información sobre los vehículos disponibles
        en Options Dealers y los servicios relacionados (financiamiento, trade-in, contacto).
        El acceso y uso del sitio implica la aceptación de las condiciones descritas en este aviso.
      </p>

      <h2>3. Propiedad intelectual</h2>
      <p>
        Todos los contenidos del sitio web — textos, imágenes, logotipos, diseño y código fuente —
        son propiedad de Options Dealers o de sus respectivos propietarios y están protegidos por
        la legislación de derechos de autor aplicable.
      </p>

      <h2>4. Exactitud de la información</h2>
      <p>
        Options Dealers se esfuerza por mantener la información del inventario y los precios
        actualizados. Sin embargo, los precios, disponibilidad y especificaciones de los vehículos
        están sujetos a cambios sin previo aviso. La información definitiva se confirma en el
        establecimiento físico o mediante contacto directo.
      </p>

      <h2>5. Limitación de responsabilidad</h2>
      <p>
        Options Dealers no será responsable de daños derivados del uso o imposibilidad de uso de
        este sitio web, ni de la exactitud de la información publicada.
      </p>

      <h2>6. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por las leyes del Estado Libre Asociado de Puerto Rico y la
        legislación federal de los Estados Unidos de América.
      </p>
    </LegalPageLayout>
  );
}
