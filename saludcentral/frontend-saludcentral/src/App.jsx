import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import SelectEps from './pages/SelectEps';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Agenda from './pages/Agenda';
import Orders from './pages/Orders';
import NewOrder from './pages/NewOrder';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Navigate to={user ? '/inicio' : '/login'} replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />

      {/* Requiere sesión pero no EPS */}
      <Route element={<ProtectedRoute requireEps={false} />}>
        <Route path="/seleccionar-eps" element={<SelectEps />} />
      </Route>

      {/* Requiere sesión y EPS: comparten el Layout con la barra de navegación */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/inicio" element={<Dashboard />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/ordenes" element={<Orders />} />

          <Route element={<ProtectedRoute roles={['PACIENTE']} />}>
            <Route path="/citas" element={<Appointments />} />
          </Route>

          <Route element={<ProtectedRoute roles={['MEDICO', 'ADMIN']} />}>
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/ordenes/nueva" element={<NewOrder />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
