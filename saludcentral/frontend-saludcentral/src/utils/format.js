const dateTimeFmt = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});
const dateFmt = new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' });

export const formatDateTime = (value) => (value ? dateTimeFmt.format(new Date(value)) : '—');

/** Las fechas LocalDate llegan como "YYYY-MM-DD"; se agrega hora para evitar el desfase de zona horaria. */
export const formatDate = (value) => (value ? dateFmt.format(new Date(`${value}T00:00:00`)) : '—');

/** Valor mínimo para un <input type="datetime-local"> (ahora + 1 hora). */
export const minDateTimeLocal = () => {
  const d = new Date(Date.now() + 60 * 60 * 1000);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export const LABELS = {
  PROGRAMADA: 'Programada',
  CONFIRMADA: 'Confirmada',
  CANCELADA: 'Cancelada',
  ATENDIDA: 'Atendida',
  PENDIENTE: 'Pendiente',
  EN_PROCESO: 'En proceso',
  COMPLETADA: 'Completada',
  CONTRIBUTIVO: 'Contributivo',
  SUBSIDIADO: 'Subsidiado',
  PACIENTE: 'Paciente',
  MEDICO: 'Médico',
  ADMIN: 'Administrador',
  LABORATORIO: 'Laboratorio',
  IMAGENOLOGIA: 'Imagenología',
  MEDICAMENTOS: 'Medicamentos',
  PROCEDIMIENTO: 'Procedimiento',
  REMISION: 'Remisión',
};

export const label = (key) => LABELS[key] || key;
