import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      status: error.response ? error.response.status : 0,
      message:
        error.response?.data?.message ||
        error.response?.data?.error ||
        'No se pudo conectar con el servidor Back-end (Spring Boot :8080). Mostrando datos locales de respaldo.',
      validationErrors: error.response?.data?.validationErrors || null
    };
    return Promise.reject(customError);
  }
);

export const medicAppApi = {
  getMedicamentos: (query = '') =>
    api.get('/medicamentos', { params: query ? { q: query } : {} }),

  getFarmacias: (medicamento = '') =>
    api.get('/farmacias', { params: medicamento ? { medicamento } : {} }),

  updateStockFarmacia: (farmaciaId, medicamentoId, stockDisponible) =>
    api.patch(`/farmacias/${farmaciaId}/inventario/${medicamentoId}`, { stockDisponible }),

  getSolicitudes: () => api.get('/solicitudes'),

  crearSolicitud: (payload) => api.post('/solicitudes', payload),

  eliminarSolicitud: (id) => api.delete(`/solicitudes/${id}`),

  getFeedbacks: () => api.get('/feedback'),

  enviarFeedback: (payload) => api.post('/feedback', payload)
};

export default api;
