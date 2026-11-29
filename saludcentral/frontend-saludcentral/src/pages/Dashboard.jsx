import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentsApi, ordersApi } from '../api/services';
import { Alert, Loader, StatusBadge } from '../components/ui';
import { formatDateTime, label } from '../utils/format';

const isActive = (a) => a.status === 'PROGRAMADA' || a.status === 'CONFIRMADA';
const byDate = (a, b) => new Date(a.appointmentDateTime) - new Date(b.appointmentDateTime);

export default function Dashboard() {
  const { user, eps } = useAuth();
  const isDoctor = user.role !== 'PACIENTE';
  const [data, setData] = useState({ appointments: [], orders: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect: carga los datos al montar el componente o si cambia el usuario
  useEffect(() => {
    let ignore = false;
    const load = async () => {
      setLoading(true);
      try {
        const [appointments, orders] = isDoctor
          ? await Promise.all([appointmentsApi.getAll(), ordersApi.getAll()])
          : await Promise.all([appointmentsApi.getByPatient(user.id), ordersApi.getByPatient(user.id)]);
        if (ignore) return;
        setData({
          appointments: isDoctor
            ? appointments.filter((a) => a.doctorId === user.id || a.doctorName?.toLowerCase() === user.fullName.toLowerCase())
            : appointments,
          orders: isDoctor ? orders.filter((o) => o.prescribingDoctor?.toLowerCase() === user.fullName.toLowerCase()) : orders,
        });
        setError(null);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    load();
    return () => {
      ignore = true; // evita actualizar el estado si el componente se desmonta
    };
  }, [user.id, user.fullName, isDoctor]);

  const now = new Date();
  const upcoming = data.appointments.filter((a) => isActive(a) && new Date(a.appointmentDateTime) >= now).sort(byDate);
  const pendingOrders = data.orders.filter((o) => o.status === 'PENDIENTE' || o.status === 'EN_PROCESO');
  const next = upcoming[0];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Hola, {user.fullName.split(' ')[0]}</h1>
          <p className="muted">
            {eps.name} · Régimen {label(eps.regime).toLowerCase()}
          </p>
        </div>
        {isDoctor ? (
          <Link to="/ordenes/nueva" className="btn btn-primary">Emitir orden</Link>
        ) : (
          <Link to="/citas" state={{ openForm: true }} className="btn btn-primary">Agendar cita</Link>
        )}
      </div>

      <Alert>{error}</Alert>
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="stats">
            <div className="stat card">
              <span className="stat-value">{upcoming.length}</span>
              <span className="stat-label">Citas próximas</span>
            </div>
            <div className="stat card">
              <span className="stat-value">{pendingOrders.length}</span>
              <span className="stat-label">{isDoctor ? 'Órdenes pendientes emitidas' : 'Órdenes pendientes'}</span>
            </div>
            <div className="stat card">
              <span className="stat-value">{data.appointments.length}</span>
              <span className="stat-label">Citas en total</span>
            </div>
          </div>

          <section className="card">
            <h2>{isDoctor ? 'Próximo paciente' : 'Tu próxima cita'}</h2>
            {next ? (
              <div className="next-appt">
                <div>
                  <strong>{next.specialty}</strong>
                  <p className="muted">
                    {formatDateTime(next.appointmentDateTime)} · {isDoctor ? next.patientName : next.doctorName}
                  </p>
                  <p>{next.reason}</p>
                </div>
                <StatusBadge status={next.status} />
              </div>
            ) : (
              <p className="muted">No tienes citas próximas.</p>
            )}
          </section>

          <div className="quick-links">
            {isDoctor ? (
              <>
                <Link to="/agenda" className="card quick">Ver agenda</Link>
                <Link to="/ordenes" className="card quick">Órdenes emitidas</Link>
              </>
            ) : (
              <>
                <Link to="/citas" className="card quick">Mis citas</Link>
                <Link to="/ordenes" className="card quick">Mis órdenes médicas</Link>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
