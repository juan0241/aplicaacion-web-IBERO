import AuthShell from '../components/AuthShell';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Alert, Field } from '../components/ui';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [documentNumber, setDocumentNumber] = useState('');
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/inicio" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!documentNumber.trim()) {
      setError('Escribe tu número de documento.');
      return;
    }
    setSubmitting(true);
    setError(null);
    setNotFound(false);
    try {
      await login(documentNumber);
      navigate('/seleccionar-eps', { replace: true });
    } catch (err) {
      setNotFound(err.status === 404);
      setError(err.status === 404 ? 'No encontramos un usuario con ese documento.' : err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
        <form onSubmit={handleSubmit} noValidate>
          <Field label="Número de documento" htmlFor="doc">
            <input
              id="doc"
              inputMode="numeric"
              autoComplete="username"
              value={documentNumber}
              onChange={(e) => {
                setDocumentNumber(e.target.value);
                setError(null);
              }}
              placeholder="Ej. 1012345678"
              autoFocus
            />
          </Field>
          {error && <Alert>
            {error}
            {notFound && (
              <>
                {' '}
                <Link to="/registro" state={{ documentNumber }}>
                  Crear una cuenta
                </Link>
              </>
            )}
          </Alert>}
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
    </AuthShell>
  );
}
