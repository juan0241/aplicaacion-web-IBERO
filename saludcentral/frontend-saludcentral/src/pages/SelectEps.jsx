import { Footer, Masthead } from '../components/Brand';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EPS_CATALOG } from '../data/epsCatalog';
import { label } from '../utils/format';

export default function SelectEps() {
  const { user, eps, selectEps, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(eps?.id || '');
  const [regime, setRegime] = useState(eps?.regime || 'CONTRIBUTIVO');
  const [query, setQuery] = useState('');

  const filtered = EPS_CATALOG.filter((e) => e.name.toLowerCase().includes(query.trim().toLowerCase()));
  const selected = EPS_CATALOG.find((e) => e.id === selectedId);

  const handleContinue = () => {
    selectEps({ id: selected.id, name: selected.name, regime });
    navigate('/inicio', { replace: true });
  };

  return (
    <div className="site eps-page">
      <Masthead><button type="button" className="btn btn-ghost btn-sm" onClick={logout}>Salir</button></Masthead>

      <div className="eps-container">
        <h1>Hola, {user.fullName.split(' ')[0]}</h1>
        <p className="muted">Selecciona la EPS a la que estás afiliado y tu régimen.</p>

        <input
          className="search"
          type="search"
          placeholder="Buscar EPS…"
          aria-label="Buscar EPS"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="eps-grid" role="radiogroup" aria-label="EPS">
          {filtered.map((e) => (
            <button
              key={e.id}
              type="button"
              role="radio"
              aria-checked={selectedId === e.id}
              className={`eps-card ${selectedId === e.id ? 'selected' : ''}`}
              onClick={() => { setSelectedId(e.id); if (!e.regimes.includes(regime)) setRegime(e.regimes[0]); }}
            >
              <span className="eps-initials" aria-hidden="true">
                {e.name.replace(/^EPS\s/, '').slice(0, 2).toUpperCase()}
              </span>
              <span>{e.name}</span>
            </button>
          ))}
          {!filtered.length && <p className="muted">No hay EPS que coincidan con “{query}”.</p>}
        </div>

        {selected && (
          <div className="card eps-confirm">
            <div>
              <h3>{selected.name}</h3>
              <div className="segmented" role="radiogroup" aria-label="Régimen">
                {selected.regimes.map((r) => (
                  <label key={r} className={regime === r ? 'active' : ''}>
                    <input type="radio" name="regime" value={r} checked={regime === r} onChange={() => setRegime(r)} />
                    {label(r)}
                  </label>
                ))}
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleContinue}>
              Continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
