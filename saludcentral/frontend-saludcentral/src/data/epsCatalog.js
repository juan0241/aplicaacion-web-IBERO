/**
 * Catálogo de demostración de EPS. El back-end aún no expone EPS,
 * por eso el catálogo vive en el front-end y la selección se guarda en el contexto.
 */
export const EPS_CATALOG = [
  { id: 'sura', name: 'EPS Sura', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'sanitas', name: 'EPS Sanitas', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'nueva-eps', name: 'Nueva EPS', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'compensar', name: 'Compensar EPS', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'salud-total', name: 'Salud Total EPS', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'famisanar', name: 'Famisanar', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'coosalud', name: 'Coosalud', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
  { id: 'mutual-ser', name: 'Mutual Ser', regimes: ['CONTRIBUTIVO', 'SUBSIDIADO'] },
];

export const SPECIALTIES = [
  'Medicina general',
  'Pediatría',
  'Ginecología',
  'Medicina interna',
  'Dermatología',
  'Cardiología',
  'Ortopedia',
  'Psicología',
  'Odontología',
  'Oftalmología',
];

export const ORDER_TYPES = ['LABORATORIO', 'IMAGENOLOGIA', 'MEDICAMENTOS', 'PROCEDIMIENTO', 'REMISION'];
