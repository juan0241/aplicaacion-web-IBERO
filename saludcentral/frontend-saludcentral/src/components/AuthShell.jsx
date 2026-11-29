import { NavLink } from 'react-router-dom';
import { Footer, Icon, Masthead } from './Brand';

export default function AuthShell({ children, register = false }) {
  return <div className="site">
    <Masthead/>
    <main className="entry-grid">
      <section className="overview">
        <div className="eyebrow">SALUDCENTRAL / CUIDADO SIMPLIFICADO</div>
        <h1>Tu salud.<br/>Un solo <span>lugar</span><br/>central.</h1>
        <p className="intro-copy">Una forma más clara de gestionar tu cuidado.<br/>Citas, órdenes médicas e información del paciente, conectadas.</p>
        <div className="care-diagram" aria-hidden="true">
          <div className="diagram-top">CUIDADO CONECTADO</div><span className="cross-graphic">✚</span>
          <span className="diagram-label label-one"><Icon name="calendar" size={18}/> Citas</span>
          <span className="diagram-label label-two"><Icon name="file" size={18}/> Órdenes médicas</span>
          <span className="diagram-label label-three"><Icon size={18}/> Tu bienestar</span>
          <span className="diagram-bottom">MENOS GESTIÓN. MÁS TRANQUILIDAD.</span>
        </div>
      </section>
      <section className="access-panel">
        <div className="eyebrow">{register ? 'CREA TU CUENTA' : 'ACCESO AL PORTAL'}</div>
        <h2>{register ? 'Comienza con tu cuenta.' : <>Bienvenido a tu<br/>espacio de salud.</>}</h2>
        <p className="muted">{register ? 'Regístrate como paciente o médico para comenzar.' : 'Ingresa con tu documento para gestionar tus citas y órdenes.'}</p>
        <nav className="access-tabs" aria-label="Acceso"><NavLink to="/login">Iniciar sesión</NavLink><NavLink to="/registro">Crear cuenta</NavLink></nav>
        {children}
        <p className="demo-note">Demostración académica: ingreso por documento, sin contraseña. Usa datos ficticios.</p>
      </section>
    </main>
    <section className="capabilities" aria-label="Funciones del portal">
      {[
        ['calendar', 'Citas', 'Planifica tus visitas y consulta tu agenda.'],
        ['file', 'Órdenes médicas', 'Consulta las indicaciones emitidas por tu médico.'],
        ['user', 'Información del paciente', 'Tus datos de registro en un solo lugar.'],
      ].map(([icon, title, copy]) => <div key={icon}><Icon name={icon}/><h3>{title}</h3><p>{copy}</p></div>)}
    </section><Footer/>
  </div>;
}
