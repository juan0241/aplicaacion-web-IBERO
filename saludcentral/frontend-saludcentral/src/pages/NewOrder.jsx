import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentsApi, ordersApi, usersApi } from '../api/services';
import { Alert, Field } from '../components/ui';
import { ORDER_TYPES } from '../data/epsCatalog';
import { formatDateTime, label, todayISO } from '../utils/format';

export default function NewOrder() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [documentNumber, setDocumentNumber] = useState(location.state?.patientDocument || '');
  const [patient, setPatient] = useState(null);
  const [patientAppointments, setPatientAppointments] = useState([]);
  const [lookupError, setLookupError] = useState(null);
  const [searching, setSearching] = useState(false);

  const [form, setForm] = useState({
    appointmentId: location.state?.appointmentId ? String(location.state.appointmentId) : '',
    orderType: '',
    description: '',
    indications: '',
    expirationDate: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const findPatient = async (doc) => {
    if (!doc.trim()) {
      setLookupError('Escribe el documento del paciente.');
      return;
    }
    setSearching(true);
    setLookupError(null);
    setPatient(null);
    try {
      const found = await usersApi.getByDocument(doc);
      if (found.role !== 'PACIENTE') {
        setLookupError('El documento no corresponde a un paciente.');
        return;
      }
      setPatient(found);
      setPatientAppointments(await appointmentsApi.getByPatient(found.id));
    } catch (err) {
      setLookupError(err.status === 404 ? 'No existe un paciente con ese documento.' : err.message);
    } finally {
      setSearching(false);
    }
  };

  // Si se llega desde la agenda, el paciente se busca automáticamente
  useEffect(() => {
    if (location.state?.patientDocument) findPatient(location.state.patientDocument);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.orderType) er.orderType = 'Selecciona el tipo de orden.';
    if (!form.description.trim()) er.description = 'Describe la orden.';
    setErrors(er);
    if (Object.keys(er).length) return;

    setSubmitting(true);
    setServerError(null);
    try {
      const created = await ordersApi.create({
        patientId: patient.id,
        appointmentId: form.appointmentId ? Number(form.appointmentId) : null,
        orderType: form.orderType,
        description: form.description.trim(),
        indications: form.indications.trim() || null,
        prescribingDoctor: user.fullName,
        expirationDate: form.expirationDate || null,
      });
      navigate('/ordenes', { state: { created: created.orderCode } });
    } catch (err) {
      setErrors(err.fields || {});
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Emitir orden médica</h1>
          <p className="muted">Busca al paciente por documento y completa la orden.</p>
        </div>
      </div>

      <section className="card form-card">
        <h2>1. Paciente</h2>
        <form
          className="inline-form"
          onSubmit={(e) => {
            e.preventDefault();
            findPatient(documentNumber);
          }}
        >
          <Field label="Documento del paciente" htmlFor="patientDoc" error={lookupError}>
            <input
              id="patientDoc"
              inputMode="numeric"
              value={documentNumber}
              onChange={(e) => setDocumentNumber(e.target.value)}
            />
          </Field>
          <button type="submit" className="btn btn-outline" disabled={searching}>
            {searching ? 'Buscando…' : 'Buscar'}
          </button>
        </form>
        {patient && (
          <div className="patient-chip">
            <strong>{patient.fullName}</strong>
            <span className="muted">
              CC {patient.documentNumber} · {patient.email}
            </span>
          </div>
        )}
      </section>

      {patient && (
        <section className="card form-card">
          <h2>2. Detalle de la orden</h2>
          <form onSubmit={handleSubmit} noValidate className="form-grid two-cols">
            <Field label="Tipo de orden" htmlFor="orderType" error={errors.orderType}>
              <select id="orderType" name="orderType" value={form.orderType} onChange={update}>
                <option value="">Selecciona…</option>
                {ORDER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {label(t)}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Cita asociada (opcional)" htmlFor="appointmentId" error={errors.appointmentId}>
              <select id="appointmentId" name="appointmentId" value={form.appointmentId} onChange={update}>
                <option value="">Sin cita asociada</option>
                {patientAppointments
                  .filter((a) => a.status !== 'CANCELADA')
                  .map((a) => (
                    <option key={a.id} value={a.id}>
                      {formatDateTime(a.appointmentDateTime)} — {a.specialty}
                    </option>
                  ))}
              </select>
            </Field>

            <div className="span-2">
              <Field label="Descripción" htmlFor="description" error={errors.description}>
                <input id="description" name="description" maxLength={300} value={form.description} onChange={update} placeholder="Ej. Hemograma completo" />
              </Field>
            </div>

            <div className="span-2">
              <Field label="Indicaciones (opcional)" htmlFor="indications" error={errors.indications}>
                <textarea id="indications" name="indications" rows={3} maxLength={500} value={form.indications} onChange={update} />
              </Field>
            </div>

            <Field label="Fecha de vencimiento (opcional)" htmlFor="expirationDate" error={errors.expirationDate}>
              <input id="expirationDate" name="expirationDate" type="date" min={todayISO()} value={form.expirationDate} onChange={update} />
            </Field>

            <Field label="Médico que emite" htmlFor="doctor">
              <input id="doctor" value={user.fullName} readOnly />
            </Field>

            <div className="span-2">
              <Alert>{serverError}</Alert>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>
                  Volver
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Emitiendo…' : 'Emitir orden'}
                </button>
              </div>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
