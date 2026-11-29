import { useEffect, useReducer, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentsApi } from '../api/services';
import { appointmentsReducer, initialAppointmentsState } from '../reducers/appointmentsReducer';
import { Alert, EmptyState, Loader, StatusBadge } from '../components/ui';
import { formatDateTime } from '../utils/format';

/** Agenda del médico: citas asignadas a él (por ID o por nombre). */
export default function Agenda() {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(appointmentsReducer, initialAppointmentsState);
  const [showPast, setShowPast] = useState(false);

  useEffect(() => {
    let ignore = false;
    dispatch({ type: 'LOAD_START' });
    appointmentsApi
      .getAll()
      .then((all) => {
        if (ignore) return;
        const mine = user.role === 'ADMIN'
          ? all
          : all.filter((a) => a.doctorId === user.id || a.doctorName?.toLowerCase() === user.fullName.toLowerCase());
        dispatch({ type: 'LOAD_SUCCESS', payload: mine });
      })
      .catch((err) => !ignore && dispatch({ type: 'LOAD_ERROR', payload: err.message }));
    return () => {
      ignore = true;
    };
  }, [user.id, user.fullName, user.role]);

  const now = new Date();
  const visible = state.items
    .filter((a) => showPast || new Date(a.appointmentDateTime) >= now)
    .sort((a, b) => new Date(a.appointmentDateTime) - new Date(b.appointmentDateTime));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Agenda</h1>
          <p className="muted">{user.role === 'ADMIN' ? 'Todas las citas registradas.' : 'Citas asignadas a ti.'}</p>
        </div>
        <label className="toggle">
          <input type="checkbox" checked={showPast} onChange={(e) => setShowPast(e.target.checked)} />
          Mostrar citas pasadas
        </label>
      </div>

      {state.loading ? (
        <Loader text="Cargando agenda…" />
      ) : state.error ? (
        <Alert>{state.error}</Alert>
      ) : !visible.length ? (
        <EmptyState title="No hay citas en tu agenda">Las citas que agenden los pacientes contigo aparecerán aquí.</EmptyState>
      ) : (
        <div className="table-wrap card">
          <table>
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Paciente</th>
                <th>Especialidad</th>
                <th>Motivo</th>
                <th>Estado</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {visible.map((a) => (
                <tr key={a.id}>
                  <td>{formatDateTime(a.appointmentDateTime)}</td>
                  <td>
                    {a.patientName}
                    <div className="muted small">CC {a.patientDocument}</div>
                  </td>
                  <td>{a.specialty}</td>
                  <td>{a.reason}</td>
                  <td>
                    <StatusBadge status={a.status} />
                  </td>
                  <td>
                    {a.status !== 'CANCELADA' && (
                      <Link
                        className="btn btn-ghost btn-sm"
                        to="/ordenes/nueva"
                        state={{ patientDocument: a.patientDocument, appointmentId: a.id }}
                      >
                        Emitir orden
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
