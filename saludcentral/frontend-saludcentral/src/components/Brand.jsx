import { Link } from 'react-router-dom';

export function Icon({ name = 'heart', size = 22 }) {
  const paths = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/></>,
    file: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6"/>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8zM3 12h5l2-4 4 8 2-4h5"/>,
    home: <path d="m3 10 9-7 9 7v11H3zM9 21v-8h6v8"/>,
    logout: <path d="M9 4H4v16h5M13 8l4 4-4 4M8 12h13"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.heart}</svg>;
}
export function Brand({ to = '/' }) {
  return <Link to={to} className="brand"><span className="brand-mark" aria-hidden="true">✚</span>SaludCentral<span className="brand-tag">TU ESPACIO DE SALUD</span></Link>;
}
export function Masthead({ children }) {
  return <header className="masthead"><Brand/><div className="header-right">{children || <><Icon/><span>Tu salud, conectada</span></>}</div></header>;
}
export function Footer() {
  return <footer className="site-footer"><span>SaludCentral · IBERO</span><span>Proyecto académico · Utiliza únicamente datos ficticios</span></footer>;
}
