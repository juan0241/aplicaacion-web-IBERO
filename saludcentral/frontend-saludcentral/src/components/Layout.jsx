import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { label } from '../utils/format';

const NAV = {
  PACIENTE: [
    { to: '/inicio', text: 'Inicio' },
    { to: '/citas', text: 'Mis citas' },
    { to: '/ordenes', text: 'Mis órdenes' },
  ],
  MEDICO: [
    { to: '/inicio', text: 'Inicio' },
    { to: '/agenda', text: 'Agenda' },
    { to: '/ordenes', text: 'Órdenes emitidas' },
    { to: '/ordenes/nueva', text: 'Emitir orden' },
  ],
};
NAV.ADMIN = NAV.MEDICO;

export default function Layout() {
  const { user, eps, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = NAV[user.role] || NAV.PACIENTE;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/inicio" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">+</span> SaludCentral
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>

          <nav id="main-nav" className={`main-nav ${menuOpen ? 'open' : ''}`}>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end onClick={() => setMenuOpen(false)}>
                {l.text}
              </NavLink>
            ))}
            <div className="nav-user">
              <span className="nav-user-name">{user.fullName}</span>
              <span className="nav-user-meta">
                {label(user.role)}
                {eps && ` · ${eps.name} (${label(eps.regime)})`}
              </span>
            </div>
            <Link to="/seleccionar-eps" className="btn btn-ghost btn-sm" onClick={() => setMenuOpen(false)}>
              Cambiar EPS
            </Link>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </nav>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">SaludCentral · Proyecto académico · Datos de demostración</footer>
    </div>
  );
}
