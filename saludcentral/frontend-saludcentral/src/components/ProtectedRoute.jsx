import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Protege rutas: exige sesión, opcionalmente EPS seleccionada y un rol permitido.
 */
export default function ProtectedRoute({ requireEps = true, roles }) {
  const { user, eps } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (requireEps && !eps) return <Navigate to="/seleccionar-eps" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/inicio" replace />;

  return <Outlet />;
}
