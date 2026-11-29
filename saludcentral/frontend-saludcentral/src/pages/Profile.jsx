import { useAuth } from '../context/AuthContext';
import { formatDate, label } from '../utils/format';

export default function Profile() {
  const { user, eps } = useAuth();
  const rows = [
    ['Nombre completo', user.fullName], ['Número de documento', user.documentNumber],
    ['Correo electrónico', user.email], ['Teléfono', user.phone],
    ['Fecha de nacimiento', formatDate(user.birthDate)], ['Tipo de cuenta', label(user.role)],
    ...(user.role === 'MEDICO' ? [['Especialidad', user.specialty]] : []),
    ['EPS seleccionada', eps?.name], ['Régimen', label(eps?.regime)],
  ];
  return <div className="page"><div className="page-header"><div><h1>Tu información.</h1><p className="muted">Los datos de tu registro y la EPS seleccionada en esta sesión.</p></div></div><dl className="profile">{rows.map(([title, value]) => <div key={title}><dt>{title}</dt><dd>{value || 'No proporcionado'}</dd></div>)}</dl></div>;
}
