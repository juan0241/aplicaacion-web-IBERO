import axiosClient from './axiosClient';

/** Endpoints de /api/users */
export const usersApi = {
  getAll: () => axiosClient.get('/users').then((r) => r.data),
  getById: (id) => axiosClient.get(`/users/${id}`).then((r) => r.data),
  getByDocument: (doc) =>
    axiosClient.get(`/users/document/${encodeURIComponent(doc.trim())}`).then((r) => r.data),
  create: (user) => axiosClient.post('/users', user).then((r) => r.data),
};

/** Endpoints de /api/appointments */
export const appointmentsApi = {
  getAll: (status) =>
    axiosClient.get('/appointments', { params: status ? { status } : {} }).then((r) => r.data),
  getByPatient: (patientId, status) =>
    axiosClient
      .get(`/appointments/patient/${patientId}`, { params: status ? { status } : {} })
      .then((r) => r.data),
  create: (appointment) => axiosClient.post('/appointments', appointment).then((r) => r.data),
  cancel: (id) => axiosClient.patch(`/appointments/${id}/cancel`).then((r) => r.data),
};

/** Endpoints de /api/medical-orders */
export const ordersApi = {
  getAll: () => axiosClient.get('/medical-orders').then((r) => r.data),
  getByPatient: (patientId) =>
    axiosClient.get(`/medical-orders/patient/${patientId}`).then((r) => r.data),
  getByCode: (code) =>
    axiosClient.get(`/medical-orders/code/${encodeURIComponent(code.trim())}`).then((r) => r.data),
  create: (order) => axiosClient.post('/medical-orders', order).then((r) => r.data),
};
