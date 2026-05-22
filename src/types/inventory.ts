/**
 * Modelos de datos para el inventario de Options Dealer Ponce, Puerto Rico.
 * Todos los precios están expresados en dólares estadounidenses (USD).
 */

/** Registro completo de un vehículo en el inventario del dealer. */
export interface Vehiculo {
  /** Identificador único interno (UUID v4). */
  id: string;

  /** Número de Identificación Vehicular de 17 caracteres. */
  vin: string;

  /** Fabricante del vehículo (p. ej. 'Toyota', 'Jeep', 'Ford'). */
  marca: string;

  /** Nombre del modelo (p. ej. 'Tacoma', 'Wrangler', 'F-150'). */
  modelo: string;

  /** Año modelo del vehículo. */
  año: number;

  /** Nivel de equipamiento específico (p. ej. 'TRD Sport', 'Sahara', 'XLT'). */
  trim: string;

  /** Precio de venta al público en USD. 0 indica precio no publicado. */
  precio: number;

  /** Cuando true, el precio no se publica; mostrar "Comunícate para más info". */
  noPrice?: boolean;

  /** Pronto sugerido por el dealer en USD para facilitar el proceso de financiamiento. */
  prontoSugerido: number;

  /** Millaje exacto registrado en el odómetro al momento de la publicación. */
  millaje: number;

  /** Tipo de transmisión del vehículo. */
  transmision: 'Automática' | 'Manual';

  /** Descripción del motor (p. ej. '3.5L V6', '2.0L Turbo', '5.7L HEMI'). */
  motor: string;

  /** Clasificación de carrocería del vehículo. */
  tipoVehiculo: 'SUV' | 'Pick-up' | 'Sedán' | 'Compacto';

  /** Tipo de tracción del vehículo. */
  traccion?: 'AWD' | 'RWD' | '4x4' | 'FWD';

  /** Color exterior del vehículo. */
  colorExterior?: string;

  /** Color del interior del vehículo. */
  colorInterior?: string;

  /** Número de puertas. */
  numeroPuertas?: number;

  /** Descripción de ventas del vehículo. */
  descripcion?: string;

  /** Indica si la garantía original de fábrica sigue vigente. */
  garantiaFabrica: boolean;

  /** Indicador de bajo millaje según umbral del mercado de Puerto Rico (<30 000 mi). */
  pocasMillas: boolean;

  /**
   * Arreglo de características clave del vehículo redactadas en español
   * con lenguaje orientado a ventas (p. ej. 'Cámara de reversa', 'Asientos en piel').
   */
  features: string[];

  /**
   * URL de la imagen principal del vehículo, idealmente con fondo removido
   * y optimizada para hero sections (WebP, min 1200 × 800 px).
   */
  imagenHero: string;

  /** Arreglo de URLs de imágenes secundarias para la galería de detalle. */
  galeriaImagenes: string[];

  /** Estado actual del vehículo en el proceso de venta. */
  estatus: 'disponible' | 'reservado' | 'vendido';

  /** Fecha y hora de creación del registro en formato ISO 8601. */
  creadoEn: string;
}

/** Solicitud enviada por un cliente interesado en vender su vehículo al dealer (funnel "Vende tu auto"). */
export interface SolicitudVenta {
  /** Identificador único de la solicitud (UUID v4). */
  id: string;

  /** Nombre completo del cliente vendedor. */
  clienteNombre: string;

  /** Número de teléfono del cliente en formato PR (+1 787 / 939). */
  clienteTelefono: string;

  /** Dirección de correo electrónico del cliente. */
  clienteEmail: string;

  /** Año modelo del vehículo que el cliente desea vender. */
  autoAño: number;

  /** Marca del vehículo del cliente (p. ej. 'Honda', 'Toyota'). */
  autoMarca: string;

  /** Modelo del vehículo del cliente (p. ej. 'Civic', 'Corolla'). */
  autoModelo: string;

  /** Millaje actual del vehículo del cliente. */
  autoMillaje: number;

  /** Condición general estimada por el cliente al momento del envío. */
  condicionEstimada: 'Excelente' | 'Buena' | 'Regular';

  /** Indica si el vehículo tiene una deuda de financiamiento pendiente. */
  deudaPendiente: boolean;

  /** Monto aproximado de la deuda pendiente en USD (aplica solo si deudaPendiente es true). */
  cantidadDeuda?: number;

  /** Fecha y hora del envío de la solicitud en formato ISO 8601. */
  fechaSolicitud: string;
}
