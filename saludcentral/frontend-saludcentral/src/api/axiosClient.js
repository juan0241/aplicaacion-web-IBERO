import axios from 'axios';

/**
 * Instancia única de Axios para toda la aplicación.
 * La URL base se toma de la variable de entorno VITE_API_URL.
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

/**
 * Interceptor de respuesta: convierte cualquier error HTTP en un objeto
 * uniforme { status, message, fields } usando el ErrorResponseDto del back-end.
 */
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;
    const normalized = {
      status: error.response?.status ?? 0,
      message:
        data?.message ||
        (error.code === 'ECONNABORTED'
          ? 'El servidor tardó demasiado en responder. Intenta de nuevo.'
          : error.response
            ? 'Ocurrió un error inesperado en el servidor.'
            : 'No hay conexión con el servidor. Verifica que el back-end esté en ejecución.'),
      fields: data?.validationErrors || {},
    };
    return Promise.reject(normalized);
  },
);

export default axiosClient;
