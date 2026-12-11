const API_BASE = import.meta.env.VITE_API_BASE || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const api = {
  getPortfolio: () => request('/portfolio'),
  updateProfile: (payload) =>
    request('/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  createExperience: (payload) =>
    request('/experiences', { method: 'POST', body: JSON.stringify(payload) }),
  updateExperience: (id, payload) =>
    request(`/experiences/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteExperience: (id) =>
    request(`/experiences/${id}`, { method: 'DELETE' }),
  createProject: (payload) =>
    request('/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) =>
    request(`/projects/${id}`, { method: 'DELETE' }),
  getInquiries: () => request('/inquiries'),
  submitInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  updateInquiryStatus: (id, status) =>
    request(`/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteInquiry: (id) =>
    request(`/inquiries/${id}`, { method: 'DELETE' })
};
