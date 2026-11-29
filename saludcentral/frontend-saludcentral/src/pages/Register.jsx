import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Alert, Field } from '../components/ui';
import { SPECIALTIES } from '../data/epsCatalog';
import { todayISO } from '../utils/format';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    documentNumber: location.state?.documentNumber || '',
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
    role: 'PACIENTE',
    specialty: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/inicio" replace />;

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.documentNumber.trim()) er.documentNumber = 'El documento es obligatorio.';
    if (!form.fullName.trim()) er.fullName = 'El nombre es obligatorio.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Escribe un correo válido.';
    if (form.role === 'MEDICO' && !form.specialty) er.specialty = 'Selecciona tu especialidad.';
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
      await register({
        ...form,
        documentNumber: form.documentNumber.trim(),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        birthDate: form.birthDate || null,
        specialty: form.role === 'MEDICO' ? form.specialty : null,
      });
      navigate('/seleccionar-eps', { replace: true });
    } catch (err) {
      setErrors(err.fields || {});
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-hero">
        <span className="brand brand-lg">
          <span className="brand-mark" aria-hidden="true">+</span> SaludCentral
        </span>
        <h1>Crea tu cuenta</h1>
        <p>Regístrate como paciente para gestionar tus citas, o como médico para emitir órdenes.</p>
      </section>

      <section className="auth-card card">
        <h2>Registro</h2>
        <form onSubmit={handleSubmit} noValidate className="form-grid">
          <Field label="Tipo de cuenta" htmlFor="role">
            <div className="segmented" role="radiogroup" id="role">
              {['PACIENTE', 'MEDICO'].map((r) => (
                <label key={r} className={form.role === r ? 'active' : ''}>
                  <input type="radio" name="role" value={r} checked={form.role === r} onChange={update} />
                  {r === 'PACIENTE' ? 'Paciente' : 'Médico'}
                </label>
              ))}
            </div>
          </Field>

          <Field label="Número de documento" htmlFor="documentNumber" error={errors.documentNumber}>
            <input id="documentNumber" name="documentNumber" value={form.documentNumber} onChange={update} inputMode="numeric" />
          </Field>
          <Field label="Nombre completo" htmlFor="fullName" error={errors.fullName}>
            <input id="fullName" name="fullName" value={form.fullName} onChange={update} autoComplete="name" />
          </Field>
          <Field label="Correo electrónico" htmlFor="email" error={errors.email}>
            <input id="email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" />
          </Field>
          <Field label="Teléfono (opcional)" htmlFor="phone" error={errors.phone}>
            <input id="phone" name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" />
          </Field>
          <Field label="Fecha de nacimiento (opcional)" htmlFor="birthDate" error={errors.birthDate}>
            <input id="birthDate" name="birthDate" type="date" max={todayISO()} value={form.birthDate} onChange={update} />
          </Field>
          {form.role === 'MEDICO' && (
            <Field label="Especialidad" htmlFor="specialty" error={errors.specialty}>
              <select id="specialty" name="specialty" value={form.specialty} onChange={update}>
                <option value="">Selecciona…</option>
                {SPECIALTIES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
          )}

          <Alert>{serverError}</Alert>
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>
        <p className="auth-switch">
          ¿Ya tienes cuenta? <Link to="/login">Ingresa</Link>
        </p>
      </section>
    </div>
  );
}
