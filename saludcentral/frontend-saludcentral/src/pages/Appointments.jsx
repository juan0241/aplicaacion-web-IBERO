import { useCallback, useEffect, useReducer, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentsApi, usersApi } from '../api/services';
import { appointmentsReducer, initialAppointmentsState } from '../reducers/appointmentsReducer';
import { Alert, EmptyState, Field, Loader, StatusBadge } from '../components/ui';
import { SPECIALTIES } from '../data/epsCatalog';
import { formatDateTime, label, minDateTimeLocal } from '../utils/format';

const FILTERS = ['TODAS', 'PROGRAMADA', 'CONFIRMADA', 'ATENDIDA', 'CANCELADA'];
const EMPTY_FORM = { doctorId: '', doctorName: '', specialty: '', appointmentDateTime: '', reason: '', notes: '' };

export default function Appointments() {
  const { user } = useAuth();
  const location = useLocation();

  // useReducer: todas las transiciones de la lista de citas pasan por el reducer
  const [state, dispatch] = useReducer(appointmentsReducer, initialAppointmentsState);
  const [filter, setFilter] = useState('TODAS');
  const [showForm, setShowForm] = useState(Boolean(location.state?.openForm));
  const [notice, setNotice] = useState(null);
  const [cancelingId, setCancelingId] = useState(null);

  const loadAppointments = useCallback(async () => {
    dispatch({ type: 'LOAD_START' });
    try {
      dispatch({ type: 'LOAD_SUCCESS', payload: await appointmentsApi.getByPatient(user.id) });
    } catch (err) {
      dispatch({ type: 'LOAD_ERROR', payload: err.message });
    }
  }, [user.id]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const handleCreated = (appointment) => {
    dispatch({ type: 'ADD', payload: appointment });
    setShowForm(false);
    setNotice({ type: 'success', text: `Cita de ${appointment.specialty} agendada para el ${formatDateTime(appointment.appointmentDateTime)}.` });
  };

  const handleCancel = async (appt) => {
    if (!window.confirm(`¿Cancelar la cita de ${appt.specialty} del ${formatDateTime(appt.appointmentDateTime)}?`)) return;
    setCancelingId(appt.id);
    try {
      dispatch({ type: 'UPDATE', payload: await appointmentsApi.cancel(appt.id) });
      setNotice({ type: 'success', text: 'La cita fue cancelada.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setCancelingId(null);
    }
  };

  const visible = filter === 'TODAS' ? state.items : state.items.filter((a) => a.status === filter);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Mis citas</h1>
          <p className="muted">Agenda, consulta y cancela tus citas médicas.</p>
        </div>
        {!showForm && (
          <button type="button" className="btn btn-primary" onClick={() => setShowForm(true)}>
            Agendar cita
          </button>
        )}
      </div>

      {notice && (
        <Alert type={notice.type} onClose={() => setNotice(null)}>
          {notice.text}
        </Alert>
      )}

      {showForm && <AppointmentForm patientId={user.id} onCreated={handleCreated} onCancel={() => setShowForm(false)} />}

      <div className="chips" role="tablist" aria-label="Filtrar por estado">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={`chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'TODAS' ? 'Todas' : label(f)}
          </button>
        ))}
      </div>

      {state.loading ? (
        <Loader text="Cargando citas…" />
      ) : state.error ? (
        <Alert>
          {state.error}{' '}
          <button type="button" className="link-btn" onClick={loadAppointments}>
            Reintentar
          </button>
        </Alert>
      ) : !visible.length ? (
        <EmptyState title={filter === 'TODAS' ? 'Aún no tienes citas' : `No tienes citas en estado “${label(filter)}”`}>
          {filter === 'TODAS' && 'Agenda tu primera cita con el botón “Agendar cita”.'}
        </EmptyState>
      ) : (
        <ul className="list">
          {visible.map((a) => {
            const cancellable = (a.status === 'PROGRAMADA' || a.status === 'CONFIRMADA') && new Date(a.appointmentDateTime) > new Date();
            return (
              <li key={a.id} className="card list-item">
                <div className="list-main">
                  <div className="list-title">
                    <strong>{a.specialty}</strong>
                    <StatusBadge status={a.status} />
                  </div>
                  <p className="muted">
                    {formatDateTime(a.appointmentDateTime)} · {a.doctorName}
                  </p>
                  <p>{a.reason}</p>
                  {a.notes && <p className="muted small">Notas: {a.notes}</p>}
                </div>
                {cancellable && (
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    disabled={cancelingId === a.id}
                    onClick={() => handleCancel(a)}
                  >
                    {cancelingId === a.id ? 'Cancelando…' : 'Cancelar cita'}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function AppointmentForm({ patientId, onCreated, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [doctors, setDoctors] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Carga los médicos registrados para poblar el selector
  useEffect(() => {
    usersApi
      .getAll()
      .then((users) => setDoctors(users.filter((u) => u.role === 'MEDICO' && u.active !== false)))
      .catch(() => setDoctors([]));
  }, []);

  const doctorsForSpecialty = form.specialty
    ? doctors.filter((d) => !d.specialty || d.specialty === form.specialty)
    : doctors;

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => {
      const next = { ...f, [name]: value };
      if (name === 'doctorId' && value) {
        const doc = doctors.find((d) => String(d.id) === value);
        if (doc?.specialty) next.specialty = doc.specialty;
        next.doctorName = '';
      }
      return next;
    });
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.specialty) er.specialty = 'Selecciona la especialidad.';
    if (!form.doctorId && !form.doctorName.trim()) er.doctorId = 'Selecciona un médico o escribe su nombre.';
    if (!form.appointmentDateTime) er.appointmentDateTime = 'Selecciona fecha y hora.';
    else if (new Date(form.appointmentDateTime) <= new Date()) er.appointmentDateTime = 'La cita debe ser en el futuro.';
    if (!form.reason.trim()) er.reason = 'Describe el motivo de la consulta.';
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setSubmitting(true);
    setServerError(null);
    try {
      const created = await appointmentsApi.create({
        patientId,
        doctorId: form.doctorId ? Number(form.doctorId) : null,
        doctorName: form.doctorId ? null : form.doctorName.trim(),
        specialty: form.specialty,
        appointmentDateTime: form.appointmentDateTime,
        reason: form.reason.trim(),
        notes: form.notes.trim() || null,
      });
      onCreated(created);
    } catch (err) {
      setErrors(err.fields || {});
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card form-card">
      <h2>Nueva cita</h2>
      <form onSubmit={handleSubmit} noValidate className="form-grid two-cols">
        <Field label="Especialidad" htmlFor="specialty" error={errors.specialty}>
          <select id="specialty" name="specialty" value={form.specialty} onChange={update}>
            <option value="">Selecciona…</option>
            {SPECIALTIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>

        {doctors.length > 0 ? (
          <Field label="Médico" htmlFor="doctorId" error={errors.doctorId}>
            <select id="doctorId" name="doctorId" value={form.doctorId} onChange={update}>
              <option value="">Selecciona…</option>
              {doctorsForSpecialty.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName}
                  {d.specialty ? ` — ${d.specialty}` : ''}
                </option>
              ))}
            </select>
          </Field>
        ) : (
          <Field label="Nombre del médico" htmlFor="doctorName" error={errors.doctorId} hint="No hay médicos registrados; escribe el nombre.">
            <input id="doctorName" name="doctorName" value={form.doctorName} onChange={update} />
          </Field>
        )}

        <Field label="Fecha y hora" htmlFor="appointmentDateTime" error={errors.appointmentDateTime}>
          <input
            id="appointmentDateTime"
            name="appointmentDateTime"
            type="datetime-local"
            min={minDateTimeLocal()}
            value={form.appointmentDateTime}
            onChange={update}
          />
        </Field>

        <Field label="Motivo de la consulta" htmlFor="reason" error={errors.reason}>
          <input id="reason" name="reason" maxLength={255} value={form.reason} onChange={update} />
        </Field>

        <div className="span-2">
          <Field label="Notas (opcional)" htmlFor="notes" error={errors.notes}>
            <textarea id="notes" name="notes" rows={3} maxLength={500} value={form.notes} onChange={update} />
          </Field>
        </div>

        <div className="span-2">
          <Alert>{serverError}</Alert>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Descartar
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Agendando…' : 'Agendar cita'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
