/**
 * Reducer para el estado de las citas (usado con useReducer).
 * Centraliza todas las transiciones: carga, creación y cancelación.
 */
export const initialAppointmentsState = {
  items: [],
  loading: true,
  error: null,
};

export function appointmentsReducer(state, action) {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: null };
    case 'LOAD_SUCCESS':
      return { items: action.payload, loading: false, error: null };
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'ADD':
      return { ...state, items: [action.payload, ...state.items] };
    case 'UPDATE':
      return {
        ...state,
        items: state.items.map((a) => (a.id === action.payload.id ? action.payload : a)),
      };
    default:
      throw new Error(`Acción no soportada: ${action.type}`);
  }
}
