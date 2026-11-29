import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ordersApi } from '../api/services';
import { Alert, EmptyState, Loader, StatusBadge } from '../components/ui';
import { ORDER_TYPES } from '../data/epsCatalog';
import { formatDate, formatDateTime, label } from '../utils/format';

export default function Orders() {
  const { user } = useAuth();
  const location = useLocation();
  const isDoctor = user.role !== 'PACIENTE';

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [type, setType] = useState('TODOS');
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState(location.state?.created ? `Orden ${location.state.created} emitida correctamente.` : null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    const request = isDoctor ? ordersApi.getAll() : ordersApi.getByPatient(user.id);
    request
      .then((list) => {
        if (ignore) return;
        const mine =
          isDoctor && user.role !== 'ADMIN'
            ? list.filter((o) => o.prescribingDoctor?.toLowerCase() === user.fullName.toLowerCase())
            : list;
        setOrders([...mine].sort((a, b) => new Date(b.issuedAt) - new Date(a.issuedAt)));
        setError(null);
      })
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [user.id, user.fullName, user.role, isDoctor]);

  const term = search.trim().toLowerCase();
  const visible = orders.filter(
    (o) =>
      (type === 'TODOS' || o.orderType === type) &&
      (!term ||
        o.orderCode?.toLowerCase().includes(term) ||
        o.description?.toLowerCase().includes(term) ||
        o.patientName?.toLowerCase().includes(term)),
  );
  const isExpired = (o) => o.expirationDate && new Date(`${o.expirationDate}T23:59:59`) < new Date();

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{isDoctor ? 'Órdenes emitidas' : 'Mis órdenes médicas'}</h1>
          <p className="muted">
            {isDoctor ? 'Órdenes que has emitido a tus pacientes.' : 'Laboratorios, imágenes, medicamentos y remisiones emitidas por tus médicos.'}
          </p>
        </div>
        {isDoctor && (
          <Link to="/ordenes/nueva" className="btn btn-primary">
            Emitir orden
          </Link>
        )}
      </div>

      {notice && (
        <Alert type="success" onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}

      <div className="toolbar">
        <input
          type="search"
          className="search"
          placeholder={isDoctor ? 'Buscar por código, paciente o descripción…' : 'Buscar por código o descripción…'}
          aria-label="Buscar órdenes"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filtrar por tipo">
          <option value="TODOS">Todos los tipos</option>
          {ORDER_TYPES.map((t) => (
            <option key={t} value={t}>
              {label(t)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader text="Cargando órdenes…" />
      ) : error ? (
        <Alert>{error}</Alert>
      ) : !visible.length ? (
        <EmptyState title={orders.length ? 'Ninguna orden coincide con el filtro' : 'Aún no hay órdenes'}>
          {!orders.length && !isDoctor && 'Cuando un médico te emita una orden, la verás aquí.'}
        </EmptyState>
      ) : (
        <ul className="orders-grid">
          {visible.map((o) => (
            <li key={o.id} className="card order">
              <div className="order-head">
                <span className="order-code">{o.orderCode}</span>
                <StatusBadge status={o.status} />
              </div>
              <span className="order-type">{label(o.orderType)}</span>
              <p className="order-desc">{o.description}</p>
              {o.indications && <p className="muted small">Indicaciones: {o.indications}</p>}
              <dl className="order-meta">
                {isDoctor ? (
                  <>
                    <dt>Paciente</dt>
                    <dd>{o.patientName}</dd>
                  </>
                ) : (
                  <>
                    <dt>Médico</dt>
                    <dd>{o.prescribingDoctor}</dd>
                  </>
                )}
                <dt>Emitida</dt>
                <dd>{formatDateTime(o.issuedAt)}</dd>
                <dt>Vence</dt>
                <dd className={isExpired(o) ? 'text-danger' : ''}>
                  {formatDate(o.expirationDate)}
                  {isExpired(o) && ' (vencida)'}
                </dd>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
