import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { label } from '../utils/format';
import { Footer, Icon, Masthead } from './Brand';

export default function Layout() {
  const { user, eps, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDoctor = user.role !== 'PACIENTE';
  const links = [
    ['/inicio', 'Inicio', 'home'],
    [isDoctor ? '/agenda' : '/citas', isDoctor ? 'Agenda' : 'Mis citas', 'calendar'],
    ['/ordenes', isDoctor ? 'Órdenes emitidas' : 'Mis órdenes', 'file'],
    ...(isDoctor ? [['/ordenes/nueva', 'Emitir orden', 'file']] : []),
    ['/perfil', 'Mi información', 'user'],
  ];
  return <div className="site app-shell">
    <Masthead><span>{label(user.role)}</span><button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="workspace-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Cerrar menú' : 'Menú'}</button></Masthead>
    <div className="workspace">
      <aside className="workspace-sidebar">
        <div className="eyebrow">TU ESPACIO</div>
        <h2>Hola, <br/>{user.fullName.split(' ')[0]}.</h2>
        <p className="muted">Gestiona tu cuidado con confianza.</p>
        <nav id="workspace-nav" className={`workspace-nav ${menuOpen ? 'open' : ''}`} aria-label="Menú principal">
          {links.map(([to, text, icon]) => <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}><Icon name={icon} size={20}/>{text}</NavLink>)}
        </nav>
        <div className="sidebar-eps"><strong>{eps?.name}</strong><span>{label(eps?.regime)}</span><Link to="/seleccionar-eps">Cambiar EPS</Link></div>
        <button type="button" className="logout-button" onClick={() => { logout(); navigate('/login', { replace: true }); }}><Icon name="logout" size={18}/>Cerrar sesión</button>
        <p className="demo-note">Espacio de demostración académica.</p>
      </aside>
      <main className="workspace-body" id="contenido"><div className="eyebrow workspace-kicker">SALUDCENTRAL / PORTAL DE {label(user.role).toUpperCase()}</div><Outlet/></main>
    </div>
    <Footer/>
  </div>;
}
