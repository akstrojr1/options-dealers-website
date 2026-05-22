export interface LeadData {
  nombre: string;
  telefono: string;
  email: string;
  vehiculo: string;
  financiamiento: 'propio' | 'usaa' | 'popular' | 'firstbank' | 'otro' | '';
  mensaje: string;
}

export type FinanciamientoLabel = {
  value: LeadData['financiamiento'];
  label: string;
};

export const FINANCIAMIENTO_OPTIONS: FinanciamientoLabel[] = [
  { value: 'propio',    label: 'Financiamiento propio' },
  { value: 'usaa',      label: 'USAA' },
  { value: 'popular',   label: 'Banco Popular' },
  { value: 'firstbank', label: 'FirstBank' },
  { value: 'otro',      label: 'Otro / No sé aún' },
];
